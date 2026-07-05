import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';
import { BENEFICIOS_PADRAO } from '../data/benefitsCalendar';

const ler = () => {
  try {
    const dados = localStorage.getItem(CHAVES_STORAGE.BENEFICIOS);
    return dados ? JSON.parse(dados) : null;
  } catch {
    return null;
  }
};

const salvar = (lista) => {
  localStorage.setItem(CHAVES_STORAGE.BENEFICIOS, JSON.stringify({
    beneficios: lista,
    atualizadoEm: new Date().toISOString(),
    atualizadoPor: 'admin',
  }));
};

export const useBeneficiosStore = create((set, get) => ({
  beneficios: BENEFICIOS_PADRAO,
  atualizadoEm: null,

  carregar: () => {
    const dados = ler();
    if (dados?.beneficios?.length) {
      set({ beneficios: dados.beneficios, atualizadoEm: dados.atualizadoEm });
    } else {
      salvar(BENEFICIOS_PADRAO);
      set({ beneficios: BENEFICIOS_PADRAO, atualizadoEm: new Date().toISOString() });
    }
  },

  atualizar: (id, campos) => {
    const lista = get().beneficios.map((b) =>
      b.id === id ? { ...b, ...campos } : b
    );
    salvar(lista);
    set({ beneficios: lista, atualizadoEm: new Date().toISOString() });
  },

  adicionar: (beneficio) => {
    const lista = [...get().beneficios, { ...beneficio, id: `custom_${Date.now()}`, ativo: true }];
    salvar(lista);
    set({ beneficios: lista, atualizadoEm: new Date().toISOString() });
  },

  remover: (id) => {
    const lista = get().beneficios.filter((b) => b.id !== id);
    salvar(lista);
    set({ beneficios: lista, atualizadoEm: new Date().toISOString() });
  },

  ativos: () => get().beneficios.filter((b) => b.ativo !== false),
}));
