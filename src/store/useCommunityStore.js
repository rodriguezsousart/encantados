import { create } from 'zustand';
import * as storage from '../data/storage';

export const useCommunityStore = create((set) => ({
  posts: [],
  filtro: 'todos',

  carregar: () => set({ posts: storage.listarPosts() }),

  publicar: (dados) => {
    storage.salvarPost(dados);
    set({ posts: storage.listarPosts() });
  },

  curtir: (postId) => {
    storage.curtirPost(postId);
    set({ posts: storage.listarPosts() });
  },

  comentar: (postId, autor, texto) => {
    storage.comentarPost(postId, autor, texto);
    set({ posts: storage.listarPosts() });
  },

  setFiltro: (filtro) => set({ filtro }),

  filtrados: () => {
    const { posts, filtro } = useCommunityStore.getState();
    if (filtro === 'todos') return posts;
    return posts.filter((p) => p.tipo === filtro);
  },
}));
