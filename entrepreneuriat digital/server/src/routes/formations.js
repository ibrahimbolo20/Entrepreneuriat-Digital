const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// ── GET /api/formations ────────────────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { category, access } = req.query;
    let query = 'SELECT * FROM formations WHERE visible = true';
    const params = [];
    let i = 1;

    if (category && category !== 'Toutes') {
      query += ` AND category = $${i++}`; params.push(category);
    }
    if (access === 'Gratuit') {
      query += ` AND free = true`;
    } else if (access === 'Payant') {
      query += ` AND free = false`;
    }
    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ formations: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── GET /api/formations/:id ────────────────────────────────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM formations WHERE id = $1 AND visible = true', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Formation introuvable.' });
    res.json({ formation: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── POST /api/formations — admin ───────────────────────────────────────────────
router.post('/', authMiddleware, adminMiddleware, [
  body('title').trim().notEmpty().withMessage('Titre obligatoire.'),
  body('instructor').notEmpty().withMessage('Formateur obligatoire.'),
  body('duration').notEmpty().withMessage('Durée obligatoire.'),
  body('category').notEmpty().withMessage('Catégorie obligatoire.'),
  body('level').isIn(['Débutant', 'Intermédiaire', 'Avancé']).withMessage('Niveau invalide.'),
  body('lessons').isInt({ min: 1 }).withMessage('Nombre de leçons invalide.'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

  const { title, instructor, duration, lessons, students, level, category, price, free, topics } = req.body;
  try {
    const isFree = free === true || free === 'true' || price === 0 || price === '0';
    const topicsArray = Array.isArray(topics) ? topics : (topics ? topics.split('\n').filter(Boolean) : []);

    const result = await pool.query(
      `INSERT INTO formations (title, instructor, duration, lessons, students, level, category, price, free, topics)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [title, instructor, duration, lessons, students || 0, level, category, price || 0, isFree, topicsArray]
    );
    res.status(201).json({ formation: result.rows[0], message: 'Formation créée.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── PUT /api/formations/:id — admin ───────────────────────────────────────────
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { title, instructor, duration, lessons, students, level, category, price, free, topics, visible } = req.body;
  try {
    const isFree = free === true || free === 'true' || price === 0;
    const topicsArray = Array.isArray(topics) ? topics : (topics ? topics.split('\n').filter(Boolean) : []);

    const result = await pool.query(
      `UPDATE formations SET title=$1, instructor=$2, duration=$3, lessons=$4, students=$5,
       level=$6, category=$7, price=$8, free=$9, topics=$10, visible=$11, updated_at=NOW()
       WHERE id=$12 RETURNING *`,
      [title, instructor, duration, lessons, students, level, category, price, isFree, topicsArray, visible !== false, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Formation introuvable.' });
    res.json({ formation: result.rows[0], message: 'Formation mise à jour.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── DELETE /api/formations/:id — admin ────────────────────────────────────────
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await pool.query('UPDATE formations SET visible = false WHERE id = $1', [req.params.id]);
    res.json({ message: 'Formation archivée.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
