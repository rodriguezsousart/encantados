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

  resumoAdmin: () => {
    const campanhas = get().campanhas;
    const ativas = campanhas.filter((c) => c.status === 'ativa');
    const comMeta = campanhas.filter((c) => c.meta);
    const arrecadado = comMeta.reduce((s, c) => s + (c.arrecadado || 0), 0);
    const meta = comMeta.reduce((s, c) => s + (c.meta || 0), 0);
    const inscricoes = campanhas.reduce((s, c) => s + (c.inscritos?.length || 0), 0);
    const vagas = campanhas.reduce((s, c) => s + (c.vagas || 0), 0);
    return { total: campanhas.length, ativas: ativas.length, arrecadado, meta, inscricoes, vagas, campanhas };
  },

  campanhasDoUsuario: (userId) =>
    get().campanhas.filter((c) => c.inscritos?.includes(userId)).map((c) => c.titulo),
}));
