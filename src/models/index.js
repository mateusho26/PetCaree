const sequelize = require('../config/database');
const Cliente = require('./Cliente');
const Pet = require('./Pet');
const Servico = require('./Servico');
const Agendamento = require('./Agendamento');

Cliente.hasMany(Pet, { foreignKey: { name: 'clienteId', allowNull: false }, onDelete: 'CASCADE' });
Pet.belongsTo(Cliente, { foreignKey: { name: 'clienteId', allowNull: false } });
Cliente.hasMany(Agendamento, { foreignKey: { name: 'clienteId', allowNull: false }, onDelete: 'CASCADE' });
Agendamento.belongsTo(Cliente, { foreignKey: { name: 'clienteId', allowNull: false } });
Pet.hasMany(Agendamento, { foreignKey: { name: 'petId', allowNull: false }, onDelete: 'CASCADE' });
Agendamento.belongsTo(Pet, { foreignKey: { name: 'petId', allowNull: false } });
Servico.hasMany(Agendamento, { foreignKey: { name: 'servicoId', allowNull: false }, onDelete: 'RESTRICT' });
Agendamento.belongsTo(Servico, { foreignKey: { name: 'servicoId', allowNull: false } });

module.exports = { sequelize, Cliente, Pet, Servico, Agendamento };
