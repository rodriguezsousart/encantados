import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coins, Shield, Store, Wallet, Heart, GraduationCap, HandHeart, Users, Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import BrandHeader from '../../components/layout/BrandHeader';
import { IMAGENS } from '../../data/siteImages';
import { BAIRRO_NOME, PAGE_WRAP } from '../../utils/theme';
import BeneficioAlertBanner from '../../components/shared/BeneficioAlertBanner';
import { useBeneficiosStore } from '../../store/useBeneficiosStore';
import { useEventosStore } from '../../store/useEventosStore';
import { useCampanhasStore } from '../../store/useCampanhasStore';
import { useUserStore } from '../../store/useUserStore';
import { useUIStore } from '../../store/useUIStore';
import { alertasBeneficios, lerFinalNis } from '../../utils/beneficiosHelpers';
import { imagemEvento } from '../../data/siteImages';

const acoesPrincipais = [
  { rota: '/moeda', icone: Coins, titulo: 'Moeda Encantados', desc: 'Ganhe pontos ajudando o bairro e troque por recompensas.' },
  { rota: '/protecao', icone: Shield, titulo: 'Rede de Proteção', desc: 'Apoio discreto e contatos de emergência para mulheres.' },
  { rota: '/feirinha', icone: Store, titulo: 'Feirinha Digital', desc: 'Compre e apoie os negócios da comunidade.' },
];

