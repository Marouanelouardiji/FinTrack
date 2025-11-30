const express = require('express');
const { body, validationResult, query } = require('express-validator');
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all transactions
router.get('/', authMiddleware, [
  query('start_date').optional().isISO8601(),
  query('end_date').optional().isISO8601(),
  query('category').optional().isString()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    let query = 'SELECT * FROM transactions WHERE user_id = ?';
    const params = [req.userId];

    if (req.query.start_date) {
      query += ' AND transaction_date >= ?';
      params.push(req.query.start_date);
    }

    if (req.query.end_date) {
      query += ' AND transaction_date <= ?';
      params.push(req.query.end_date);
    }

    if (req.query.category) {
      query += ' AND category = ?';
      params.push(req.query.category);
    }

    query += ' ORDER BY transaction_date DESC, created_at DESC';

    const [transactions] = await db.query(query, params);
    res.json({ transactions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create transaction
router.post('/', authMiddleware, [
  body('amount').isFloat({ min: 0.01 }),
  body('category').isString().trim().notEmpty(),
  body('item').isString().trim().notEmpty(),
  body('description').optional().isString().trim(),
  body('transaction_date').isISO8601()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { amount, category, item, description, transaction_date } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO transactions (user_id, amount, category, item, description, transaction_date) VALUES (?, ?, ?, ?, ?, ?)',
      [req.userId, amount, category, item, description || null, transaction_date]
    );

    const [transaction] = await db.query(
      'SELECT * FROM transactions WHERE id = ?',
      [result.insertId]
    );

    res.status(201).json({ transaction: transaction[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete transaction
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const [result] = await db.query(
      'DELETE FROM transactions WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get analytics/statistics
router.get('/analytics', authMiddleware, async (req, res) => {
  try {
    // Get category breakdown
    const [categoryStats] = await db.query(`
      SELECT 
        category,
        SUM(amount) as total_amount,
        COUNT(*) as transaction_count
      FROM transactions
      WHERE user_id = ?
      AND transaction_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
      GROUP BY category
      ORDER BY total_amount DESC
    `, [req.userId]);

    // Get total spent this month
    const [totalSpent] = await db.query(`
      SELECT SUM(amount) as total
      FROM transactions
      WHERE user_id = ?
      AND transaction_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
    `, [req.userId]);

    res.json({
      categoryBreakdown: categoryStats,
      totalSpent: totalSpent[0].total || 0
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;