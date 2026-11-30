const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Servico', {
  nome: { type: DataTypes.STRING(100), allowNull: false },
  descricao: { type: DataTypes.STRING(255), allowNull: true },
  preco: { type: DataTypes.DECIMAL(10, 2), allowNull: false, validate: { min: 0 } },
  duracaoMinutos: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 30, validate: { min: 1 } }
});
