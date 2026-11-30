-- PetCare: script SQLite equivalente à modelagem do Sequelize.
-- O backend cria automaticamente o arquivo petcare.sqlite e as tabelas na primeira execução.
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS Clientes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  telefone VARCHAR(20) NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS Pets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome VARCHAR(80) NOT NULL,
  especie VARCHAR(40) NOT NULL,
  raca VARCHAR(80),
  idade INTEGER NOT NULL DEFAULT 0 CHECK (idade >= 0),
  clienteId INTEGER NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (clienteId) REFERENCES Clientes(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS Servicos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome VARCHAR(100) NOT NULL,
  descricao VARCHAR(255),
  preco DECIMAL(10,2) NOT NULL CHECK (preco >= 0),
  duracaoMinutos INTEGER NOT NULL DEFAULT 30 CHECK (duracaoMinutos > 0),
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS Agendamentos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  dataHora DATETIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'Agendado' CHECK (status IN ('Agendado','Concluído','Cancelado')),
  observacao VARCHAR(255),
  clienteId INTEGER NOT NULL,
  petId INTEGER NOT NULL,
  servicoId INTEGER NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (clienteId) REFERENCES Clientes(id) ON DELETE CASCADE,
  FOREIGN KEY (petId) REFERENCES Pets(id) ON DELETE CASCADE,
  FOREIGN KEY (servicoId) REFERENCES Servicos(id) ON DELETE RESTRICT
);
-- Exemplos de dados: o servidor também insere exemplos automaticamente se as tabelas estiverem vazias.
INSERT OR IGNORE INTO Clientes (id,nome,email,telefone) VALUES (1,'Mariana Souza','mariana@email.com','(49) 99999-1234');
INSERT OR IGNORE INTO Pets (id,nome,especie,raca,idade,clienteId) VALUES (1,'Mel','Cachorro','Golden Retriever',3,1),(2,'Nino','Gato','SRD',2,1);
INSERT OR IGNORE INTO Servicos (id,nome,descricao,preco,duracaoMinutos) VALUES (1,'Banho','Banho com shampoo especial e secagem',45,40),(2,'Tosa completa','Tosa higiênica e acabamento',70,60),(3,'Corte de unhas','Cuidado e higiene das patas',20,15);
