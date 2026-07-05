import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Coins, Plus, Minus, History, Gift, TrendingUp } from 'lucide-react';
import { usePerfilStore } from '../../store/usePerfilStore';
import { useMoedaStore } from '../../store/useMoedaStore';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const MoedaPage = () => {
  const navigate = useNavigate();
  const { perfil, carregar: carregarPerfil } = usePerfilStore();
  const { carregar, saldo, acoes, recompensas, extrato, solicitarResgate } = useMoedaStore();

  useEffect(() => {
    carregarPerfil();
    carregar();
  }, [carregarPerfil, carregar]);

  const pontos = perfil ? saldo(perfil.id) : 0;
  const meuExtrato = perfil ? extrato.filter((e) => e.perfilId === perfil.id).slice(0, 8) : [];

  const resgatar = (recId) => {
    if (!perfil) {
      toast.error('Entre no perfil para resgatar.');
      navigate('/perfil');
      return;
    }
    const res = solicitarResgate(perfil.id, recId, perfil.nome);
    if (res.ok) toast.success('Pedido enviado! A administração vai confirmar.');
    else toast.error(res.erro);
  };

  return (
    <div className="pb-36 mb-4">
      <BrandHeader titulo="Moeda Encantados" />
      <div className={`${PAGE_WRAP} py-10 space-y-8`}>
        {/* Saldo */}
        <Card className="bg-gradient-to-br from-[#1B5E3B] to-[#14522F] border-0 text-white p-6 shadow-md">
          <p className="text-white/80 text-sm font-medium">Seu saldo</p>
          <div className="flex items-center gap-3 mt-2">
            <Coins className="w-10 h-10 shrink-0" />
            <span className="text-4xl font-bold">{pontos}</span>
            <span className="text-lg font-medium">Encantados</span>
          </div>
          {!perfil && (
            <Button
              variant="secondary"
              className="mt-4 !w-full !bg-white/15 !text-white !border-white/30 hover:!bg-white/25"
              onClick={() => navigate('/perfil')}
            >
              Entrar para acumular
            </Button>
          )}
        </Card>

        {/* Como Ganhar */}
        <section>
          <h2 className="text-xl font-bold text-[#0D3B66] flex items-center gap-2 mb-4">
            <TrendingUp className="w-6 h-6 text-[#1B5E3B]" /> Como Ganhar
          </h2>
          <div className="space-y-4">
            {acoes.map((a) => (
              <Card key={a.id} className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-base text-[#1A1A1A] leading-snug">{a.label}</p>
                    <p className="text-sm text-gray-600 mt-1">Ação registrada pela equipe</p>
                  </div>
                  <span className="flex items-center gap-1 text-[#1B5E3B] font-bold text-xl shrink-0 whitespace-nowrap">
                    <Plus className="w-5 h-5" />
                    {a.pontos}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Como Gastar — layout empilhado (evita texto quebrado) */}
        <section>
          <h2 className="text-xl font-bold text-[#0D3B66] flex items-center gap-2 mb-4">
            <Gift className="w-6 h-6 text-[#0D3B66]" /> Como Gastar
          </h2>
          <div className="space-y-4">
            {recompensas.map((r) => (
              <Card key={r.id} className="p-5">
                <p className="font-semibold text-base text-[#1A1A1A] leading-snug">{r.label}</p>
                <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-2">
                  <Minus className="w-4 h-4 shrink-0" />
                  <span>{r.custo} Encantados</span>
                </p>
                <Button
                  size="sm"
                  disabled={!perfil || pontos < r.custo}
                  onClick={() => resgatar(r.id)}
                  className="!w-full mt-4"
                >
                  Resgatar
                </Button>
              </Card>
            ))}
          </div>
        </section>

        {meuExtrato.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-[#0D3B66] flex items-center gap-2 mb-4">
              <History className="w-6 h-6" /> Extrato
            </h2>
            <Card className="divide-y divide-[#E5E0D8] p-0 overflow-hidden">
              {meuExtrato.map((e) => (
                <div key={e.id} className="px-5 py-4 flex justify-between gap-4 items-start">
                  <p className="text-sm text-gray-700 flex-1 min-w-0 leading-relaxed">{e.descricao}</p>
                  <span className={`font-bold shrink-0 text-base ${e.pontos > 0 ? 'text-[#1B5E3B]' : 'text-[#0D3B66]'}`}>
                    {e.pontos > 0 ? '+' : ''}{e.pontos}
                  </span>
                </div>
              ))}
            </Card>
          </section>
        )}
      </div>
    </div>
  );
};

export default MoedaPage;
