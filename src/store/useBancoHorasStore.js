import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const OFERTAS_PADRAO = [
  { id: 1, servico: 'Levar ao médico', tempo: '2h', autor: 'Morador #12' },
  { id: 2, servico: 'Consertar torneira', tempo: '1h', autor: 'Morador #07' },
  { id: 3, servico: 'Aulas de reforço', tempo: '3h/semana', autor: 'Morador #23' },
];

const PEDIDOS_PADRAO = [
  { id: 1, servico: 'Compras no mercado', tempo: '1h', autor: 'Morador #05' },
  { id: 2, servico: 'Cuidar de criança', tempo: '4h', autor: 'Morador #18' },
];

const ler = () => {
  try {
    const d = localStorage.getItem(CHAVES_STORAGE.BANCO_HORAS);
    return d ? JSON.parse(d) : null;
  } catch {
    return null;
  }
};

const salvar = (dados) => localStorage.setItem(CHAVES_STORAGE.BANCO_HORAS, JSON.stringify(dados));

export const useBancoHorasStore = create((set, get) => ({
  saldoHoras: 4,
  ofertas: OFERTAS_PADRAO,
  pedidos: PEDIDOS_PADRAO,

  carregar: () => {
    const dados = ler();
    if (dados) set(dados);
    else salvar({ saldoHoras: 4, ofertas: OFERTAS_PADRAO, pedidos: PEDIDOS_PADRAO });
  },

  persistir: () => {
    const { saldoHoras, ofertas, pedidos } = get();
    salvar({ saldoHoras, ofertas, pedidos });
  },

  adicionarOferta: (servico, tempo) => {
    const ofertas = [{ id: Date.now(), servico, tempo, autor: 'Você' }, ...get().ofertas];
    set({ ofertas });
    get().persistir();
  },

  adicionarPedido: (servico, tempo) => {
    const pedidos = [{ id: Date.now(), servico, tempo, autor: 'Você' }, ...get().pedidos];
    set({ pedidos });
    get().persistir();
  },
}));
