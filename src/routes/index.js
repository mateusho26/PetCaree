const express = require('express');
const criarController = require('../controllers/crudFactory');
const { Cliente, Pet, Servico, Agendamento } = require('../models');
const router = express.Router();

function registrarCrud(caminho, controller) {
  router.post(`/${caminho}`, controller.criar);
  router.get(`/${caminho}`, controller.listar);
  router.get(`/${caminho}/:id`, controller.buscar);
  router.put(`/${caminho}/:id`, controller.atualizar);
  router.delete(`/${caminho}/:id`, controller.remover);
}
registrarCrud('clientes', criarController(Cliente));
registrarCrud('pets', criarController(Pet, [Cliente]));
registrarCrud('servicos', criarController(Servico));
registrarCrud('agendamentos', criarController(Agendamento, [Cliente, Pet, Servico]));
module.exports = router;
