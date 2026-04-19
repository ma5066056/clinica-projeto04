const { lerDados } = require('../services/dataService');

function listarProfissionais(req, res) {
  const dados = lerDados();
  res.json(dados);
}

function filtrarPorEspecialidade(req, res) {
  const { especialidade } = req.query;
  const dados = lerDados();

  const resultado = dados.filter(p =>
    p.especialidade.toLowerCase().includes(especialidade.toLowerCase())
  );

  res.json(resultado);
}

function buscarPorNome(req, res) {
  const { nome } = req.query;
  const dados = lerDados();

  const resultado = dados.filter(p =>
    p.nome.toLowerCase().includes(nome.toLowerCase())
  );

  res.json(resultado);
}

module.exports = {
  listarProfissionais,
  filtrarPorEspecialidade,
  buscarPorNome
};