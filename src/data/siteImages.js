/**
 * Imagens — Instituto Encantados
 * Duas logomarcas distintas:
 *   logoPainelHero      → medalha circular (APENAS hero da Home)
 *   logoEncantadosBrand → horizontal com texto (header, footer, favicon)
 *   logoEncantadosIcon  → ícone árvore (BottomNav Home)
 */
export const UNSPLASH = {
  comunidade: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae758c?w=800&q=80',
  solidariedade: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=800&q=80',
  educacao: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80',
  doacao: 'https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?w=800&q=80',
  mutirao: 'https://images.unsplash.com/photo-1497375638960-ca368c7231e4?w=800&q=80',
  idosos: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?w=800&q=80',
  criancas: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&q=80',
  saude: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80',
  feirinha: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
  curso: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
  remedio: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
  consulta: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80',
};

export const IMAGENS = {
  /** Medalha circular — EXCLUSIVO hero Home */
  logoPainelHero: '/images/logo-painel-hero.png',
  /** Logo horizontal com nome — header, footer, favicon */
  logoEncantadosBrand: '/images/logo-encantados-brand.png',
  /** Ícone árvore — BottomNav Home */
  logoEncantadosIcon: '/images/logo-encantados-icon.png',

  // Aliases legados (não usar medalha fora do hero)
  logo: '/images/logo-encantados-brand.png',
  painel: '/images/logo-painel-hero.png',
  preview: '/images/app-preview.png',

  comunidade: {
    missao: UNSPLASH.solidariedade,
    solidariedade: UNSPLASH.solidariedade,
    mutirao: UNSPLASH.mutirao,
    idosos: UNSPLASH.idosos,
    criancas: UNSPLASH.criancas,
    galeria1: UNSPLASH.solidariedade,
    galeria2: UNSPLASH.mutirao,
    galeria3: '/images/eventos/festinha.png',
  },

  campanhas: {
    setembroAmarelo: '/images/campanhas/setembro-amarelo.png',
  },

  eventos: {
    festinha: '/images/eventos/festinha.png',
    saude: UNSPLASH.saude,
    educacao: UNSPLASH.educacao,
    esporte: UNSPLASH.criancas,
    mutirao: UNSPLASH.mutirao,
    default: UNSPLASH.comunidade,
  },

  beneficios: {
    bolsa_familia: UNSPLASH.doacao,
    bpc_loas: UNSPLASH.idosos,
    auxilio_gas: UNSPLASH.doacao,
    vale_gas_ce: UNSPLASH.doacao,
    tarifa_social: UNSPLASH.mutirao,
    carteira_idoso: UNSPLASH.idosos,
  },

  paginas: {
    contatos: UNSPLASH.saude,
    avisos: UNSPLASH.comunidade,
    comercio: UNSPLASH.feirinha,
    beneficios: UNSPLASH.doacao,
    eventos: '/images/eventos/festinha.png',
    moeda: UNSPLASH.doacao,
    protecao: UNSPLASH.solidariedade,
    bancoHoras: UNSPLASH.mutirao,
    saude: UNSPLASH.saude,
    cursos: UNSPLASH.curso,
    comunidade: UNSPLASH.comunidade,
  },

  cursos: [
    { id: 'informatica', thumb: UNSPLASH.curso, titulo: 'Informática Básica' },
    { id: 'costura', thumb: UNSPLASH.educacao, titulo: 'Costura e Renda' },
    { id: 'culinaria', thumb: UNSPLASH.doacao, titulo: 'Culinária Saudável' },
    { id: 'direitos', thumb: UNSPLASH.solidariedade, titulo: 'Direitos Sociais' },
  ],
};

const AREA_PARA_IMAGEM = {
  Saúde: IMAGENS.eventos.saude,
  Educação: IMAGENS.eventos.educacao,
  Esporte: IMAGENS.eventos.esporte,
};

export const imagemEvento = (evento) =>
  evento?.imagem || AREA_PARA_IMAGEM[evento?.area] || IMAGENS.eventos.default;

export const imagemBeneficio = (beneficio) =>
  beneficio?.imagem || IMAGENS.beneficios[beneficio?.id] || IMAGENS.paginas.beneficios;
