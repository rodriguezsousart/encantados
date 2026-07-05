import { z } from 'zod';

export const validarCPF = (cpf) => {
  const limpo = cpf.replace(/\D/g, '');
  if (limpo.length !== 11 || /^(\d)\1+$/.test(limpo)) return false;
  let soma = 0;
  for (let i = 0; i < 9; i++) soma += parseInt(limpo[i]) * (10 - i);
  let resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  if (resto !== parseInt(limpo[9])) return false;
  soma = 0;
  for (let i = 0; i < 10; i++) soma += parseInt(limpo[i]) * (11 - i);
  resto = (soma * 10) % 11;
  if (resto === 10) resto = 0;
  return resto === parseInt(limpo[10]);
};

const cpfSchema = z.string().min(1, 'CPF é obrigatório').refine(validarCPF, 'CPF inválido');
const telefoneSchema = z.string().min(14, 'Telefone inválido').max(15, 'Telefone inválido');

export const membroFamiliaSchema = z.object({
  nome: z.string().min(2, 'Nome do membro é obrigatório'),
  parentesco: z.string().min(2, 'Parentesco é obrigatório'),
  idade: z.coerce.number().min(0).max(120),
  necessidade: z.string().optional(),
});

export const moradorSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  cpf: cpfSchema,
  telefone: telefoneSchema,
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  endereco: z.string().min(5, 'Endereço é obrigatório'),
  dataNascimento: z.string().optional(),
  principalNecessidade: z.string().min(1, 'Selecione uma necessidade'),
  observacoes: z.string().optional(),
  membrosFamilia: z.array(membroFamiliaSchema).optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const voluntarioSchema = z.object({
  nome: z.string().min(3, 'Nome deve ter pelo menos 3 caracteres'),
  cpf: cpfSchema,
  telefone: telefoneSchema,
  email: z.string().email('Email inválido').optional().or(z.literal('')),
  profissao: z.string().min(2, 'Profissão é obrigatória'),
  area: z.string().min(1, 'Selecione uma área'),
  disponibilidade: z.array(z.string()).optional(),
  habilidades: z.array(z.string()).optional(),
  regiao: z.string().optional(),
  observacoes: z.string().optional(),
  foto: z.string().optional(),
});

export const eventoSchema = z.object({
  titulo: z.string().min(3, 'Título deve ter pelo menos 3 caracteres'),
  data: z.string().min(1, 'Data é obrigatória'),
  area: z.string().min(1, 'Selecione uma área'),
  vagas: z.coerce.number().min(1, 'Vagas deve ser maior que 0'),
  descricao: z.string().optional(),
});

export const postSchema = z.object({
  tipo: z.string().min(1, 'Selecione o tipo'),
  conteudo: z.string().min(10, 'Conteúdo deve ter pelo menos 10 caracteres'),
  autor: z.string().min(2, 'Autor é obrigatório'),
});

export const apadrinhamentoSchema = z.object({
  voluntarioId: z.string().min(1, 'Selecione um voluntário'),
  moradorId: z.string().min(1, 'Selecione uma família'),
  observacoes: z.string().optional(),
});
