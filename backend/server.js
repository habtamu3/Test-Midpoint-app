const express = require('express');
const cors = require('cors');
const keycloakAuth = require('./middleware/keycloakAuth');

const authRoutes = require('./routes/authRoutes');

// ✅ IMPORT DB
const pool = require('./db');

// ✅ IMPORT MIDDLEWARES
const auth = require('./middleware/authMiddleware');
const authorize = require('./middleware/roleMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

// ✅ AUTH ROUTES
app.use('/api/auth', authRoutes);
app.get('/api/users', keycloakAuth, authorize(['Admin']), async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});
app.post('/api/users', keycloakAuth, authorize(['Admin']), async (req, res) => {
  const { emp_no, first_name, last_name, email_address, title, username, role } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO users (emp_no, first_name, last_name, email_address, title, username, role)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [emp_no, first_name, last_name, email_address, title, username, role]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put('/api/users/:id', keycloakAuth, authorize(['Admin']), async (req, res) => {
  const { id } = req.params;
  const { first_name, last_name } = req.body;

  try {
    const result = await pool.query(
      `UPDATE users 
       SET first_name=$1, last_name=$2
       WHERE id=$3 RETURNING *`,
      [first_name, last_name, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.delete('/api/users/:id', keycloakAuth, authorize(['Admin']), async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('DELETE FROM users WHERE id=$1', [id]);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.get('/admin', keycloakAuth, authorize(['Admin']), (req, res) => {
  res.json({ message: 'Admin Dashboard' });
});

app.get('/manager', keycloakAuth, authorize(['Manager']), (req, res) => {
  res.json({ message: 'Manager Dashboard' });
});

app.get('/officer', keycloakAuth, authorize(['Officer']), (req, res) => {
  res.json({ message: 'Officer Dashboard' });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});