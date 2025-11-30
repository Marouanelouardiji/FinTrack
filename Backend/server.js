const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const transactionRoutes = require('./routes/transactions');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/transactions', transactionRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Startup: validate env and test DB connection before listening
const pool = require('./config/database');

const requiredEnv = ['JWT_SECRET', 'DB_USER', 'DB_PASSWORD', 'DB_NAME'];
const missing = requiredEnv.filter((k) => !process.env[k]);
if (missing.length) {
  console.warn(`Warning: missing environment variables: ${missing.join(', ')}. Add them to a .env file or export them before starting.`);
}

const PORT = process.env.PORT || 5001;

async function start() {
  try {
    // Test DB connection
    console.log('Testing database connection...');
    await pool.query('SELECT 1');
    console.log('Database connection successful!');
    
    const server = app.listen(PORT, '0.0.0.0', () => {
      console.log(`FinTrack Pro API running on http://0.0.0.0:${PORT}`);
      console.log(`Try: http://localhost:${PORT}/api/health`);
    });
    
    server.on('error', (err) => {
      console.error('Server error:', err.message);
      process.exit(1);
    });
  } catch (err) {
    console.error('Failed to connect to the database. See error below:');
    console.error(err.message || err);
    process.exit(1);
  }
}

start();