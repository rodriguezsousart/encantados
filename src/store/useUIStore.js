import { create } from 'zustand';

export const useUIStore = create((set) => ({
  buscaGlobal: '',
  modalAberto: null,
  confirmDialog: null,
  loginModal: null,

  setBuscaGlobal: (busca) => set({ buscaGlobal: busca }),
  abrirModal: (modal) => set({ modalAberto: modal }),
  fecharModal: () => set({ modalAberto: null }),

  abrirLoginModal: (config = {}) =>
    set({ loginModal: { aberto: true, mensagem: config.mensagem || '', redirect: config.redirect || '/' } }),
  fecharLoginModal: () => set({ loginModal: null }),

  mostrarConfirmacao: (config) => set({ confirmDialog: config }),
  fecharConfirmacao: () => set({ confirmDialog: null }),
}));
