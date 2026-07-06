import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';
import { hashSenha } from '../utils/password';

const lerUsuarios = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVES_STORAGE.USUARIOS) || '[]');
  } catch {
    return [];
  }
};

const salvarUsuarios = (lista) => localStorage.setItem(CHAVES_STORAGE.USUARIOS, JSON.stringify(lista));

const lerSessao = () => {
  try {
    const s = JSON.parse(localStorage.getItem(CHAVES_STORAGE.USUARIO_SESSAO) || 'null');
    if (s?.expira > Date.now()) return s;
    localStorage.removeItem(CHAVES_STORAGE.USUARIO_SESSAO);
    return null;
  } catch {
    return null;
  }
};

const salvarSessao = (userId) => {
  localStorage.setItem(
    CHAVES_STORAGE.USUARIO_SESSAO,
    JSON.stringify({ userId, expira: Date.now() + 7 * 24 * 60 * 60 * 1000 })
  );
};

export const useUserStore = create((set, get) => ({
  usuario: null,
  usuarios: [],

  carregar: () => {
    const usuarios = lerUsuarios();
    const sessao = lerSessao();
    const usuario = sessao ? usuarios.find((u) => u.id === sessao.userId) || null : null;
    set({ usuarios, usuario });
  },

  registrar: (dados) => {
    const usuarios = lerUsuarios();
    if (usuarios.some((u) => u.email.toLowerCase() === dados.email.toLowerCase())) {
      return { ok: false, erro: 'Este email já está cadastrado.' };
    }
    const novo = {
      id: `u_${Date.now()}`,
      status: 'pendente',
      cadastradoEm: new Date().toISOString(),
      ...dados,
      email: dados.email.trim().toLowerCase(),
      senhaHash: hashSenha(dados.senha),
    };
    delete novo.senha;
    delete novo.confirmarSenha;
    const lista = [...usuarios, novo];
    salvarUsuarios(lista);
    set({ usuarios: lista });
    return { ok: true, usuario: novo };
  },

  login: (email, senha) => {
    const usuarios = lerUsuarios();
    const user = usuarios.find((u) => u.email === email.trim().toLowerCase());
    if (!user || user.senhaHash !== hashSenha(senha)) {
      return { ok: false, erro: 'Email ou senha incorretos.' };
    }
    if (user.status === 'bloqueado' || user.status === 'inativo') {
      return { ok: false, erro: 'Conta desativada. Entre em contato com a equipe.' };
    }
    salvarSessao(user.id);
    set({ usuario: user, usuarios });
    return { ok: true, usuario: user, pendente: user.status === 'pendente' };
  },

  atualizarUsuario: (id, patch) => {
    const usuarios = lerUsuarios().map((u) => (u.id === id ? { ...u, ...patch } : u));
    salvarUsuarios(usuarios);
    const usuario = get().usuario?.id === id ? { ...get().usuario, ...patch } : get().usuario;
    set({ usuarios, usuario });
  },

  logout: () => {
    localStorage.removeItem(CHAVES_STORAGE.USUARIO_SESSAO);
    set({ usuario: null });
  },

  isAtivo: () => get().usuario?.status === 'ativo',
  isPendente: () => get().usuario?.status === 'pendente',
  isLogado: () => !!get().usuario,

  setUsuariosSeed: (lista) => {
    salvarUsuarios(lista);
    set({ usuarios: lista });
  },

  aprovar: (id) => {
    const patch = { status: 'ativo', aprovadoEm: new Date().toISOString() };
    get().atualizarUsuario(id, patch);
    return { ok: true };
  },

  bloquear: (id) => {
    get().atualizarUsuario(id, { status: 'bloqueado' });
    return { ok: true };
  },

  inativar: (id) => {
    get().atualizarUsuario(id, { status: 'inativo' });
    return { ok: true };
  },

  reativar: (id) => {
    get().atualizarUsuario(id, { status: 'ativo' });
    return { ok: true };
  },

  excluir: (id) => {
    const usuarios = lerUsuarios().filter((u) => u.id !== id);
    salvarUsuarios(usuarios);
    const sessao = lerSessao();
    if (sessao?.userId === id) localStorage.removeItem(CHAVES_STORAGE.USUARIO_SESSAO);
    set({ usuarios, usuario: get().usuario?.id === id ? null : get().usuario });
    return { ok: true };
  },

  buscarPorId: (id) => lerUsuarios().find((u) => u.id === id),

  estatisticas: () => {
    const lista = lerUsuarios();
    const porStatus = (s) => lista.filter((u) => u.status === s).length;
    const porTipo = (t) => lista.filter((u) => u.tipo === t).length;
    const ultimos30 = lista.filter((u) => {
      const d = new Date(u.cadastradoEm);
      return Date.now() - d.getTime() < 30 * 24 * 60 * 60 * 1000;
    }).length;
    return {
      total: lista.length,
      pendentes: porStatus('pendente'),
      ativos: porStatus('ativo'),
      bloqueados: porStatus('bloqueado'),
      inativos: porStatus('inativo'),
      voluntarios: porTipo('voluntario'),
      doadores: porTipo('doador'),
      beneficiarios: porTipo('beneficiario'),
      novos30dias: ultimos30,
    };
  },
}));
