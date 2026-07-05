import { format, formatDistanceToNow, isToday, isTomorrow, parseISO, isValid } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const formatarCPF = (cpf) => {
  const limpo = (cpf || '').replace(/\D/g, '');
  return limpo.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
};

export const mascararCPF = (cpf) => {
  const limpo = (cpf || '').replace(/\D/g, '');
  if (limpo.length < 11) return cpf;
  return `***.${limpo.slice(3, 6)}.${limpo.slice(6, 9)}-**`;
};

export const formatarTelefone = (tel) => {
  const limpo = (tel || '').replace(/\D/g, '');
  if (limpo.length === 11) return limpo.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  if (limpo.length === 10) return limpo.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  return tel;
};

export const formatarData = (data) => {
  if (!data) return '';
  const d = typeof data === 'string' ? parseISO(data) : data;
  if (!isValid(d)) return data;
  return format(d, 'dd/MM/yyyy', { locale: ptBR });
};

export const formatarDataHora = (data) => {
  if (!data) return '';
  const d = typeof data === 'string' ? parseISO(data) : data;
  if (!isValid(d)) return data;
  return format(d, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
};

export const tempoRelativo = (data) => {
  if (!data) return '';
  const d = typeof data === 'string' ? parseISO(data) : data;
  if (!isValid(d)) return '';
  return formatDistanceToNow(d, { addSuffix: true, locale: ptBR });
};

export const labelDataEvento = (dataStr) => {
  if (!dataStr) return '';
  const d = parseISO(dataStr);
  if (!isValid(d)) return dataStr;
  if (isToday(d)) return 'Hoje';
  if (isTomorrow(d)) return 'Amanhã';
  return format(d, "dd 'de' MMM", { locale: ptBR });
};

export const iniciais = (nome) => {
  if (!nome) return '?';
  return nome.split(' ').filter(Boolean).slice(0, 2).map((n) => n[0]).join('').toUpperCase();
};

export const obterCorArea = (area) => {
  const mapa = {
    'Saúde': { bg: 'bg-red-600', text: 'text-red-600', light: 'bg-red-50 border-red-200', badge: 'bg-red-100 text-red-800' },
    'Educação': { bg: 'bg-amber-500', text: 'text-amber-500', light: 'bg-amber-50 border-amber-200', badge: 'bg-amber-100 text-amber-800' },
    'Esporte': { bg: 'bg-blue-600', text: 'text-blue-600', light: 'bg-blue-50 border-blue-200', badge: 'bg-blue-100 text-blue-800' },
  };
  return mapa[area] || { bg: 'bg-gray-600', text: 'text-gray-600', light: 'bg-gray-50', badge: 'bg-gray-100 text-gray-800' };
};
