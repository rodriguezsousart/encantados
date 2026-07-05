import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const ler = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVES_STORAGE.CAMPANHAS) || '[]');
  } catch {
    return [];
  }
};

const salvar = (lista) => localStorage.setItem(CHAVES_STORAGE.CAMPANHAS, JSON.stringify(lista));

export const useCampanhasStore = create((set, get) => ({
  campanhas: [],

  carregar: () => set({ campanhas: ler() }),

  setCampanhas: (lista) => {
    salvar(lista);
    set({ campanhas: lista });
  },

  inscrever: (campanhaId, userId) => {
    const campanhas = ler().map((c) => {
      if (c.id !== campanhaId) return c;
      if (c.inscritos?.includes(userId)) return c;
      if ((c.inscritos?.length || 0) >= c.vagas) return c;
      return { ...c, inscritos: [...(c.inscritos || []), userId] };
    });
    salvar(campanhas);
    set({ campanhas });
    return campanhas.find((c) => c.id === campanhaId);
  },

  ativas: () => get().campanhas.filter((c) => c.status === 'ativa'),

  porUsuario: (userId) =>
    get().campanhas.filter((c) => c.inscritos?.includes(userId) || c.doacoes?.some((d) => d.userId === userId)),
}));
