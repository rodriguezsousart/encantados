import { create } from 'zustand';
import * as storage from '../data/storage';

export const useApadrinhamentoStore = create((set) => ({
  apadrinhamentos: [],

  carregar: () => set({ apadrinhamentos: storage.listarApadrinhamentos() }),

  vincular: (dados) => {
    const novo = storage.vincularApadrinhamento(dados);
    set({ apadrinhamentos: storage.listarApadrinhamentos() });
    return novo;
  },

  atualizar: (id, dados) => {
    storage.atualizarApadrinhamento(id, dados);
    set({ apadrinhamentos: storage.listarApadrinhamentos() });
  },

  porMorador: (moradorId) =>
    storage.listarApadrinhamentos().find((a) => a.moradorId === moradorId && a.status === 'ativo'),

  porVoluntario: (voluntarioId) =>
    storage.listarApadrinhamentos().filter((a) => a.voluntarioId === voluntarioId && a.status === 'ativo'),
}));
