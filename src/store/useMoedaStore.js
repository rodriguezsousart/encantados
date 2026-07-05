import { create } from 'zustand';
import { CHAVES_STORAGE } from '../utils/theme';

const ACOES_PADRAO = [
  { id: 'mutirao', label: 'Participar de mutirão de limpeza', pontos: 50 },
  { id: 'ajuda_idoso', label: 'Ajudar um idoso com compras', pontos: 30 },
  { id: 'escola', label: 'Levar criança à escola', pontos: 20 },
  { id: 'reciclagem', label: 'Reciclar 1kg de plástico', pontos: 15 },
  { id: 'doacao', label: 'Doar roupa ou alimento', pontos: 25 },
  { id: 'reuniao', label: 'Comparecer à reunião da associação', pontos: 10 },
];

const RECOMPENSAS_PADRAO = [
  { id: 'recarga_10', label: 'Recarga de celular R$ 10', custo: 100 },
  { id: 'cesta', label: 'Cesta básica', custo: 200 },
  { id: 'desconto_mercado', label: 'Desconto no mercadinho parceiro', custo: 80 },
  { id: 'corte', label: 'Corte de cabelo no salão parceiro', custo: 60 },
];

const ler = () => {
  try {
    const d = localStorage.getItem(CHAVES_STORAGE.MOEDA);
    return d ? JSON.parse(d) : null;
  } catch {
    return null;
  }
};

const salvar = (dados) => localStorage.setItem(CHAVES_STORAGE.MOEDA, JSON.stringify(dados));

const estadoInicial = () => ({
  acoes: ACOES_PADRAO,
  recompensas: RECOMPENSAS_PADRAO,
  saldos: {},
  extrato: [],
  resgatesPendentes: [],
});

export const useMoedaStore = create((set, get) => ({
  ...estadoInicial(),

  carregar: () => {
    const dados = ler();
    if (dados) set(dados);
    else {
      const init = estadoInicial();
      salvar(init);
      set(init);
    }
  },

  persistir: () => {
    const { acoes, recompensas, saldos, extrato, resgatesPendentes } = get();
    salvar({ acoes, recompensas, saldos, extrato, resgatesPendentes });
  },

  saldo: (perfilId) => get().saldos[perfilId] || 0,

  creditar: (perfilId, acaoId, nomeMorador) => {
    const acao = get().acoes.find((a) => a.id === acaoId);
    if (!acao) return { ok: false };
    const saldos = { ...get().saldos };
    saldos[perfilId] = (saldos[perfilId] || 0) + acao.pontos;
    const extrato = [
      { id: Date.now(), perfilId, tipo: 'credito', descricao: acao.label, pontos: acao.pontos, data: new Date().toISOString(), nome: nomeMorador },
      ...get().extrato,
    ].slice(0, 200);
    set({ saldos, extrato });
    get().persistir();
    return { ok: true, pontos: acao.pontos };
  },

  solicitarResgate: (perfilId, recompensaId, nomeMorador) => {
    const rec = get().recompensas.find((r) => r.id === recompensaId);
    const saldo = get().saldo(perfilId);
    if (!rec || saldo < rec.custo) return { ok: false, erro: 'Pontos insuficientes.' };
    const saldos = { ...get().saldos, [perfilId]: saldo - rec.custo };
    const resgatesPendentes = [
      ...get().resgatesPendentes,
      { id: Date.now(), perfilId, recompensaId, label: rec.label, custo: rec.custo, nome: nomeMorador, data: new Date().toISOString(), status: 'pendente' },
    ];
    const extrato = [
      { id: Date.now() + 1, perfilId, tipo: 'debito', descricao: `Resgate: ${rec.label}`, pontos: -rec.custo, data: new Date().toISOString(), nome: nomeMorador },
      ...get().extrato,
    ].slice(0, 200);
    set({ saldos, resgatesPendentes, extrato });
    get().persistir();
    return { ok: true };
  },

  aprovarResgate: (resgateId) => {
    const resgatesPendentes = get().resgatesPendentes.map((r) =>
      r.id === resgateId ? { ...r, status: 'aprovado' } : r
    );
    set({ resgatesPendentes });
    get().persistir();
  },

  totalComunidade: () => Object.values(get().saldos).reduce((a, b) => a + b, 0),

  rankingAnonimo: () => {
    const entradas = Object.entries(get().saldos)
      .map(([id, pts]) => ({ id: id.slice(-4), pontos: pts }))
      .sort((a, b) => b.pontos - a.pontos)
      .slice(0, 5);
    return entradas;
  },
}));
