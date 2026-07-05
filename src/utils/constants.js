// Re-exporta tema e mantém compatibilidade com módulos legados
export { CORES, WHATSAPP_INSTITUTO, WHATSAPP_URL, TELEFONE_EXIBICAO, INSTAGRAM_URL, INSTAGRAM_USER, CNPJ_INSTITUTO, ENDERECO_INSTITUTO, PAGE_WRAP, BAIRRO_NOME, AREAS, AREAS_LISTA, TIPOS_AVISO, CHAVES_STORAGE, DIAS_SEMANA } from './theme';

export const TIPOS_POST = {
  ANUNCIO: { id: 'anuncio', label: 'Anúncio', icone: 'Megaphone', cor: 'bg-[#1B4965]/10 text-[#1B4965]' },
  PEDIDO: { id: 'pedido', label: 'Pedido de Ajuda', icone: 'HelpCircle', cor: 'bg-[#CA6702]/10 text-[#CA6702]' },
  OFERTA: { id: 'oferta', label: 'Oferta de Ajuda', icone: 'HandHeart', cor: 'bg-[#2D6A4F]/10 text-[#2D6A4F]' },
  CELEBRACAO: { id: 'celebracao', label: 'Celebração', icone: 'PartyPopper', cor: 'bg-[#E09F3E]/15 text-[#CA6702]' },
  REGISTRO: { id: 'registro', label: 'Registro', icone: 'Camera', cor: 'bg-[#1B4965]/10 text-[#1B4965]' },
};

export const HABILIDADES_VOLUNTARIO = [
  'Aulas de Reforço', 'Corte de Cabelo', 'Apoio Psicológico', 'Enfermagem',
  'Futebol', 'Artesanato', 'Informática', 'Culinária', 'Direito Social', 'Pedagogia',
];

export const FRASES_IMPACTO = [
  'Comunidade forte, futuro melhor.',
  'Juntos construímos um bairro mais digno.',
  'Informação certa na hora certa faz diferença.',
];

export const FRASES_FOOTER = [
  'Instituto Encantados — Fortaleza/CE',
];

export const BADGES = {};

export const GRADIENTE_INSTITUCIONAL = 'from-[#2D6A4F] to-[#1B4332]';
