const fs = require('fs');
const path = require('path');

const caminho = path.join(__dirname, '../data/profissionais.json');

function lerDados() {
  const dados = fs.readFileSync(caminho);
  return JSON.parse(dados);
}

module.exports = { lerDados };