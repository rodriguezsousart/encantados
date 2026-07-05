import { create } from 'zustand';
import * as storage from '../data/storage';
import { BADGES } from '../utils/constants';
import toast from 'react-hot-toast';

export const useGamificacaoStore = create((set, get) => ({
  selos: [],

  carregar: () => set({ selos: storage.listarSelos() }),

  verificarConquistas: (stats) => {
    const conquistas = [];
    const { totalMoradores, totalVoluntarios, totalEventosConcluidos, totalApadrinhamentos, totalPosts } = stats;

    if (totalMoradores >= 1) conquistas.push('primeiro_cadastro');
    if (totalMoradores >= 10) conquistas.push('dez_familias');
    if (totalMoradores >= 100) conquistas.push('cem_familias');
    if (totalVoluntarios >= 10) conquistas.push('dez_voluntarios');
    if (totalEventosConcluidos >= 1) conquistas.push('evento_realizado');
    if (totalEventosConcluidos >= 5) conquistas.push('cinco_eventos');
    if (totalApadrinhamentos >= 1) conquistas.push('apadrinhamento');
    if (totalPosts >= 1) conquistas.push('primeiro_post');

    conquistas.forEach((seloId) => {
      const desbloqueou = storage.desbloquearSelo(seloId);
      if (desbloqueou) {
        const badge = BADGES[seloId.toUpperCase()] || Object.values(BADGES).find((b) => b.id === seloId);
        if (badge) toast.success(`🏆 Selo desbloqueado: ${badge.nome}!`, { duration: 5000 });
      }
    });

    set({ selos: storage.listarSelos() });
  },

  obterBadge: (seloId) => Object.values(BADGES).find((b) => b.id === seloId),
}));
