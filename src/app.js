const express = require('express');
const pool = require('./db');
const routes = require('./routes/profissionalRoutes');

const app = express();

app.use(express.json());
app.use('/api', routes);

pool.connect()
  .then(() => console.log('Conectado ao PostgreSQL 🚀'))
  .catch((err) => console.error('Erro ao conectar:', err));

app.get('/teste-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = app;