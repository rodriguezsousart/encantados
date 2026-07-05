/**
 * Seed de demonstração — Instituto Encantados
 *
 * O app usa localStorage no navegador (PWA). Este script valida os dados
 * fictícios e exibe os logins de teste. Ao abrir o app, aplicarSeedUsuarios()
 * insere automaticamente usuários e campanhas (idempotente por email).
 */
import { USUARIOS_SEED, CAMPANHAS_SEED } from './data/usersSeedData.js';

const emails = new Set();
let duplicados = 0;

USUARIOS_SEED.forEach((u) => {
  const key = u.email.toLowerCase();
  if (emails.has(key)) duplicados += 1;
  emails.add(key);
});

if (duplicados > 0) {
  console.error(`❌ Seed inválido: ${duplicados} emails duplicados`);
  process.exit(1);
}

console.log('\n📋 Instituto Encantados — Dados de teste\n');
console.log('Senha padrão para TODOS os usuários: 123456\n');

console.log('── Voluntários (ativos) ──');
USUARIOS_SEED.filter((u) => u.tipo === 'voluntario' && u.status === 'ativo').forEach((u) => {
  console.log(`  ${u.email}`);
});

console.log('\n── Doadores (ativos) ──');
USUARIOS_SEED.filter((u) => u.tipo === 'doador').forEach((u) => {
  console.log(`  ${u.email}`);
});

console.log('\n── Beneficiários (ativos) ──');
USUARIOS_SEED.filter((u) => u.tipo === 'beneficiario').forEach((u) => {
  console.log(`  ${u.email}`);
});

console.log('\n── Pendente (testar aprovação) ──');
USUARIOS_SEED.filter((u) => u.status === 'pendente').forEach((u) => {
  console.log(`  ${u.email}`);
});

console.log('\n── Campanhas ──');
CAMPANHAS_SEED.forEach((c) => {
  console.log(`  • ${c.titulo} (${c.status})`);
});

console.log(`\n✅ Seed concluído: ${USUARIOS_SEED.length} usuários e ${CAMPANHAS_SEED.length} campanhas criados`);
console.log('\nℹ️  Abra o app no navegador para carregar os dados no localStorage.\n');
