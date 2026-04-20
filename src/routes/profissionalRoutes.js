const express = require('express');
const router = express.Router();
const pool = require('../db');

router.get('/profissionais', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM profissionais ORDER BY id');
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

router.get('/profissionais/especialidade', async (req, res) => {
  try {
    const { especialidade } = req.query;

    const result = await pool.query(
      'SELECT * FROM profissionais WHERE LOWER(especialidade) LIKE LOWER($1)',
      [`%${especialidade}%`]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

router.get('/profissionais/busca', async (req, res) => {
  try {
    const { nome } = req.query;

    const result = await pool.query(
      'SELECT * FROM profissionais WHERE LOWER(nome) LIKE LOWER($1)',
      [`%${nome}%`]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ erro: error.message });
  }
});

module.exports = router;