const express = require('express');
const router = express.Router();
const pool = require('../db');
const authMiddleware = require('../middleware/auth');

// Get all subjects with topics
router.get('/', authMiddleware, async (req, res) => {
  try {
    const subjects = await pool.query(
      'SELECT * FROM subjects WHERE user_id = $1 ORDER BY created_at ASC',
      [req.user.id]
    );
    const subjectsWithTopics = await Promise.all(
      subjects.rows.map(async (subject) => {
        const topics = await pool.query(
          'SELECT * FROM topics WHERE subject_id = $1 ORDER BY created_at ASC',
          [subject.id]
        );
        return { ...subject, topics: topics.rows };
      })
    );
    res.json(subjectsWithTopics);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Add subject
router.post('/', authMiddleware, async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Subject name is required' });
  try {
    const result = await pool.query(
      'INSERT INTO subjects (user_id, name) VALUES ($1, $2) RETURNING *',
      [req.user.id, name]
    );
    res.status(201).json({ ...result.rows[0], topics: [] });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update subject name
router.put('/:id', authMiddleware, async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ message: 'Subject name is required' });
  try {
    const result = await pool.query(
      'UPDATE subjects SET name = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [name, req.params.id, req.user.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Delete subject
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM subjects WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );
    res.json({ message: 'Subject deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
