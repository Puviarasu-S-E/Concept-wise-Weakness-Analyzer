const express = require('express');
const router = express.Router();
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

// Add topic
router.post('/', authMiddleware, async (req, res) => {
  const { subject_id, name, level } = req.body;
  if (!subject_id || !name || !level)
    return res.status(400).json({ message: 'All fields are required' });

  try {
    const result = await pool.query(
      'INSERT INTO topics (subject_id, user_id, name, level) VALUES ($1, $2, $3, $4) RETURNING *',
      [subject_id, req.user.id, name, level]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update topic level
router.put('/:id', authMiddleware, async (req, res) => {
  const { level } = req.body;
  if (!level) return res.status(400).json({ message: 'Level is required' });

  try {
    const result = await pool.query(
      'UPDATE topics SET level = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [level, req.params.id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete topic
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM topics WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Topic deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
