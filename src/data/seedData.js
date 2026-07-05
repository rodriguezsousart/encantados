import {
  salvarMorador, salvarVoluntario, salvarEvento, salvarPost,
  vincularApadrinhamento, seedAplicado, marcarSeedAplicado,
  desbloquearSelo, registrarAtividade,
} from './storage';
import { IMAGENS } from './siteImages';

const CPFS_VALIDOS = [
  '529.982.247-25', '111.444.777-35', '390.533.447-05', '453.178.287-91',
  '627.938.472-81', '814.735.290-04', '295.746.318-02', '473.829.156-07',
  '638.291.475-03', '752.184.639-08', '891.456.237-19', '364.789.125-46',
  '578.912.346-70', '692.345.178-53', '815.267.394-82', '947.382.615-04',
  '183.647.295-71', '296.518.473-60', '407.629.384-15', '518.740.295-26',
  '629.851.306-37', '730.962.417-48', '841.073.528-59', '952.184.639-60',
];
const nomesMoradores = [
  'Maria da Silva Santos', 'João Pedro Oliveira', 'Ana Clara Souza', 'Francisco José Lima',
  'Raimunda Alves Costa', 'Pedro Henrique Dias', 'Lucia Ferreira', 'Carlos Eduardo Rocha',
  'Fernanda Beatriz', 'Antônio Marcos', 'Juliana Cristina', 'Roberto Carlos',
  'Patrícia Amorim', 'Eduardo Nunes', 'Camila Rodrigues', 'Lucas Gabriel',
  'Beatriz Helena', 'Marcos Vinícius', 'Aline Pereira', 'Thiago Martins',
  'Vanessa Lopes', 'Ricardo Gomes', 'Simone Barbosa', 'Felipe Araújo',
];

const nomesVoluntarios = [
  'Dra. Helena Cardoso', 'Prof. Ricardo Mendes', 'Coach Bruno Silva',
  'Enf. Carla Nascimento', 'Adv. Paulo Freitas', 'Psic. Marina Costa',
  'Prof. Ana Beatriz', 'Dr. Felipe Santos', 'Educ. Juliana Lima',
  'Fisio. Roberto Alves', 'Pastor José Amorim', 'Art. Fernanda Dias',
];

const areas = ['Saúde', 'Educação', 'Esporte'];
const bairros = ['Conjunto Ceará', 'Mondubim', 'Granja Portugal', 'Parangaba', 'Maracanaú'];

