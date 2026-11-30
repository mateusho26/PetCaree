// Factory para evitar repetição: cada entidade recebe as operações CRUD padrão.
function criarController(Model, incluir = []) {
  return {
    criar: async (req, res) => {
      try {
        const registro = await Model.create(req.body);
        return res.status(201).json(registro);
      } catch (error) {
        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeForeignKeyConstraintError') {
          return res.status(400).json({ erro: error.message });
        }
        return res.status(500).json({ erro: 'Erro ao criar registro.' });
      }
    },
    listar: async (_req, res) => {
      try { return res.status(200).json(await Model.findAll({ include: incluir })); }
      catch (error) { return res.status(500).json({ erro: 'Erro ao listar registros.' }); }
    },
    buscar: async (req, res) => {
      try {
        const registro = await Model.findByPk(req.params.id, { include: incluir });
        if (!registro) return res.status(404).json({ erro: 'Registro não encontrado.' });
        return res.status(200).json(registro);
      } catch (error) { return res.status(500).json({ erro: 'Erro ao buscar registro.' }); }
    },
    atualizar: async (req, res) => {
      try {
        const registro = await Model.findByPk(req.params.id);
        if (!registro) return res.status(404).json({ erro: 'Registro não encontrado.' });
        await registro.update(req.body);
        return res.status(200).json(registro);
      } catch (error) {
        if (error.name && error.name.startsWith('Sequelize')) return res.status(400).json({ erro: error.message });
        return res.status(500).json({ erro: 'Erro ao atualizar registro.' });
      }
    },
    remover: async (req, res) => {
      try {
        const registro = await Model.findByPk(req.params.id);
        if (!registro) return res.status(404).json({ erro: 'Registro não encontrado.' });
        await registro.destroy();
        return res.status(200).json({ mensagem: 'Registro removido com sucesso.' });
      } catch (error) {
        if (error.name && error.name.startsWith('Sequelize')) return res.status(400).json({ erro: 'Não foi possível remover: existem registros relacionados.' });
        return res.status(500).json({ erro: 'Erro ao remover registro.' });
      }
    }
  };
}
module.exports = criarController;
