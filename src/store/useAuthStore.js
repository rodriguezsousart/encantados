import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'admin@encantados.org';
const ADMIN_SENHA = import.meta.env.VITE_ADMIN_SENHA || 'encantados2026';

export const useAuthStore = create((set) => ({
  isAdmin: false,
  email: null,

  carregar: () => {
    try {
      const sessao = sessionStorage.getItem(CHAVES_STORAGE.AUTH);
      if (sessao) {
        const { email, expira } = JSON.parse(sessao);
        if (expira > Date.now()) {
          set({ isAdmin: true, email });
          return;
        }
        sessionStorage.removeItem(CHAVES_STORAGE.AUTH);
      }
    } catch { /* sessão inválida */ }
    set({ isAdmin: false, email: null });
  },

  loginAdmin: (email, senha) => {
    if (email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() && senha === ADMIN_SENHA) {
      const sessao = { email, expira: Date.now() + 8 * 60 * 60 * 1000 };
      sessionStorage.setItem(CHAVES_STORAGE.AUTH, JSON.stringify(sessao));
      set({ isAdmin: true, email });
      return { ok: true };
    }
    return { ok: false, erro: 'Email ou senha incorretos.' };
  },

  logout: () => {
    sessionStorage.removeItem(CHAVES_STORAGE.AUTH);
    set({ isAdmin: false, email: null });
  },
}));