export const aplicarSeed = () => {
  if (seedAplicado()) return;

  const moradorIds = nomesMoradores.map((nome, i) => {
    const m = salvarMorador({
      nome,
      cpf: CPFS_VALIDOS[i % CPFS_VALIDOS.length],
      telefone: `(85) 9${String(8000 + i).padStart(4, '0')}-${String(1000 + i).padStart(4, '0')}`,
      email: i % 3 === 0 ? `${nome.split(' ')[0].toLowerCase()}@email.com` : '',
      endereco: `Rua ${i + 1}, ${100 + i * 5} - ${bairros[i % bairros.length]}, Fortaleza/CE`,
      dataNascimento: `19${70 + (i % 30)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
      principalNecessidade: areas[i % 3],
      observacoes: i % 4 === 0 ? 'Família em situação de vulnerabilidade social.' : '',
      membrosFamilia: i % 3 === 0 ? [
        { nome: `Filho(a) de ${nome.split(' ')[0]}`, parentesco: 'Filho(a)', idade: 8 + (i % 10), necessidade: areas[i % 3] },
      ] : [],
      latitude: -3.73 + (Math.random() * 0.05),
      longitude: -38.52 + (Math.random() * 0.05),
    });
    return m.id;
  });

  const voluntarioIds = nomesVoluntarios.map((nome, i) => {
    const v = salvarVoluntario({
      nome,
      cpf: `${String(400 + i).padStart(3, '0')}.${String(500 + i).padStart(3, '0')}.${String(600 + i).padStart(3, '0')}-${String(20 + (i % 80)).padStart(2, '0')}`,
      telefone: `(85) 9${String(9000 + i).padStart(4, '0')}-${String(2000 + i).padStart(4, '0')}`,
      email: `${nome.split(' ').pop().toLowerCase()}@voluntario.com`,
      profissao: ['Médica', 'Professor', 'Educador Físico', 'Enfermeira', 'Advogado', 'Psicóloga', 'Pedagoga', 'Médico', 'Educadora', 'Fisioterapeuta', 'Pastor', 'Artesã'][i],
      area: areas[i % 3],
      disponibilidade: ['Segunda', 'Quarta', 'Sexta'].slice(0, 1 + (i % 3)),
      habilidades: [['Aulas de Reforço'], ['Apoio Psicológico'], ['Futebol'], ['Enfermagem'], ['Direito Social']][i % 5],
      regiao: bairros[i % bairros.length],
      observacoes: 'Voluntário dedicado ao Instituto Encantados.',
    });
    return v.id;
  });

  for (let i = 0; i < 8; i++) {
    vincularApadrinhamento({
      voluntarioId: voluntarioIds[i % voluntarioIds.length],
      moradorId: moradorIds[i],
      observacoes: 'Vínculo de acompanhamento familiar.',
    });
  }

  const hoje = new Date();
  const eventos = [
    { titulo: 'Mutirão de Saúde Comunitária', area: 'Saúde', vagas: 30, offset: 3, imagem: IMAGENS.eventos.saude },
    { titulo: 'Reforço Escolar — Matemática', area: 'Educação', vagas: 20, offset: 7, imagem: IMAGENS.eventos.educacao },
    { titulo: 'Campeonato de Futebol do Bairro', area: 'Esporte', vagas: 40, offset: 14, imagem: IMAGENS.eventos.esporte },
    { titulo: 'Oficina de Artesanato', area: 'Educação', vagas: 15, offset: -5, imagem: IMAGENS.eventos.artesanato },
    { titulo: 'Aferição de Pressão e Glicemia', area: 'Saúde', vagas: 25, offset: -12, imagem: IMAGENS.eventos.saude },
    { titulo: 'Dia do Esporte na Comunidade', area: 'Esporte', vagas: 50, offset: 21, imagem: IMAGENS.eventos.esporte },
  ];

  eventos.forEach((e, i) => {
    const data = new Date(hoje);
    data.setDate(data.getDate() + e.offset);
    const participantes = moradorIds.slice(i * 2, i * 2 + Math.min(5, e.vagas));
    salvarEvento({
      titulo: e.titulo,
      data: data.toISOString().split('T')[0],
      area: e.area,
      vagas: e.vagas,
      imagem: e.imagem,
      confirmados: participantes.length,
      participantes,
      presencas: e.offset < 0 ? Object.fromEntries(participantes.map((p) => [p, true])) : {},
      concluido: e.offset < 0,
      descricao: `Evento do Instituto Encantados na área de ${e.area}.`,
    });
  });

  const posts = [
    { tipo: 'anuncio', autor: 'Instituto Encantados', conteudo: '📢 Atenção comunidade! Nosso mutirão de saúde acontece neste sábado. Traga sua família!' },
    { tipo: 'pedido', autor: 'Maria da Silva', conteudo: '🙏 Preciso de ajuda com cesta básica para minha família de 4 pessoas. Qualquer contribuição é bem-vinda.' },
    { tipo: 'oferta', autor: 'Prof. Ricardo Mendes', conteudo: '💚 Ofereço aulas de reforço em português e matemática às terças e quintas, gratuitamente.' },
    { tipo: 'celebracao', autor: 'Ana Clara Souza', conteudo: '🎉 Meu filho passou de ano graças ao reforço escolar do Instituto! Muito obrigada a todos os voluntários!' },
    { tipo: 'registro', autor: 'Instituto Encantados', conteudo: '📸 Registro do último campeonato de futebol — mais de 40 crianças participaram. Orgulho da nossa comunidade!' },
    { tipo: 'pedido', autor: 'Francisco José', conteudo: '🙏 Busco apoio para conserto do telhado após as chuvas. Moro com idosos.' },
    { tipo: 'oferta', autor: 'Dra. Helena Cardoso', conteudo: '💚 Consultas gratuitas de clínica geral toda quarta-feira no posto comunitário.' },
    { tipo: 'celebracao', autor: 'João Pedro', conteudo: '🎉 Consegui meu primeiro emprego! O curso de informática do Instituto mudou minha vida.' },
  ];

  posts.forEach((p) => salvarPost(p));

  ['primeiro_cadastro', 'dez_familias', 'dez_voluntarios', 'apadrinhamento', 'evento_realizado', 'primeiro_post'].forEach(desbloquearSelo);
  registrarAtividade('sistema', 'Dados de demonstração carregados com sucesso!');

  marcarSeedAplicado();
};
