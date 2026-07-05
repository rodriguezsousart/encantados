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
}));
