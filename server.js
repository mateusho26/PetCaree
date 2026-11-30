const express = require('express');
const cors = require('cors');
const { sequelize, Cliente, Pet, Servico } = require('./src/models');
const routes = require('./src/routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);
app.get('/api/health', (_req, res) => res.json({ status: 'ok', aplicacao: 'PetCare' }));
app.use((_req, res) => res.status(404).json({ erro: 'Endpoint não encontrado.' }));

async function iniciar() {
  try {
    await sequelize.sync();
    // Dados demonstrativos: só são inseridos quando as tabelas estão vazias.
    if (await Cliente.count() === 0) {
      const c = await Cliente.create({ nome: 'Mariana Souza', email: 'mariana@email.com', telefone: '(49) 99999-1234' });
      await Pet.bulkCreate([
        { nome: 'Mel', especie: 'Cachorro', raca: 'Golden Retriever', idade: 3, clienteId: c.id },
        { nome: 'Nino', especie: 'Gato', raca: 'SRD', idade: 2, clienteId: c.id }
      ]);
    }
    if (await Servico.count() === 0) await Servico.bulkCreate([
      { nome: 'Banho', descricao: 'Banho com shampoo especial e secagem', preco: 45, duracaoMinutos: 40 },
      { nome: 'Tosa completa', descricao: 'Tosa higiênica e acabamento', preco: 70, duracaoMinutos: 60 },
      { nome: 'Corte de unhas', descricao: 'Cuidado e higiene das patas', preco: 20, duracaoMinutos: 15 }
    ]);
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`PetCare API rodando em http://localhost:${port}`));
  } catch (error) { console.error('Falha ao iniciar a API:', error); process.exit(1); }
}
iniciar();
