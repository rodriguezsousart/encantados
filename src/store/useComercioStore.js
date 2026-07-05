import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const SEED = [
  { id: 'c1', nome: 'Mercadinho da Dona Maria', categoria: 'Mercearia', telefone: '5585987654321', endereco: 'Rua Principal, 45', whatsapp: true, aprovado: true },
  { id: 'c2', nome: 'Farmácia Popular do Bairro', categoria: 'Farmácia', telefone: '5585912345678', endereco: 'Av. Central, 12', whatsapp: true, aprovado: true },
  { id: 'c3', nome: 'Salão Beleza Comunitária', categoria: 'Salão', telefone: '5585998877665', endereco: 'Travessa das Flores, 8', whatsapp: true, aprovado: true },
  { id: 'c4', nome: 'Bolo da Tia Zélia', categoria: 'Alimentação', telefone: '5585988112233', endereco: 'Conjunto Ceará', whatsapp: true, aprovado: true },
];

const ler = () => {
  try {
    const d = localStorage.getItem(CHAVES_STORAGE.COMERCIO);
    return d ? JSON.parse(d) : null;
  } catch {
    return null;
  }
};

const salvar = (lista) => localStorage.setItem(CHAVES_STORAGE.COMERCIO, JSON.stringify(lista));

export const useComercioStore = create((set, get) => ({
  comercios: SEED,

  carregar: () => {
    const dados = ler();
    if (dados?.length) set({ comercios: dados });
    else salvar(SEED);
  },

  aprovados: () => get().comercios.filter((c) => c.aprovado !== false),

  adicionar: (item) => {
    const novo = { ...item, id: `c_${Date.now()}`, aprovado: false };
    const lista = [...get().comercios, novo];
    salvar(lista);
    set({ comercios: lista });
    return novo;
  },

  atualizar: (id, campos) => {
    const lista = get().comercios.map((c) => (c.id === id ? { ...c, ...campos } : c));
    salvar(lista);
    set({ comercios: lista });
  },

  aprovar: (id) => get().atualizar(id, { aprovado: true }),

  remover: (id) => {
    const lista = get().comercios.filter((c) => c.id !== id);
    salvar(lista);
    set({ comercios: lista });
  },
}));
