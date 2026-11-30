const path = require('path');
const { Sequelize } = require('sequelize');

// O arquivo do banco fica na pasta api e é criado automaticamente na primeira execução.
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../petcare.sqlite'),
  logging: false
});

module.exports = sequelize;
