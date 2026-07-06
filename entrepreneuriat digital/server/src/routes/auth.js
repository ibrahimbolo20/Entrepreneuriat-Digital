const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const { authMiddleware } = require('../middleware/auth');

// ─── Helpers ─────────────────────────────────────────────────────────────────

const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const formatUser = (row) => ({
  id:       row.id,
  name:     row.name,
  email:    row.email,
  role:     row.role,
  location: row.location || '',
  sector:   row.sector   || '',
  bio:      row.bio      || '',
  joinDate: row.join_date || '',
  initials: row.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
});

// ─── POST /api/auth/register ──────────────────────────────────────────────────
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Le nom est obligatoire.'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide.'),
  body('password').isLength({ min: 6 }).withMessage('Mot de passe trop court (min. 6 caractères).'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { name, email, password } = req.body;

  try {
    // Vérifier si l'email existe déjà
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Cet email est déjà utilisé.' });
    }

    // Hasher le mot de passe
    const hashedPwd = await bcrypt.hash(password, 12);

    // Date d'inscription formatée
    const joinDate = new Intl.DateTimeFormat('fr-FR', {
      month: 'long', year: 'numeric'
    }).format(new Date());

    // Insérer l'utilisateur
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, join_date)
       VALUES ($1, $2, $3, 'user', $4)
       RETURNING id, name, email, role, location, sector, bio, join_date`,
      [name, email, hashedPwd, joinDate]
    );

    const user = result.rows[0];
    const token = generateToken(user.id, user.role);

    res.status(201).json({
      message: 'Compte créé avec succès.',
      token,
      user: formatUser(user),
    });

  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erreur serveur. Réessayez.' });
  }
});

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Email invalide.'),
  body('password').notEmpty().withMessage('Mot de passe requis.'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { email, password } = req.body;

  try {
    // Chercher l'utilisateur
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    const user = result.rows[0];

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    // Générer le token JWT
    const token = generateToken(user.id, user.role);

    res.json({
      message: 'Connexion réussie.',
      token,
      user: formatUser(user),
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Erreur serveur. Réessayez.' });
  }
});

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: formatUser(req.user) });
});

// ─── PUT /api/auth/profile ────────────────────────────────────────────────────
router.put('/profile', authMiddleware, [
  body('name').trim().notEmpty().withMessage('Le nom est obligatoire.'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide.'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { name, email, location, sector, bio } = req.body;

  try {
    // Vérifier si l'email est pris par quelqu'un d'autre
    if (email !== req.user.email) {
      const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1 AND id != $2',
        [email, req.user.id]
      );
      if (existing.rows.length > 0) {
        return res.status(409).json({ error: 'Cet email est déjà utilisé.' });
      }
    }

    const result = await pool.query(
      `UPDATE users
       SET name = $1, email = $2, location = $3, sector = $4, bio = $5, updated_at = NOW()
       WHERE id = $6
       RETURNING id, name, email, role, location, sector, bio, join_date`,
      [name, email, location || '', sector || '', bio || '', req.user.id]
    );

    res.json({
      message: 'Profil mis à jour.',
      user: formatUser(result.rows[0]),
    });

  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ─── PUT /api/auth/password ───────────────────────────────────────────────────
router.put('/password', authMiddleware, [
  body('currentPassword').notEmpty().withMessage('Mot de passe actuel requis.'),
  body('newPassword').isLength({ min: 6 }).withMessage('Nouveau mot de passe trop court (min. 6 caractères).'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { currentPassword, newPassword } = req.body;

  try {
    const result = await pool.query('SELECT password FROM users WHERE id = $1', [req.user.id]);
    const isMatch = await bcrypt.compare(currentPassword, result.rows[0].password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Mot de passe actuel incorrect.' });
    }

    const hashed = await bcrypt.hash(newPassword, 12);
    await pool.query('UPDATE users SET password = $1, updated_at = NOW() WHERE id = $2', [hashed, req.user.id]);

    res.json({ message: 'Mot de passe mis à jour.' });

  } catch (err) {
    console.error('Password update error:', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
