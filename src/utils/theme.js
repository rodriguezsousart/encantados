// Paleta institucional — sóbria e profissional
export const CORES = {
  primaria: '#1B5E3B',
  primariaHover: '#14522F',
  secundaria: '#0D3B66',
  fundo: '#F4F2ED',
  card: '#FFFFFF',
  texto: '#1A1A1A',
  textoSecundario: '#4A4A4A',
  borda: '#E5E0D8',
  sucesso: '#1B5E3B',
};

export const BAIRRO_NOME = 'Álvaro Weyne';

/** Dados oficiais — Instituto Encantados */
export const WHATSAPP_INSTITUTO = '5585989098050';
export const TELEFONE_EXIBICAO = '(85) 98909-8050';
export const WHATSAPP_URL = 'https://wa.me/5585989098050';
export const INSTAGRAM_USER = 'instituto_encantados';
export const INSTAGRAM_URL = 'https://www.instagram.com/instituto_encantados/';
export const CNPJ_INSTITUTO = '58.855.710/0001-83';
export const ENDERECO_INSTITUTO = 'R. Trevo, 64 — Álvaro Weyne, Fortaleza/CE, 60335-640';

/** Container responsivo — mobile first, até 1200px */
export const PAGE_WRAP = 'max-w-[1200px] mx-auto px-4';

export const AREAS = {
  SAUDE: { id: 'Saúde', label: 'Saúde', bg: 'bg-[#0D3B66]', text: 'text-[#0D3B66]', light: 'bg-[#0D3B66]/10', badge: 'bg-[#0D3B66]/15 text-[#0D3B66]' },
  EDUCACAO: { id: 'Educação', label: 'Educação', bg: 'bg-[#1B5E3B]', text: 'text-[#1B5E3B]', light: 'bg-[#1B5E3B]/10', badge: 'bg-[#1B5E3B]/15 text-[#1B5E3B]' },
  ESPORTE: { id: 'Esporte', label: 'Esporte', bg: 'bg-[#0D3B66]', text: 'text-[#0D3B66]', light: 'bg-[#0D3B66]/10', badge: 'bg-[#0D3B66]/15 text-[#0D3B66]' },
};

export const AREAS_LISTA = Object.values(AREAS);

export const TIPOS_AVISO = {
  informacao: { id: 'informacao', label: 'Informação', cor: 'bg-[#0D3B66]/10 text-[#0D3B66]' },
  urgente: { id: 'urgente', label: 'Urgente', cor: 'bg-[#0D3B66]/15 text-[#0D3B66] border-[#0D3B66]/30' },
  manutencao: { id: 'manutencao', label: 'Manutenção', cor: 'bg-[#4A4A4A]/10 text-[#4A4A4A]' },
  evento: { id: 'evento', label: 'Evento', cor: 'bg-[#1B5E3B]/10 text-[#1B5E3B]' },
};

export const CHAVES_STORAGE = {
  MORADORES: 'encantados_moradores',
  VOLUNTARIOS: 'encantados_voluntarios',
  EVENTOS: 'encantados_eventos',
  POSTS: 'encantados_posts',
  AVISOS: 'encantados_avisos',
  BENEFICIOS: 'encantados_beneficios',
  APADRINHAMENTOS: 'encantados_apadrinhamentos',
  ATIVIDADES: 'encantados_atividades',
  SELOS: 'encantados_selos',
  SEED: 'encantados_seed_aplicado',
  AUTH: 'encantados_admin_session',
  MOEDA: 'encantados_moeda',
  COMERCIO: 'encantados_comercio',
  PERFIL: 'encantados_perfil_morador',
  NIS_FINAL: 'encantados_nis_final',
  MARIA_PENHA_CONTATOS: 'encantados_mp_contatos',
  BANCO_HORAS: 'encantados_banco_horas',
  SAUDE_REMEDIOS: 'encantados_saude_remedios',
  USUARIOS: 'encantados_usuarios',
  USUARIO_SESSAO: 'encantados_usuario_sessao',
  CAMPANHAS: 'encantados_campanhas',
  SEED_USUARIOS: 'encantados_seed_usuarios_aplicado',
};

export const DIAS_SEMANA = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
