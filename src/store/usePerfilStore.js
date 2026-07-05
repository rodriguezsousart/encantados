import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const ler = () => {
  try {
    const d = localStorage.getItem(CHAVES_STORAGE.PERFIL);
    return d ? JSON.parse(d) : null;
  } catch {
    return null;
  }
};

const salvar = (perfil) => localStorage.setItem(CHAVES_STORAGE.PERFIL, JSON.stringify(perfil));

export const usePerfilStore = create((set, get) => ({
  perfil: null,

  carregar: () => set({ perfil: ler() }),

  salvarPerfil: ({ nome, telefone }) => {
    const existente = get().perfil;
    const perfil = {
      id: existente?.id || `m_${Date.now()}`,
      nome: nome.trim(),
      telefone: telefone.trim(),
      desde: existente?.desde || new Date().toISOString(),
    };
    salvar(perfil);
    set({ perfil });
    return perfil;
  },

  sair: () => {
    localStorage.removeItem(CHAVES_STORAGE.PERFIL);
    set({ perfil: null });
  },
}));
