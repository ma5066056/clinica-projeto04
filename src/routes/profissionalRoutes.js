const express = require('express');
const router = express.Router();

const controller = require('../controllers/profissionalController');

router.get('/profissionais', controller.listarProfissionais);
router.get('/profissionais/especialidade', controller.filtrarPorEspecialidade);
router.get('/profissionais/busca', controller.buscarPorNome);

module.exports = router;