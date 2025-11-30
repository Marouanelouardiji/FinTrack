const express = require('express');
const { body, validationResult } = require('express-validator');
const db = require('../config/database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get financial profile
router.get('/', authMiddleware, async (req, res) => {
  try {
    const [profiles] = await db.query(
      'SELECT * FROM financial_profiles WHERE user_id = ?',
      [req.userId]
    );

    if (profiles.length === 0) {
      return res.json({ profile: null });
    }

    res.json({ profile: profiles[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Create or update financial profile
router.post('/', authMiddleware, [
  body('monthly_salary').isFloat({ min: 0 }),
  body('fixed_expenses').isFloat({ min: 0 }),
  body('next_payday').isISO8601()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { monthly_salary, fixed_expenses, next_payday } = req.body;

  try {
    // Extract just the date part (YYYY-MM-DD) from ISO string
    const payDayDate = next_payday ? next_payday.split('T')[0] : null;

    // Check if profile exists
    const [existing] = await db.query(
      'SELECT id FROM financial_profiles WHERE user_id = ?',
      [req.userId]
    );

    if (existing.length > 0) {
      // Update existing profile
      await db.query(
        'UPDATE financial_profiles SET monthly_salary = ?, fixed_expenses = ?, next_payday = ? WHERE user_id = ?',
        [monthly_salary, fixed_expenses, payDayDate, req.userId]
      );
    } else {
      // Create new profile
      await db.query(
        'INSERT INTO financial_profiles (user_id, monthly_salary, fixed_expenses, next_payday) VALUES (?, ?, ?, ?)',
        [req.userId, monthly_salary, fixed_expenses, payDayDate]
      );
    }

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Profile update error:', error.message, error);
    res.status(500).json({ error: error.message || 'Server error' });
  }
});

module.exports = router;