const servicosRapidos = [
  { rota: '/beneficios', icone: Wallet, titulo: 'Benefícios' },
  { rota: '/saude', icone: Heart, titulo: 'Saúde' },
  { rota: '/cursos', icone: GraduationCap, titulo: 'Cursos' },
  { rota: '/banco-de-horas', icone: HandHeart, titulo: 'Ajuda' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const carregarBeneficios = useBeneficiosStore((s) => s.carregar);
  const beneficios = useBeneficiosStore((s) => s.beneficios);
  const carregarEventos = useEventosStore((s) => s.carregar);
  const futuros = useEventosStore((s) => s.futuros);
  const { campanhas, carregar: carregarCamp, ativas } = useCampanhasStore();
  const { usuario, isAtivo, isLogado, carregar: carregarUser } = useUserStore();
  const abrirLoginModal = useUIStore((s) => s.abrirLoginModal);

  useEffect(() => {
    carregarBeneficios();
    carregarEventos();
    carregarCamp();
    carregarUser();
  }, [carregarBeneficios, carregarEventos, carregarCamp, carregarUser]);

  const alertas = useMemo(
    () => alertasBeneficios(beneficios.filter((b) => b.ativo !== false), lerFinalNis()),
    [beneficios]
  );

  const eventosComunidade = useMemo(() => {
    const lista = futuros().slice(0, 6);
    const base = lista.length
      ? lista
      : [
          { id: 'e1', titulo: 'Festinha comunitária', data: '2026-07-12', area: 'Esporte' },
          { id: 'e2', titulo: 'Mutirão de limpeza', data: '2026-07-18', area: 'Saúde' },
          { id: 'e3', titulo: 'Feira de artesanato', data: '2026-07-25', area: 'Educação' },
        ];
    return base.map((ev, i) => ({
      ...ev,
      imagem: i === 0 ? IMAGENS.eventos.festinha : imagemEvento(ev),
    }));
  }, [futuros]);

  const campanhasDestaque = useMemo(() => {
    const lista = ativas().length ? ativas() : campanhas.filter((c) => c.status === 'ativa');
    if (!isAtivo() || usuario?.tipo !== 'voluntario' || !usuario.habilidades?.length) {
      return lista.slice(0, 3);
    }
    const sugeridas = lista.filter((c) =>
      c.tipo === 'voluntario' &&
      usuario.habilidades.some((h) => c.titulo.toLowerCase().includes(h.toLowerCase().slice(0, 4)) || c.descricao?.toLowerCase().includes(h.toLowerCase()))
    );
    return (sugeridas.length ? sugeridas : lista).slice(0, 3);
  }, [campanhas, ativas, usuario]);

  const participarCampanha = () => {
    if (!isLogado()) {
      abrirLoginModal({ mensagem: 'Faça login para se inscrever em campanhas.', redirect: '/campanhas' });
      return;
    }
    navigate('/campanhas');
  };

  return (
    <div className="pb-28 mb-16">
      <BrandHeader />

      {/* Hero — logo painel; altura menor no PC para não ficar tela vazia */}
      <section className="relative w-full min-h-[55svh] md:min-h-[45vh] flex flex-col bg-[#F4F2ED] overflow-hidden">
        <div className="flex-1 flex items-center justify-center w-full min-h-0 px-4 py-6">
          <img
            src={IMAGENS.logoPainelHero}
            alt="Instituto Encantados — Medalha institucional"
            className="w-full max-w-lg md:max-w-xl h-auto max-h-[min(50svh,480px)] md:max-h-[min(40vh,420px)] object-contain object-center"
          />
        </div>
        <div className="relative z-10 px-6 pb-8 pt-2 text-center shrink-0 -mt-4">
          <p className="text-[#1a3a52] text-xl md:text-2xl font-bold leading-snug max-w-md mx-auto">
            Transformando vidas no {BAIRRO_NOME}
          </p>
          <Button
            className="mt-6 w-full max-w-xs mx-auto"
            size="lg"
            onClick={() => navigate(isAtivo() ? '/meu-painel' : '/cadastro')}
          >
            {isAtivo() ? 'Meu Painel' : 'Fazer Parte'}
          </Button>
        </div>
      </section>

      <div className={`${PAGE_WRAP} py-12 space-y-12`}>
        <BeneficioAlertBanner alertas={alertas} />

        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { valor: '16+', label: 'Voluntários ativos', icone: HandHeart },
            { valor: '5', label: 'Campanhas abertas', icone: Calendar },
            { valor: '120+', label: 'Famílias apoiadas', icone: Users },
            { valor: 'R$ 1,2k', label: 'Arrecadado em julho', icone: Heart },
          ].map(({ valor, label, icone: Icone }) => (
            <Card key={label} className="p-5 text-center">
              <Icone className="w-7 h-7 text-[#c8a951] mx-auto mb-2" />
              <p className="text-2xl font-bold text-[#1a3a52]">{valor}</p>
              <p className="text-sm text-gray-600 mt-1">{label}</p>
            </Card>
          ))}
        </section>

        {campanhasDestaque.length > 0 && (
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-[#0D3B66] mb-1">
              {isAtivo() && usuario?.tipo === 'voluntario' ? 'Campanhas para você' : 'Campanhas em destaque'}
            </h2>
            <p className="text-sm text-gray-600 mb-5">Participe das ações do Instituto Encantados</p>
            <div className="space-y-4">
              {campanhasDestaque.map((c) => (
                <Card key={c.id} className="p-5">
                  <p className="font-bold text-base text-[#1a3a52]">{c.titulo}</p>
                  <p className="text-sm text-gray-600 mt-1">{c.local} · {c.horario}</p>
                  {c.vagas && (
                    <p className="text-sm text-[#1B5E3B] mt-2">{c.inscritos?.length || 0}/{c.vagas} inscritos</p>
                  )}
                  <Button size="sm" className="mt-3" onClick={participarCampanha}>
                    {isAtivo() ? 'Ver campanhas' : 'Participar'}
                  </Button>
                </Card>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl md:text-2xl font-bold text-[#0D3B66] mb-5">Nossos Serviços</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {acoesPrincipais.map(({ rota, icone: Icone, titulo, desc }) => (
              <Card key={rota} hover onClick={() => navigate(rota)} className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-xl bg-[#1B5E3B]/10 flex items-center justify-center shrink-0">
                    <Icone className="w-7 h-7 text-[#1B5E3B]" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="font-semibold text-base text-[#1A1A1A]">{titulo}</p>
                    <p className="text-sm text-gray-600 mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-xl py-10 px-4 md:px-6 border border-[#E5E0D8] shadow-sm">
          <h2 className="text-xl md:text-2xl font-bold text-[#0D3B66] mb-1">Acontece na Comunidade</h2>
          <p className="text-sm text-gray-600 mb-5">Eventos, mutirões e celebrações do bairro</p>
          <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide">
            {eventosComunidade.map((ev) => (
              <Card
                key={ev.id}
                hover
                onClick={() => navigate('/eventos')}
                className="min-w-[260px] max-w-[260px] p-0 overflow-hidden shrink-0"
              >
                <img src={ev.imagem} alt={ev.titulo} className="w-full h-36 object-cover" />
                <div className="p-5">
                  <p className="font-semibold text-base text-[#1A1A1A] texto-quebra leading-tight">{ev.titulo}</p>
                  <p className="text-sm text-[#1B5E3B] font-medium mt-2">
                    {format(parseISO(ev.data), "d 'de' MMMM", { locale: ptBR })}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl md:text-2xl font-bold text-[#0D3B66] mb-5">Serviços Rápidos</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {servicosRapidos.map(({ rota, icone: Icone, titulo }) => (
              <Card
                key={rota}
                hover
                onClick={() => navigate(rota)}
                className="min-h-[140px] flex flex-col items-center justify-center text-center p-6"
              >
                <div className="w-16 h-16 rounded-xl bg-[#1B5E3B]/10 flex items-center justify-center mb-4">
                  <Icone className="w-7 h-7 text-[#1B5E3B]" strokeWidth={2.5} />
                </div>
                <p className="font-semibold text-base text-[#1A1A1A]">{titulo}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="py-4">
          <Card className="p-6 bg-gradient-to-br from-[#1a3a52]/5 to-[#0D3B66]/8 border-[#0D3B66]/15">
            <h2 className="text-xl font-bold text-[#0D3B66] mb-3">Nossa Missão</h2>
            <p className="text-gray-700 leading-relaxed text-base">
              Apoiar famílias em situação de vulnerabilidade com saúde, educação, alimentação e dignidade.
              Juntos transformamos vidas em Fortaleza.
            </p>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
