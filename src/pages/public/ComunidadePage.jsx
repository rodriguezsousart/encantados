import { useMemo } from 'react';
import { Trophy, Target, TrendingUp } from 'lucide-react';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useEventosStore } from '../../store/useEventosStore';
import { useCommunityStore } from '../../store/useCommunityStore';
import { useMoedaStore } from '../../store/useMoedaStore';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import AppImage from '../../components/ui/AppImage';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';

const NIVEIS = [
  { nivel: 1, nome: 'Iniciante', meta: 50 },
  { nivel: 2, nome: 'Unida', meta: 150 },
  { nivel: 3, nome: 'Engajada', meta: 300 },
  { nivel: 4, nome: 'Fortale', meta: 500 },
  { nivel: 5, nome: 'Encantados', meta: 800 },
];

const ComunidadePage = () => {
  const moradores = useMoradoresStore((s) => s.moradores);
  const eventos = useEventosStore((s) => s.eventos);
  const posts = useCommunityStore((s) => s.posts);
  const saldos = useMoedaStore((s) => s.saldos);

  const totalMoeda = useMemo(
    () => Object.values(saldos).reduce((a, b) => a + b, 0),
    [saldos]
  );

  const ranking = useMemo(
    () =>
      Object.entries(saldos)
        .map(([id, pts], i) => ({ id: `Morador #${(i + 1) * 7 + 12}`, pontos: pts }))
        .sort((a, b) => b.pontos - a.pontos)
        .slice(0, 10),
    [saldos]
  );

  const pontos = useMemo(() => {
    const eventosOk = eventos.filter((e) => e.concluido).length;
    return moradores.length * 2 + eventosOk * 15 + posts.length * 3 + Math.floor(totalMoeda / 10);
  }, [moradores, eventos, posts, totalMoeda]);

  const nivelAtual = useMemo(() => {
    let atual = NIVEIS[0];
    for (const n of NIVEIS) {
      if (pontos >= n.meta) atual = n;
    }
    return atual;
  }, [pontos]);

  const proximo = NIVEIS.find((n) => n.meta > pontos) || NIVEIS[NIVEIS.length - 1];
  const desafioProgresso = Math.min(100, Math.round((pontos % proximo.meta) / proximo.meta * 100)) || 35;

  return (
    <div className="pb-28">
      <BrandHeader titulo="Nível da Comunidade" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.comunidade}
          alt="Comunidade unida"
          label="Comunidade"
          className="w-full"
          imgClassName="w-full h-36 object-cover rounded-xl"
          placeholderClassName="w-full h-36 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />

        <Card className="p-6 bg-gradient-to-br from-[#1B5E3B]/8 to-[#0D3B66]/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-xl bg-[#1B5E3B] flex items-center justify-center shrink-0">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1B5E3B] uppercase tracking-wide">Nível atual</p>
              <p className="font-bold text-2xl text-[#1A1A1A]">
                Comunidade Nível {nivelAtual.nivel} — {nivelAtual.nome}
              </p>
            </div>
          </div>
          <ProgressBar valor={pontos} maximo={proximo.meta} cor="bg-[#1B5E3B]" className="mb-2 h-3" />
          <p className="text-sm text-[#4A4A4A]">
            {pontos} de {proximo.meta} pontos para o próximo nível
          </p>
        </Card>

        <Card className="p-5">
          <h2 className="font-bold text-lg flex items-center gap-2 mb-3">
            <Target className="w-6 h-6 text-[#0D3B66]" /> Desafio da Semana
          </h2>
          <p className="text-[#4A4A4A] mb-3">Participar de 1 mutirão ou doar 2kg de alimento</p>
          <ProgressBar valor={desafioProgresso} maximo={100} cor="bg-[#0D3B66]" className="h-2" />
          <p className="text-sm text-[#1B5E3B] font-medium mt-2">{desafioProgresso}% concluído</p>
        </Card>

        <div>
          <h2 className="font-bold text-lg flex items-center gap-2 mb-3">
            <TrendingUp className="w-6 h-6 text-[#1B5E3B]" /> Ranking Anônimo
          </h2>
          <Card className="divide-y divide-[#E5E0D8] p-0 overflow-hidden">
            {(ranking.length ? ranking : [
              { id: 'Morador #42', pontos: 120 },
              { id: 'Morador #18', pontos: 95 },
              { id: 'Morador #07', pontos: 80 },
              { id: 'Morador #33', pontos: 65 },
              { id: 'Morador #51', pontos: 50 },
            ]).map((r, i) => (
              <div key={r.id} className="flex justify-between items-center px-5 py-4">
                <span className="font-medium text-[#1A1A1A]">
                  {i + 1}. {r.id}
                </span>
                <span className="font-bold text-[#1B5E3B]">{r.pontos} pts</span>
              </div>
            ))}
          </Card>
        </div>

        <p className="text-sm text-[#4A4A4A] text-center">
          {moradores.length} famílias cadastradas · {eventos.filter((e) => e.concluido).length} eventos realizados
        </p>
      </div>
    </div>
  );
};

export default ComunidadePage;
