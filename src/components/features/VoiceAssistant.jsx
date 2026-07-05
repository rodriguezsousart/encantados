import { useNavigate } from 'react-router-dom';
import { Mic, Volume2, X } from 'lucide-react';
import { useVoice } from '../../hooks/useVoice';
import { useBeneficiosStore } from '../../store/useBeneficiosStore';
import { useEventosStore } from '../../store/useEventosStore';
import { useCommunityStore } from '../../store/useCommunityStore';
import { alertasBeneficios, formatarDataFala, lerFinalNis, resolverBeneficios } from '../../utils/beneficiosHelpers';
import { CONTATOS_UTEIS } from '../../data/emergencyContacts';
import Button from '../ui/Button';
import Card from '../ui/Card';

const VoiceAssistant = ({ onFechar }) => {
  const navigate = useNavigate();
  const { falar, ouvir, parar, ouvindo, falando, suportaVoz } = useVoice();
  const beneficios = useBeneficiosStore((s) => s.ativos);
  const futuros = useEventosStore((s) => s.futuros);
  const posts = useCommunityStore((s) => s.posts);

  const processarComando = (texto) => {
    if (!texto) return;

    const nis = lerFinalNis();
    const lista = resolverBeneficios(beneficios(), nis);
    const alertas = alertasBeneficios(beneficios(), nis);
    const eventos = futuros().slice(0, 2);
    const aviso = posts[0];

    if (texto.includes('benefício') || texto.includes('beneficio') || texto.includes('bolsa')) {
      const prox = lista[0];
      if (prox) {
        falar(`Seu próximo benefício é ${prox.nome}, no dia ${formatarDataFala(prox.proximaData)}.`);
      } else {
        falar('Não encontrei benefícios cadastrados.');
      }
      navigate('/beneficios');
      return;
    }

    if (texto.includes('amanhã') || texto.includes('amanha') || texto.includes('alerta')) {
      if (alertas.length) {
        falar(alertas.map((b) => `Atenção! ${b.nome} cai ${formatarDataFala(b.proximaData)}.`).join(' '));
      } else {
        falar('Nenhum benefício previsto para amanhã.');
      }
      return;
    }

    if (texto.includes('evento') || texto.includes('agenda')) {
      if (eventos.length) {
        falar(`Próximo evento: ${eventos[0].titulo}, em ${formatarDataFala(eventos[0].data)}.`);
      } else {
        falar('Não há eventos agendados no momento.');
      }
      navigate('/eventos');
      return;
    }

    if (texto.includes('saúde') || texto.includes('saude') || texto.includes('posto') || texto.includes('cras')) {
      const cras = CONTATOS_UTEIS.find((c) => c.id === 'cras');
      falar(`O CRAS atende de segunda a sexta. Ligue para o número cadastrado na página de contatos.`);
      navigate('/contatos');
      return;
    }

    if (texto.includes('aviso') || texto.includes('notícia') || texto.includes('noticia')) {
      if (aviso) {
        falar(`Último aviso de ${aviso.autor}: ${aviso.conteudo.replace(/[^\w\sáéíóúãõâêôç,.!?-]/gi, '')}`);
      } else {
        falar('Não há avisos no momento.');
      }
      navigate('/avisos');
      return;
    }

    falar('Posso ajudar com benefícios, eventos, avisos ou contatos. Tente perguntar: que dia é o Bolsa Família?');
  };

  const lerAvisos = () => {
    const avisos = posts.slice(0, 3);
    if (!avisos.length) {
      falar('Não há avisos para ler.');
      return;
    }
    const texto = avisos.map((a, i) => `Aviso ${i + 1}. ${a.autor} diz: ${a.conteudo}`).join('. ');
    falar(texto);
  };

  if (!suportaVoz) {
    return (
      <Card className="mb-4 bg-[#1B4965]/5 border-[#1B4965]/20">
        <p className="text-sm text-[#4A4A4A]">Voz disponível no Chrome ou Edge no celular.</p>
      </Card>
    );
  }

  return (
    <Card className="mb-4 border-[#1B5E3B]/25 bg-[#1B5E3B]/5">
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="font-bold text-[#1A1A1A] text-lg">Falar com Encantados</p>
          <p className="text-sm text-[#4A4A4A]">Toque no microfone e pergunte</p>
        </div>
        {onFechar && (
          <button type="button" onClick={onFechar} className="touch-target p-1" aria-label="Fechar">
            <X className="w-5 h-5 text-[#6B7280]" />
          </button>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          className="flex-1 min-h-[56px]"
          onClick={() => ouvir((t, err) => (err ? falar(err) : processarComando(t)))}
          disabled={ouvindo || falando}
        >
          <Mic className="w-6 h-6" />
          {ouvindo ? 'Ouvindo...' : 'Perguntar por voz'}
        </Button>
        <Button
          variant="secondary"
          className="flex-1 min-h-[56px]"
          onClick={lerAvisos}
          disabled={falando}
        >
          <Volume2 className="w-6 h-6" />
          {falando ? 'Falando...' : 'Ouvir avisos'}
        </Button>
      </div>
      {(ouvindo || falando) && (
        <button type="button" onClick={parar} className="text-sm text-[#0D3B66] font-semibold mt-3 underline">
          Parar
        </button>
      )}
      <p className="text-xs text-[#4A4A4A] mt-3">
        Exemplos: &quot;Que dia é o Bolsa Família?&quot; · &quot;O que tem de evento?&quot;
      </p>
    </Card>
  );
};

export default VoiceAssistant;
