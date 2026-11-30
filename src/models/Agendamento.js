const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

module.exports = sequelize.define('Agendamento', {
  dataHora: { type: DataTypes.DATE, allowNull: false },
  status: { type: DataTypes.ENUM('Agendado', 'Concluído', 'Cancelado'), allowNull: false, defaultValue: 'Agendado' },
  observacao: { type: DataTypes.STRING(255), allowNull: true }
});
