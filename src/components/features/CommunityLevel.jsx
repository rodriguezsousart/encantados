import { useMemo } from 'react';
import { Trophy, TrendingUp } from 'lucide-react';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useEventosStore } from '../../store/useEventosStore';
import { useCommunityStore } from '../../store/useCommunityStore';
import { useMoedaStore } from '../../store/useMoedaStore';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const NIVEIS = [
  { nivel: 1, nome: 'Semente', meta: 50 },
  { nivel: 2, nome: 'Broto', meta: 150 },
  { nivel: 3, nome: 'Árvore', meta: 300 },
  { nivel: 4, nome: 'Floresta', meta: 500 },
  { nivel: 5, nome: 'Encantados', meta: 800 },
];

const CommunityLevel = () => {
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
        .map(([id, pts]) => ({ id: id.slice(-4), pontos: pts }))
        .sort((a, b) => b.pontos - a.pontos)
        .slice(0, 5),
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

  return (
    <Card className="mb-4 border-[#2D6A4F]/25 bg-gradient-to-br from-[#2D6A4F]/8 to-[#1B4332]/5">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-12 h-12 rounded-2xl bg-[#2D6A4F] flex items-center justify-center shrink-0">
          <Trophy className="w-7 h-7 texto-sobre-verde" />
        </div>
        <div>
          <p className="text-xs font-bold text-[#2D6A4F] uppercase tracking-wide">Nível do Bairro</p>
          <p className="font-bold text-xl text-[#1A1A1A]">
            Nível {nivelAtual.nivel} — {nivelAtual.nome}
          </p>
        </div>
      </div>
      <ProgressBar valor={pontos} maximo={proximo.meta} cor="bg-[#2D6A4F]" className="mb-2" />
      <p className="text-sm text-[#6B7280] flex items-center gap-1">
        <TrendingUp className="w-4 h-4 text-[#2D6A4F]" />
        {moradores.length} famílias · {eventos.filter((e) => e.concluido).length} eventos realizados
      </p>
      {ranking.length > 0 && (
        <p className="text-xs text-[#6B7280] mt-2">
          Esta semana: {ranking.length} moradores acumulando Encantados
        </p>
      )}
    </Card>
  );
};

export default CommunityLevel;
