import { CHAVES_STORAGE } from '../utils/theme';

// Migração de dados da v1 para v2
const migrarDadosLegados = () => {
  const migracoes = [
    ['moradores', CHAVES_STORAGE.MORADORES],
    ['voluntarios', CHAVES_STORAGE.VOLUNTARIOS],
    ['eventos', CHAVES_STORAGE.EVENTOS],
  ];
  migracoes.forEach(([antiga, nova]) => {
    if (!localStorage.getItem(nova) && localStorage.getItem(antiga)) {
      localStorage.setItem(nova, localStorage.getItem(antiga));
    }
  });
};
migrarDadosLegados();

const ler = (chave) => {
  try {
    const dados = localStorage.getItem(chave);
    return dados ? JSON.parse(dados) : [];
  } catch {
    return [];
  }
};

const salvar = (chave, dados) => {
  localStorage.setItem(chave, JSON.stringify(dados));
};

const gerarId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

// Atividades (feed do sistema)
export const registrarAtividade = (tipo, descricao, meta = {}) => {
  const atividades = ler(CHAVES_STORAGE.ATIVIDADES);
  atividades.unshift({
    id: gerarId(),
    tipo,
    descricao,
    meta,
    data: new Date().toISOString(),
  });
  salvar(CHAVES_STORAGE.ATIVIDADES, atividades.slice(0, 100));
};

export const listarAtividades = () => ler(CHAVES_STORAGE.ATIVIDADES);

// Moradores
export const salvarMorador = (morador) => {
  const moradores = listarMoradores();
  const novo = { ...morador, id: gerarId(), dataCadastro: new Date().toISOString(), eventosParticipados: 0 };
  moradores.push(novo);
  salvar(CHAVES_STORAGE.MORADORES, moradores);
  registrarAtividade('morador', `Nova família cadastrada: ${novo.nome}`, { moradorId: novo.id });
  return novo;
};

export const listarMoradores = () => ler(CHAVES_STORAGE.MORADORES);
export const obterMorador = (id) => listarMoradores().find((m) => m.id === id);
export const atualizarMorador = (id, dados) => {
  const moradores = listarMoradores();
  const idx = moradores.findIndex((m) => m.id === id);
  if (idx === -1) return null;
  moradores[idx] = { ...moradores[idx], ...dados, id };
  salvar(CHAVES_STORAGE.MORADORES, moradores);
  return moradores[idx];
};
export const deletarMorador = (id) => {
  const moradores = listarMoradores().filter((m) => m.id !== id);
  salvar(CHAVES_STORAGE.MORADORES, moradores);
};

// Voluntários
export const salvarVoluntario = (voluntario) => {
  const voluntarios = listarVoluntarios();
  const novo = {
    ...voluntario,
    id: gerarId(),
    dataCadastro: new Date().toISOString(),
    eventosParticipados: 0,
    horasDedicadas: 0,
    selos: [],
    familiasApadrinhadas: 0,
  };
  voluntarios.push(novo);
  salvar(CHAVES_STORAGE.VOLUNTARIOS, voluntarios);
  registrarAtividade('voluntario', `Novo voluntário: ${novo.nome}`, { voluntarioId: novo.id });
  return novo;
};

export const listarVoluntarios = () => ler(CHAVES_STORAGE.VOLUNTARIOS);
export const obterVoluntario = (id) => listarVoluntarios().find((v) => v.id === id);
export const atualizarVoluntario = (id, dados) => {
  const voluntarios = listarVoluntarios();
  const idx = voluntarios.findIndex((v) => v.id === id);
  if (idx === -1) return null;
  voluntarios[idx] = { ...voluntarios[idx], ...dados, id };
  salvar(CHAVES_STORAGE.VOLUNTARIOS, voluntarios);
  return voluntarios[idx];
};
export const deletarVoluntario = (id) => {
  salvar(CHAVES_STORAGE.VOLUNTARIOS, listarVoluntarios().filter((v) => v.id !== id));
};

// Eventos
export const salvarEvento = (evento) => {
  const eventos = listarEventos();
  const novo = {
    ...evento,
    id: gerarId(),
    dataCriacao: new Date().toISOString(),
    confirmados: evento.confirmados || 0,
    participantes: evento.participantes || [],
    presencas: evento.presencas || {},
    concluido: false,
  };
  eventos.push(novo);
  salvar(CHAVES_STORAGE.EVENTOS, eventos);
  registrarAtividade('evento', `Novo evento criado: ${novo.titulo}`, { eventoId: novo.id });
  return novo;
};

export const listarEventos = () => ler(CHAVES_STORAGE.EVENTOS);
export const obterEvento = (id) => listarEventos().find((e) => e.id === id);
export const atualizarEvento = (id, dados) => {
  const eventos = listarEventos();
  const idx = eventos.findIndex((e) => e.id === id);
  if (idx === -1) return null;
  eventos[idx] = { ...eventos[idx], ...dados, id };
  salvar(CHAVES_STORAGE.EVENTOS, eventos);
  return eventos[idx];
};
export const deletarEvento = (id) => {
  salvar(CHAVES_STORAGE.EVENTOS, listarEventos().filter((e) => e.id !== id));
};

