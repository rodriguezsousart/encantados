import { differenceInDays, parseISO, isTomorrow, format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const CHAVE_NIS = 'encantados_nis_final';

export const salvarFinalNis = (digito) => {
  if (digito === '' || digito === null) {
    localStorage.removeItem(CHAVE_NIS);
    return;
  }
  localStorage.setItem(CHAVE_NIS, String(digito).slice(-1));
};

export const lerFinalNis = () => localStorage.getItem(CHAVE_NIS);

export const dataBolsaPorNis = (beneficio, finalNis) => {
  if (!beneficio.calendarioNis?.length || finalNis === null || finalNis === '') {
    return beneficio.proximaData;
  }
  const digito = Number(finalNis);
  const grupo = beneficio.calendarioNis.find((g) => g.finais.includes(digito));
  return grupo?.proximaData || beneficio.proximaData;
};

export const beneficioComDataResolvida = (beneficio, finalNis) => ({
  ...beneficio,
  proximaData: beneficio.id === 'bolsa_familia' ? dataBolsaPorNis(beneficio, finalNis) : beneficio.proximaData,
});

export const resolverBeneficios = (beneficios, finalNis) =>
  beneficios.map((b) => beneficioComDataResolvida(b, finalNis));

export const alertasBeneficios = (beneficios, finalNis) => {
  const resolvidos = resolverBeneficios(beneficios, finalNis);
  return resolvidos.filter((b) => {
    try {
      const data = parseISO(b.proximaData);
      const dias = differenceInDays(data, new Date());
      return dias >= 0 && dias <= 1;
    } catch {
      return false;
    }
  });
};

export const mensagemAlerta = (beneficio) => {
  const data = parseISO(beneficio.proximaData);
  if (isTomorrow(data)) {
    return `Amanhã é dia do seu ${beneficio.nome}! 💰`;
  }
  return `Hoje é dia do seu ${beneficio.nome}! 💰`;
};

export const formatarDataFala = (iso) => {
  try {
    return format(parseISO(iso), "dd 'de' MMMM", { locale: ptBR });
  } catch {
    return iso;
  }
};
