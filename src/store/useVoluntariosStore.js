import { create } from 'zustand';
import * as storage from '../data/storage';

export const useVoluntariosStore = create((set, get) => ({
  voluntarios: [],

  carregar: () => set({ voluntarios: storage.listarVoluntarios() }),

  adicionar: (dados) => {
    const novo = storage.salvarVoluntario(dados);
    set({ voluntarios: storage.listarVoluntarios() });
    return novo;
  },

  atualizar: (id, dados) => {
    storage.atualizarVoluntario(id, dados);
    set({ voluntarios: storage.listarVoluntarios() });
  },

  excluir: (id) => {
    storage.deletarVoluntario(id);
    set({ voluntarios: storage.listarVoluntarios() });
  },

  obter: (id) => get().voluntarios.find((v) => v.id === id) || storage.obterVoluntario(id),

  buscar: (termo, filtros = {}) => {
    let lista = get().voluntarios;
    if (termo) {
      const t = termo.toLowerCase();
      lista = lista.filter((v) =>
        v.nome.toLowerCase().includes(t) || v.profissao?.toLowerCase().includes(t)
      );
    }
    if (filtros.area) lista = lista.filter((v) => v.area === filtros.area);
    if (filtros.ordenacao === 'apadrinhamentos') {
      lista = [...lista].sort((a, b) => (b.familiasApadrinhadas || 0) - (a.familiasApadrinhadas || 0));
    }
    return lista;
  },

  ranking: () =>
    [...get().voluntarios].sort((a, b) => (b.familiasApadrinhadas || 0) - (a.familiasApadrinhadas || 0)).slice(0, 5),
}));
