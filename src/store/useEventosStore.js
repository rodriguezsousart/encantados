import { create } from 'zustand';
import * as storage from '../data/storage';

export const useEventosStore = create((set, get) => ({
  eventos: [],

  carregar: () => set({ eventos: storage.listarEventos() }),

  adicionar: (dados) => {
    const novo = storage.salvarEvento(dados);
    set({ eventos: storage.listarEventos() });
    return novo;
  },

  atualizar: (id, dados) => {
    storage.atualizarEvento(id, dados);
    set({ eventos: storage.listarEventos() });
  },

  excluir: (id) => {
    storage.deletarEvento(id);
    set({ eventos: storage.listarEventos() });
  },

  obter: (id) => get().eventos.find((e) => e.id === id) || storage.obterEvento(id),

  registrarPresenca: (eventoId, moradorId, presente) => {
    storage.registrarPresenca(eventoId, moradorId, presente);
    set({ eventos: storage.listarEventos() });
  },

  concluir: (eventoId) => {
    storage.concluirEvento(eventoId);
    set({ eventos: storage.listarEventos() });
  },

  futuros: () => {
    const hoje = new Date().toISOString().split('T')[0];
    return get().eventos.filter((e) => e.data >= hoje && !e.concluido).sort((a, b) => a.data.localeCompare(b.data));
  },

  passados: () => {
    const hoje = new Date().toISOString().split('T')[0];
    return get().eventos.filter((e) => e.data < hoje || e.concluido).sort((a, b) => b.data.localeCompare(a.data));
  },
}));
