const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// ── GET /api/funding ───────────────────────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { type } = req.query;
    let query = 'SELECT * FROM funding WHERE visible = true';
    const params = [];

    if (type && type !== 'Tous') {
      const map = { 'Subventions': 'grant', 'Investisseurs': 'investor', 'Appels à projets': 'call' };
      if (map[type]) { query += ' AND type = $1'; params.push(map[type]); }
    }
    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ funding: result.rows });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── GET /api/funding/:id ───────────────────────────────────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM funding WHERE id = $1 AND visible = true', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Opportunité introuvable.' });
    res.json({ item: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── POST /api/funding — admin ──────────────────────────────────────────────────
router.post('/', authMiddleware, adminMiddleware, [
  body('title').trim().notEmpty().withMessage('Titre obligatoire.'),
  body('organization').notEmpty().withMessage('Organisation obligatoire.'),
  body('type').isIn(['grant', 'investor', 'call']).withMessage('Type invalide.'),
  body('amount').notEmpty().withMessage('Montant obligatoire.'),
  body('deadline').notEmpty().withMessage('Deadline obligatoire.'),
  body('sector').notEmpty().withMessage('Secteur obligatoire.'),
  body('description').trim().notEmpty().withMessage('Description obligatoire.'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

  const { title, organization, type, amount, deadline, sector, description, link } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO funding (title, organization, type, amount, deadline, sector, description, link)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *`,
      [title, organization, type, amount, deadline, sector, description, link || '#']
    );
    res.status(201).json({ item: result.rows[0], message: 'Opportunité créée.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── PUT /api/funding/:id — admin ───────────────────────────────────────────────
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { title, organization, type, amount, deadline, sector, description, link, visible } = req.body;
  try {
    const result = await pool.query(
      `UPDATE funding SET title=$1, organization=$2, type=$3, amount=$4, deadline=$5,
       sector=$6, description=$7, link=$8, visible=$9, updated_at=NOW()
       WHERE id=$10 RETURNING *`,
      [title, organization, type, amount, deadline, sector, description, link || '#', visible !== false, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Introuvable.' });
    res.json({ item: result.rows[0], message: 'Mis à jour.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── DELETE /api/funding/:id — admin ───────────────────────────────────────────
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await pool.query('UPDATE funding SET visible = false WHERE id = $1', [req.params.id]);
    res.json({ message: 'Archivé.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
