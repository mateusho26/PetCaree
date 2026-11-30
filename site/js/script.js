
const API = 'http://localhost:3000/api';

const state = {
  clientes: [],
  pets: [],
  servicos: [],
  agendamentos: []
};

const $ = (id) => document.getElementById(id);
let toastTimer;

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function aviso(mensagem) {
  const el = $('toast');
  if (!el) {
    alert(mensagem);
    return;
  }

  el.textContent = mensagem;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

async function requisicao(url, options = {}) {
  const response = await fetch(`${API}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    }
  });

  const dados = response.status === 204
    ? null
    : await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(dados?.erro || `Erro HTTP ${response.status}`);
  }

  return dados;
}

function botoes(tipo, id) {
  return `
    <div class="actions">
      <button class="action-btn" type="button"
        onclick="editar('${tipo}', ${id})">✎ Editar</button>
      <button class="action-btn delete" type="button"
        onclick="remover('${tipo}', ${id})">Excluir</button>
    </div>`;
}

function atualizarContadores() {
  if ($('total-clientes')) $('total-clientes').textContent = state.clientes.length;
  if ($('total-pets')) $('total-pets').textContent = state.pets.length;
  if ($('total-servicos')) $('total-servicos').textContent = state.servicos.length;

  if ($('clientes-count')) $('clientes-count').textContent = `${state.clientes.length} registro(s)`;
  if ($('pets-count')) $('pets-count').textContent = `${state.pets.length} registro(s)`;
  if ($('servicos-count')) $('servicos-count').textContent = `${state.servicos.length} registro(s)`;
  if ($('agendamentos-count')) $('agendamentos-count').textContent = `${state.agendamentos.length} agendamento(s)`;
}

function renderClientes() {
  $('clientes-list').innerHTML = state.clientes.length
    ? state.clientes.map(c => `
      <article class="data-row">
        <div class="record-main">
          <div class="avatar">♙</div>
          <div>
            <strong>${esc(c.nome)}</strong>
            <small>${esc(c.email)} · ${esc(c.telefone)}</small>
          </div>
        </div>
        ${botoes('cliente', c.id)}
      </article>`).join('')
    : '<div class="empty">Nenhum cliente cadastrado ainda. Use o formulário acima para começar.</div>';

  const select = $('pet-cliente');
  if (select) {
    const atual = select.value;
    select.innerHTML = '<option value="">Selecione o tutor</option>' +
      state.clientes.map(c => `<option value="${c.id}">${esc(c.nome)}</option>`).join('');
    if (state.clientes.some(c => String(c.id) === atual)) select.value = atual;
  }
}

function renderPets() {
  $('pets-list').innerHTML = state.pets.length
    ? state.pets.map(p => {
      const cliente = state.clientes.find(c => c.id === p.clienteId) || p.Cliente;
      const emoji = p.especie === 'Gato' ? '🐱'
        : p.especie === 'Pássaro' ? '🐦'
        : p.especie === 'Roedor' ? '🐹' : '🐶';

      return `
        <article class="pet-card">
          <div class="pet-emoji">${emoji}</div>
          <h3>${esc(p.nome)}</h3>
          <p>${esc(p.especie)}${p.raca ? ' · ' + esc(p.raca) : ''}
          <br>${p.idade} ano(s) de idade</p>
          <span class="pet-owner">♡ Tutor: ${esc(cliente?.nome || 'Não informado')}</span>
          <div class="card-bottom">
            <span class="count">Pet #${p.id}</span>
            ${botoes('pet', p.id)}
          </div>
        </article>`;
    }).join('')
    : '<div class="empty">Nenhum pet cadastrado. Cadastre um tutor antes de adicionar um pet.</div>';
}

function renderServicos() {
  $('servicos-list').innerHTML = state.servicos.length
    ? state.servicos.map(s => `
      <article class="service-card">
        <div class="pet-emoji">✦</div>
        <h3>${esc(s.nome)}</h3>
        <p>${esc(s.descricao || 'Serviço de cuidado e bem-estar para seu pet.')}</p>
        <div class="card-bottom">
          <div>
            <div class="price">${Number(s.preco).toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}</div>
            <div class="duration">◷ ${s.duracaoMinutos} minutos</div>
          </div>
          ${botoes('servico', s.id)}
        </div>
      </article>`).join('')
    : '<div class="empty">Nenhum serviço cadastrado. Adicione o primeiro serviço acima.</div>';
}

function preencherSelect(id, registros, textoInicial, textoItem) {
  const select = $(id);
  if (!select) return;

  const atual = select.value;
  select.innerHTML = `<option value="">${textoInicial}</option>` +
    registros.map(item => `
      <option value="${item.id}">${esc(textoItem(item))}</option>
    `).join('');

  if (registros.some(item => String(item.id) === atual)) {
    select.value = atual;
  }
}

function renderSelectsAgendamento() {
  preencherSelect(
    'agendamento-cliente',
    state.clientes,
    'Selecione o cliente',
    c => c.nome
  );

  preencherSelect(
    'agendamento-pet',
    state.pets,
    'Selecione o pet',
    p => p.nome
  );

  preencherSelect(
    'agendamento-servico',
    state.servicos,
    'Selecione o serviço',
    s => `${s.nome} — ${Number(s.preco).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })}`
  );
}

function formatarData(data) {
  if (!data) return 'Data não informada';

  const valor = new Date(data);
  if (Number.isNaN(valor.getTime())) return esc(data);

  return valor.toLocaleString('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short'
  });
}

function renderAgendamentos() {
  const lista = $('agendamentos-list');
  if (!lista) return;

  lista.innerHTML = state.agendamentos.length
    ? state.agendamentos.map(a => {
      const cliente = a.Cliente ||
        state.clientes.find(c => Number(c.id) === Number(a.clienteId));
      const pet = a.Pet ||
        state.pets.find(p => Number(p.id) === Number(a.petId));
      const servico = a.Servico ||
        state.servicos.find(s => Number(s.id) === Number(a.servicoId));

      const status = a.status || 'Agendado';

      return `
        <article class="data-row">
          <div class="record-main">
            <div class="avatar">🐾</div>
            <div>
              <strong>${esc(pet?.nome || 'Pet não encontrado')} — ${esc(servico?.nome || 'Serviço não encontrado')}</strong>
              <small>
                Tutor: ${esc(cliente?.nome || 'Não informado')}<br>
                Data: ${esc(formatarData(a.dataHora))}<br>
                Status: ${esc(status)}
                ${a.observacao ? `<br>Observação: ${esc(a.observacao)}` : ''}
              </small>
            </div>
          </div>
          ${botoes('agendamento', a.id)}
        </article>`;
    }).join('')
    : '<div class="empty">Nenhum agendamento cadastrado. Use o formulário para agendar um serviço.</div>';

  if ($('agendamentos-count')) {
    $('agendamentos-count').textContent = `${state.agendamentos.length} agendamento(s)`;
  }
}

async function carregarTudo() {
  try {
    const [clientes, pets, servicos, agendamentos] = await Promise.all([
      requisicao('/clientes'),
      requisicao('/pets'),
      requisicao('/servicos'),
      requisicao('/agendamentos')
    ]);

    state.clientes = clientes;
    state.pets = pets;
    state.servicos = servicos;
    state.agendamentos = agendamentos;

    renderClientes();
    renderPets();
    renderServicos();
    renderSelectsAgendamento();
    renderAgendamentos();
    atualizarContadores();
  } catch (error) {
    console.error('Não foi possível carregar os dados:', error);
    aviso('Não foi possível carregar os dados. Confira se a API está rodando.');
  }
}

const config = {
  cliente: {
    endpoint: '/clientes',
    form: 'form-cliente',
    id: 'cliente-id',
    submit: 'cliente-submit',
    cancel: 'cliente-cancel',
    label: '+ Adicionar cliente',
    fields: {
      nome: 'cliente-nome',
      email: 'cliente-email',
      telefone: 'cliente-telefone'
    },
    data: () => state.clientes
  },
  pet: {
    endpoint: '/pets',
    form: 'form-pet',
    id: 'pet-id',
    submit: 'pet-submit',
    cancel: 'pet-cancel',
    label: '+ Adicionar pet',
    fields: {
      nome: 'pet-nome',
      especie: 'pet-especie',
      raca: 'pet-raca',
      idade: 'pet-idade',
      clienteId: 'pet-cliente'
    },
    data: () => state.pets
  },
  servico: {
    endpoint: '/servicos',
    form: 'form-servico',
    id: 'servico-id',
    submit: 'servico-submit',
    cancel: 'servico-cancel',
    label: '+ Adicionar serviço',
    fields: {
      nome: 'servico-nome',
      preco: 'servico-preco',
      duracaoMinutos: 'servico-duracao',
      descricao: 'servico-descricao'
    },
    data: () => state.servicos
  },
  agendamento: {
    endpoint: '/agendamentos',
    form: 'form-agendamento',
    id: 'agendamento-id',
    submit: 'agendamento-submit',
    cancel: 'agendamento-cancel',
    label: '+ Agendar serviço',
    fields: {
      clienteId: 'agendamento-cliente',
      petId: 'agendamento-pet',
      servicoId: 'agendamento-servico',
      dataHora: 'agendamento-datahora',
      observacao: 'agendamento-observacao'
    },
    data: () => state.agendamentos
  }
};

function resetar(tipo) {
  const c = config[tipo];
  if (!c || !$(c.form)) return;

  $(c.form).reset();
  $(c.id).value = '';
  $(c.submit).textContent = c.label;
  $(c.cancel)?.classList.add('hidden');

  if (tipo === 'pet') $('pet-idade').value = '0';
  if (tipo === 'servico') $('servico-duracao').value = '30';
  if (tipo === 'agendamento') {
    const observacao = $('agendamento-observacao');
    if (observacao) observacao.value = '';
  }
}

Object.keys(config).forEach(tipo => {
  const c = config[tipo];
  const form = $(c.form);
  if (!form) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();

    const payload = {};

    for (const [campo, elemento] of Object.entries(c.fields)) {
      const input = $(elemento);
      if (!input) continue;

      if (input.type === 'number') {
        payload[campo] = Number(input.value);
      } else {
        payload[campo] = input.value.trim();
      }
    }

    if (tipo === 'pet' && !state.clientes.length) {
      return aviso('Cadastre um cliente antes de cadastrar um pet.');
    }

    if (tipo === 'agendamento') {
      if (!state.clientes.length || !state.pets.length || !state.servicos.length) {
        return aviso('Cadastre pelo menos um cliente, um pet e um serviço antes de agendar.');
      }

      if (!payload.clienteId || !payload.petId || !payload.servicoId || !payload.dataHora) {
        return aviso('Preencha o cliente, o pet, o serviço e a data do agendamento.');
      }

      payload.clienteId = Number(payload.clienteId);
      payload.petId = Number(payload.petId);
      payload.servicoId = Number(payload.servicoId);

      const petSelecionado = state.pets.find(p => Number(p.id) === payload.petId);
      if (petSelecionado && Number(petSelecionado.clienteId) !== payload.clienteId) {
        return aviso('O pet selecionado não pertence ao cliente escolhido.');
      }
    }

    const id = $(c.id).value;

    try {
      await requisicao(id ? `${c.endpoint}/${id}` : c.endpoint, {
        method: id ? 'PUT' : 'POST',
        body: JSON.stringify(payload)
      });

      resetar(tipo);
      await carregarTudo();
      aviso(id ? 'Cadastro atualizado com sucesso!' : 'Cadastro criado com sucesso!');
    } catch (error) {
      aviso(error.message);
    }
  });

  if ($(c.cancel)) {
    $(c.cancel).addEventListener('click', () => resetar(tipo));
  }
});

window.editar = function(tipo, id) {
  const c = config[tipo];
  if (!c) return;

  const registro = c.data().find(item => Number(item.id) === Number(id));
  if (!registro) return aviso('Registro não encontrado.');

  $(c.id).value = registro.id;

  for (const [campo, elemento] of Object.entries(c.fields)) {
    const input = $(elemento);
    if (!input) continue;

    let valor = registro[campo] ?? '';

    if (tipo === 'agendamento' && campo === 'dataHora' && valor) {
      const data = new Date(valor);
      if (!Number.isNaN(data.getTime())) {
        const local = new Date(data.getTime() - data.getTimezoneOffset() * 60000);
        valor = local.toISOString().slice(0, 16);
      }
    }

    input.value = valor;
  }

  if (tipo === 'agendamento' && $('agendamento-status')) {
    $('agendamento-status').value = registro.status || 'Agendado';
  }

  $(c.submit).textContent = 'Salvar alterações';
  $(c.cancel)?.classList.remove('hidden');
  $(c.form).scrollIntoView({ behavior: 'smooth', block: 'center' });
};

window.remover = async function(tipo, id) {
  const c = config[tipo];
  if (!c) return;

  if (!confirm('Tem certeza de que deseja excluir este registro?')) return;

  try {
    await requisicao(`${c.endpoint}/${id}`, { method: 'DELETE' });
    await carregarTudo();
    aviso('Registro removido com sucesso!');
  } catch (error) {
    aviso(error.message);
  }
};

carregarTudo();