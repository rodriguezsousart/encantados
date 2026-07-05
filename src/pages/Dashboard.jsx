import { useEffect, useMemo } from 'react';
import { listarAtividades } from '../data/storage';
import { useMoradoresStore } from '../store/useMoradoresStore';
import { useVoluntariosStore } from '../store/useVoluntariosStore';
import { useEventosStore } from '../store/useEventosStore';
import { useGamificacaoStore } from '../store/useGamificacaoStore';
import { useCommunityStore } from '../store/useCommunityStore';
import { FRASES_IMPACTO } from '../utils/constants';
import { labelDataEvento, obterCorArea } from '../utils/formatters';
import PageContainer from '../components/layout/PageContainer';
import ImpactCard from '../components/dashboard/ImpactCard';
import ImpactChart from '../components/dashboard/ImpactChart';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';
import Card from '../components/ui/Card';
import Badge, { badgeVariantArea } from '../components/ui/Badge';
import ProgressBar from '../components/ui/ProgressBar';

const Dashboard = () => {
  const moradores = useMoradoresStore((s) => s.moradores);
  const voluntarios = useVoluntariosStore((s) => s.voluntarios);
  const eventos = useEventosStore((s) => s.eventos);
  const futuros = useEventosStore((s) => s.futuros);
  const posts = useCommunityStore((s) => s.posts);

  const verificarConquistas = useGamificacaoStore((s) => s.verificarConquistas);

  useEffect(() => {
    verificarConquistas({
      totalMoradores: moradores.length,
      totalVoluntarios: voluntarios.length,
      totalEventosConcluidos: eventos.filter((e) => e.concluido).length,
      totalApadrinhamentos: moradores.filter((m) => m.apadrinhadoPor).length,
      totalPosts: posts.length,
    });
  }, [moradores, voluntarios, eventos, posts, verificarConquistas]);

  const vidasImpactadas = useMemo(() =>
    moradores.reduce((acc, m) => acc + 1 + (m.membrosFamilia?.length || 0), 0),
  [moradores]);

  const dadosGrafico = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return meses.map((mes, i) => ({
      mes,
      atendimentos: Math.max(1, Math.floor(moradores.length * (0.3 + i * 0.12))),
    }));
  }, [moradores]);

  const fraseDia = FRASES_IMPACTO[new Date().getDate() % FRASES_IMPACTO.length];
  const atividades = listarAtividades();
  const proximos = futuros().slice(0, 3);

  return (
    <PageContainer>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
          Bem-vindo de volta! 💚
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          {proximos.length > 0
            ? `Hoje temos ${proximos.length} evento(s) pela frente.`
            : 'Cada ação transforma uma vida na comunidade.'}
        </p>
      </div>

      <Card className="mb-6 bg-gradient-to-r from-red-50 to-amber-50 border-red-100">
        <p className="text-sm font-medium text-red-800 italic">"{fraseDia}"</p>
      </Card>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <ImpactCard icone="🏘️" titulo="Famílias Apoiadas" valor={moradores.length} gradiente="from-red-500 to-red-700" delay={0} />
        <ImpactCard icone="💪" titulo="Voluntários Ativos" valor={voluntarios.length} gradiente="from-blue-500 to-blue-700" delay={0.1} />
        <ImpactCard icone="🎯" titulo="Ações Realizadas" valor={eventos.filter((e) => e.concluido).length} gradiente="from-emerald-500 to-emerald-700" delay={0.2} />
        <ImpactCard icone="⭐" titulo="Vidas Impactadas" valor={vidasImpactadas} gradiente="from-amber-500 to-orange-600" delay={0.3} />
      </div>

      <div className="mb-6">
        <h2 className="font-bold text-gray-800 mb-3">Ações Rápidas</h2>
        <QuickActions />
      </div>

      <div className="mb-6">
        <ImpactChart dados={dadosGrafico} />
      </div>

      <div className="mb-6">
        <h2 className="font-bold text-gray-800 mb-3">Próximos Eventos</h2>
        {proximos.length === 0 ? (
          <Card><p className="text-gray-400 text-sm text-center py-4">Nenhum evento agendado.</p></Card>
        ) : (
          proximos.map((e) => {
            const cor = obterCorArea(e.area);
            return (
              <Card key={e.id} className="mb-2">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-semibold text-sm">{e.titulo}</p>
                  <Badge variant={badgeVariantArea(e.area)}>{labelDataEvento(e.data)}</Badge>
                </div>
                <ProgressBar valor={e.confirmados || 0} maximo={e.vagas} cor={cor.bg} />
                <p className="text-xs text-gray-400 mt-1">{e.confirmados || 0}/{e.vagas} vagas</p>
              </Card>
            );
          })
        )}
      </div>

      <RecentActivity atividades={atividades} />

      <div className="h-2 mt-6 bg-gradient-to-r from-red-600 via-amber-500 via-blue-600 via-emerald-500 to-orange-500 rounded-full" />
    </PageContainer>
  );
};

export default Dashboard;
