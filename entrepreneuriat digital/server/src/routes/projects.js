const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// ── GET /api/projects — liste publique ────────────────────────────────────────
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { sector, status, search, sort } = req.query;
    let query = 'SELECT * FROM projects WHERE visible = true';
    const params = [];
    let i = 1;

    if (sector && sector !== 'Tous') {
      query += ` AND sector = $${i++}`; params.push(sector);
    }
    if (status === 'funded') {
      query += ` AND status = $${i++}`; params.push('funded');
    } else if (status === 'review') {
      query += ` AND status IN ('review','submitted')`;
    }
    if (search) {
      query += ` AND (title ILIKE $${i} OR description ILIKE $${i} OR sector ILIKE $${i})`;
      params.push(`%${search}%`); i++;
    }

    if (sort === 'pct')    query += ' ORDER BY (raised::float/NULLIF(goal,0)) DESC';
    else if (sort === 'amount') query += ' ORDER BY goal DESC';
    else if (sort === 'days')   query += ' ORDER BY days_left ASC';
    else                        query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json({ projects: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── GET /api/projects/:id ──────────────────────────────────────────────────────
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM projects WHERE id = $1 AND visible = true', [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: 'Projet introuvable.' });
    res.json({ project: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── POST /api/projects — admin seulement ──────────────────────────────────────
router.post('/', authMiddleware, adminMiddleware, [
  body('title').trim().notEmpty().withMessage('Titre obligatoire.'),
  body('description').trim().isLength({ min: 20 }).withMessage('Description trop courte.'),
  body('sector').notEmpty().withMessage('Secteur obligatoire.'),
  body('author_name').notEmpty().withMessage('Nom du porteur obligatoire.'),
  body('goal').isInt({ min: 1 }).withMessage('Objectif invalide.'),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

  const { title, description, sector, location, author_name, goal, raised, days_left, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO projects (title, description, sector, location, author_name, goal, raised, days_left, status)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [title, description, sector, location || '', author_name, goal, raised || 0, days_left || 30, status || 'review']
    );
    res.status(201).json({ project: result.rows[0], message: 'Projet créé.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── PUT /api/projects/:id — admin seulement ───────────────────────────────────
router.put('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  const { title, description, sector, location, author_name, goal, raised, days_left, status, visible } = req.body;
  try {
    const result = await pool.query(
      `UPDATE projects SET title=$1, description=$2, sector=$3, location=$4,
       author_name=$5, goal=$6, raised=$7, days_left=$8, status=$9, visible=$10, updated_at=NOW()
       WHERE id=$11 RETURNING *`,
      [title, description, sector, location || '', author_name, goal, raised, days_left, status, visible !== false, req.params.id]
    );
    if (!result.rows.length) return res.status(404).json({ error: 'Projet introuvable.' });
    res.json({ project: result.rows[0], message: 'Projet mis à jour.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

// ── DELETE /api/projects/:id — admin seulement ────────────────────────────────
router.delete('/:id', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    await pool.query('UPDATE projects SET visible = false WHERE id = $1', [req.params.id]);
    res.json({ message: 'Projet archivé.' });
  } catch (err) {
    res.status(500).json({ error: 'Erreur serveur.' });
  }
});

module.exports = router;
