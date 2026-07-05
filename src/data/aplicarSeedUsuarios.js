import { CHAVES_STORAGE } from '../utils/theme';
import { USUARIOS_SEED, CAMPANHAS_SEED } from './usersSeedData';

export const aplicarSeedUsuarios = () => {
  const existentes = JSON.parse(localStorage.getItem(CHAVES_STORAGE.USUARIOS) || '[]');
  const emails = new Set(existentes.map((u) => u.email.toLowerCase()));

  const novos = USUARIOS_SEED.filter((u) => !emails.has(u.email.toLowerCase()));
  if (novos.length) {
    localStorage.setItem(CHAVES_STORAGE.USUARIOS, JSON.stringify([...existentes, ...novos]));
  }

  const campExist = JSON.parse(localStorage.getItem(CHAVES_STORAGE.CAMPANHAS) || '[]');
  let campanhasNovas = 0;
  if (campExist.length === 0) {
    localStorage.setItem(CHAVES_STORAGE.CAMPANHAS, JSON.stringify(CAMPANHAS_SEED));
    campanhasNovas = CAMPANHAS_SEED.length;
  }

  if (typeof console !== 'undefined' && (novos.length || campanhasNovas)) {
    console.info(`✅ Seed concluído: ${USUARIOS_SEED.length} usuários e ${CAMPANHAS_SEED.length} campanhas disponíveis`);
  }

  return { ok: true, usuarios: novos.length, campanhas: campanhasNovas };
};
