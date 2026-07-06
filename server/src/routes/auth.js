const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const { authMiddleware } = require('../middleware/auth');

// ─── TOKEN ─────────────────────────────────────────────
const generateToken = (userId, role) => {
  return jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ─── FORMAT USER SAFE ───────────────────────────────────
const formatUser = (row) => {
  if (!row) return null;

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    location: row.location || '',
    sector: row.sector || '',
    bio: row.bio || '',
    joinDate: row.join_date || '',
    initials: (row.name || '')
      .split(' ')
      .filter(Boolean)
      .map(w => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2),
  };
};

// ─── REGISTER ───────────────────────────────────────────
router.post('/register', [
  body('name').trim().notEmpty().withMessage('Le nom est obligatoire.'),
  body('email').isEmail().normalizeEmail().withMessage('Email invalide.'),
  body('password').isLength({ min: 6 }).withMessage('Mot de passe trop court (min 6 caractères).'),
], async (req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { name, email, password } = req.body;

  try {
    // check email
    const existing = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Cet email est déjà utilisé.' });
    }

    // hash password
    const hashedPwd = await bcrypt.hash(password, 12);

    // safe date
    const joinDate = new Date().toISOString();

    // insert user
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, join_date)
       VALUES ($1, $2, $3, 'user', $4)
       RETURNING id, name, email, role, location, sector, bio, join_date`,
      [name, email, hashedPwd, joinDate]
    );

    const user = result.rows[0];

    res.status(201).json({
      message: 'Compte créé avec succès.',
      token: generateToken(user.id, user.role),
      user: formatUser(user),
    });

  } catch (err) {
    console.error('Register error:', err);
    res.status(500).json({ error: 'Erreur serveur lors du registre.' });
  }
});

// ─── LOGIN ──────────────────────────────────────────────
router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty(),
], async (req, res) => {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }

  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect.' });
    }

    res.json({
      message: 'Connexion réussie.',
      token: generateToken(user.id, user.role),
      user: formatUser(user),
    });

  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Erreur serveur lors du login.' });
  }
});

// ─── ME ────────────────────────────────────────────────
router.get('/me', authMiddleware, (req, res) => {
  res.json({ user: formatUser(req.user) });
});

// ─── UPDATE PROFILE ─────────────────────────────────────
router.put('/profile', authMiddleware, [
  body('name').notEmpty(),
  body('email').isEmail(),
], async (req, res) => {

  const { name, email, location, sector, bio } = req.body;

  try {
    const result = await pool.query(
      `UPDATE users
       SET name=$1, email=$2, location=$3, sector=$4, bio=$5, updated_at=NOW()
       WHERE id=$6
       RETURNING id, name, email, role, location, sector, bio, join_date`,
      [name, email, location || '', sector || '', bio || '', req.user.id]
    );

    res.json({
      message: 'Profil mis à jour.',
      user: formatUser(result.rows[0]),
    });

  } catch (err) {
    console.error('Profile error:', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ─── CHANGE PASSWORD ───────────────────────────────────
router.put('/password', authMiddleware, async (req, res) => {

  const { currentPassword, newPassword } = req.body;

  try {
    const result = await pool.query(
      'SELECT password FROM users WHERE id=$1',
      [req.user.id]
    );

    const isMatch = await bcrypt.compare(currentPassword, result.rows[0].password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Mot de passe actuel incorrect.' });
    }

    const hashed = await bcrypt.hash(newPassword, 12);

    await pool.query(
      'UPDATE users SET password=$1, updated_at=NOW() WHERE id=$2',
      [hashed, req.user.id]
    );

    res.json({ message: 'Mot de passe mis à jour.' });

  } catch (err) {
    console.error('Password error:', err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;