export const adicionarParticipanteEvento = (eventoId, moradorId) => {
  const evento = obterEvento(eventoId);
  if (!evento) return null;
  const participantes = evento.participantes || [];
  if (participantes.includes(moradorId)) return evento;
  if (participantes.length >= evento.vagas) return null;
  return atualizarEvento(eventoId, {
    participantes: [...participantes, moradorId],
    confirmados: participantes.length + 1,
  });
};

export const registrarPresenca = (eventoId, moradorId, presente) => {
  const evento = obterEvento(eventoId);
  if (!evento) return null;
  const presencas = { ...evento.presencas, [moradorId]: presente };
  const atualizado = atualizarEvento(eventoId, { presencas });
  if (presente) {
    const morador = obterMorador(moradorId);
    if (morador) {
      atualizarMorador(moradorId, { eventosParticipados: (morador.eventosParticipados || 0) + 1 });
    }
    registrarAtividade('presenca', `Presença registrada no evento ${evento.titulo}`, { eventoId, moradorId });
  }
  return atualizado;
};

export const concluirEvento = (eventoId) => {
  const evento = atualizarEvento(eventoId, { concluido: true });
  if (evento) registrarAtividade('evento_concluido', `Evento concluído: ${evento.titulo}`, { eventoId });
  return evento;
};

// Posts (Comunidade)
export const salvarPost = (post) => {
  const posts = listarPosts();
  const novo = {
    ...post,
    id: gerarId(),
    data: new Date().toISOString(),
    curtidas: 0,
    curtidoPor: [],
    comentarios: [],
  };
  posts.unshift(novo);
  salvar(CHAVES_STORAGE.POSTS, posts);
  registrarAtividade('post', `Nova publicação no mural`, { postId: novo.id });
  return novo;
};

export const listarPosts = () => ler(CHAVES_STORAGE.POSTS);
export const curtirPost = (postId, usuarioId = 'usuario') => {
  const posts = listarPosts();
  const idx = posts.findIndex((p) => p.id === postId);
  if (idx === -1) return null;
  const post = posts[idx];
  const jaCurtiu = post.curtidoPor?.includes(usuarioId);
  if (jaCurtiu) {
    post.curtidoPor = post.curtidoPor.filter((u) => u !== usuarioId);
    post.curtidas = Math.max(0, post.curtidas - 1);
  } else {
    post.curtidoPor = [...(post.curtidoPor || []), usuarioId];
    post.curtidas = (post.curtidas || 0) + 1;
  }
  posts[idx] = post;
  salvar(CHAVES_STORAGE.POSTS, posts);
  return post;
};

export const comentarPost = (postId, autor, texto) => {
  const posts = listarPosts();
  const idx = posts.findIndex((p) => p.id === postId);
  if (idx === -1) return null;
  const comentario = { id: gerarId(), autor, texto, data: new Date().toISOString() };
  posts[idx].comentarios = [...(posts[idx].comentarios || []), comentario];
  salvar(CHAVES_STORAGE.POSTS, posts);
  return posts[idx];
};

// Apadrinhamento
export const vincularApadrinhamento = (dados) => {
  const lista = listarApadrinhamentos();
  const novo = {
    ...dados,
    id: gerarId(),
    status: 'ativo',
    dataInicio: new Date().toISOString(),
  };
  lista.push(novo);
  salvar(CHAVES_STORAGE.APADRINHAMENTOS, lista);
  const voluntario = obterVoluntario(dados.voluntarioId);
  const morador = obterMorador(dados.moradorId);
  if (voluntario) {
    atualizarVoluntario(voluntario.id, {
      familiasApadrinhadas: (voluntario.familiasApadrinhadas || 0) + 1,
    });
  }
  if (morador) atualizarMorador(morador.id, { apadrinhadoPor: dados.voluntarioId });
  registrarAtividade('apadrinhamento', `${voluntario?.nome} apadrinhou ${morador?.nome}`, { apadrinhamentoId: novo.id });
  return novo;
};

export const listarApadrinhamentos = () => ler(CHAVES_STORAGE.APADRINHAMENTOS);
export const obterApadrinhamentoPorMorador = (moradorId) =>
  listarApadrinhamentos().find((a) => a.moradorId === moradorId && a.status === 'ativo');
export const atualizarApadrinhamento = (id, dados) => {
  const lista = listarApadrinhamentos();
  const idx = lista.findIndex((a) => a.id === id);
  if (idx === -1) return null;
  lista[idx] = { ...lista[idx], ...dados, id };
  salvar(CHAVES_STORAGE.APADRINHAMENTOS, lista);
  return lista[idx];
};

// Selos / Gamificação
export const listarSelos = () => ler(CHAVES_STORAGE.SELOS);
export const desbloquearSelo = (seloId) => {
  const selos = listarSelos();
  if (selos.includes(seloId)) return false;
  selos.push(seloId);
  salvar(CHAVES_STORAGE.SELOS, selos);
  return true;
};

export const seedAplicado = () => localStorage.getItem(CHAVES_STORAGE.SEED) === 'true';
export const marcarSeedAplicado = () => localStorage.setItem(CHAVES_STORAGE.SEED, 'true');
