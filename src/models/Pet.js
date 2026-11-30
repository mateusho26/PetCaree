const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Pet', {
  nome: { type: DataTypes.STRING(80), allowNull: false },
  especie: { type: DataTypes.STRING(40), allowNull: false },
  raca: { type: DataTypes.STRING(80), allowNull: true },
  idade: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } }
});
