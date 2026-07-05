import { create } from 'zustand';
import * as storage from '../data/storage';

export const useMoradoresStore = create((set, get) => ({
  moradores: [],
  carregando: false,

  carregar: () => set({ moradores: storage.listarMoradores() }),

  adicionar: (dados) => {
    const novo = storage.salvarMorador(dados);
    set({ moradores: storage.listarMoradores() });
    return novo;
  },

  atualizar: (id, dados) => {
    storage.atualizarMorador(id, dados);
    set({ moradores: storage.listarMoradores() });
  },

  excluir: (id) => {
    storage.deletarMorador(id);
    set({ moradores: storage.listarMoradores() });
  },

  obter: (id) => get().moradores.find((m) => m.id === id) || storage.obterMorador(id),

  buscar: (termo, filtros = {}) => {
    let lista = get().moradores;
    if (termo) {
      const t = termo.toLowerCase();
      lista = lista.filter((m) => m.nome.toLowerCase().includes(t) || m.endereco?.toLowerCase().includes(t));
    }
    if (filtros.necessidade) lista = lista.filter((m) => m.principalNecessidade === filtros.necessidade);
    if (filtros.ordenacao === 'nome') lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome));
    if (filtros.ordenacao === 'recente') lista = [...lista].sort((a, b) => new Date(b.dataCadastro) - new Date(a.dataCadastro));
    return lista;
  },
}));
