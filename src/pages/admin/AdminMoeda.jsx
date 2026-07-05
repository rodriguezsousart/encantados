import { useEffect } from 'react';
import { useMoedaStore } from '../../store/useMoedaStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { usePerfilStore } from '../../store/usePerfilStore';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const AdminMoeda = () => {
  const { carregar, acoes, creditar, resgatesPendentes, aprovarResgate, saldos } = useMoedaStore();
  const moradores = useMoradoresStore((s) => s.moradores);
  const perfil = usePerfilStore((s) => s.perfil);

  useEffect(() => { carregar(); usePerfilStore.getState().carregar(); }, [carregar]);

  const pendentes = resgatesPendentes.filter((r) => r.status === 'pendente');

  const creditarMorador = (moradorId, nome, acaoId) => {
    const res = creditar(moradorId, acaoId, nome);
    if (res.ok) toast.success(`+${res.pontos} Encantados para ${nome}`);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Moeda Encantados</h1>
      <p className="text-[#6B7280] mb-6">Credite pontos por ações sociais e aprove resgates.</p>

      {pendentes.length > 0 && (
        <Card className="mb-6 border-[#CA6702]">
          <h2 className="font-bold text-lg mb-3">Resgates pendentes ({pendentes.length})</h2>
          {pendentes.map((r) => (
            <div key={r.id} className="flex justify-between items-center py-2 border-b last:border-0">
              <div>
                <p className="font-semibold">{r.nome}</p>
                <p className="text-sm text-[#6B7280]">{r.label} — {r.custo} pts</p>
              </div>
              <Button size="sm" onClick={() => { aprovarResgate(r.id); toast.success('Resgate aprovado!'); }}>
                Aprovar
              </Button>
            </div>
          ))}
        </Card>
      )}

      <Card className="mb-6">
        <h2 className="font-bold text-lg mb-3">Creditar pontos (moradores cadastrados)</h2>
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {moradores.slice(0, 10).map((m) => (
            <div key={m.id} className="flex flex-wrap gap-2 items-center justify-between border-b pb-2">
              <span className="font-medium texto-quebra">{m.nome}</span>
              <span className="text-sm text-[#2D6A4F] font-bold">{saldos[m.id] || 0} pts</span>
              <div className="flex flex-wrap gap-1 w-full">
                {acoes.slice(0, 3).map((a) => (
                  <Button key={a.id} size="sm" variant="secondary" onClick={() => creditarMorador(m.id, m.nome, a.id)}>
                    +{a.pontos} {a.label.split(' ')[0]}
                  </Button>
                ))}
              </div>
            </div>
          ))}
        </div>
        {perfil && (
          <div className="mt-4 pt-4 border-t">
            <p className="font-semibold mb-2">Morador no app: {perfil.nome}</p>
            <p className="text-sm text-[#2D6A4F] font-bold mb-2">{saldos[perfil.id] || 0} pts</p>
            <div className="flex flex-wrap gap-1">
              {acoes.slice(0, 4).map((a) => (
                <Button key={a.id} size="sm" variant="secondary" onClick={() => creditarMorador(perfil.id, perfil.nome, a.id)}>
                  +{a.pontos}
                </Button>
              ))}
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h2 className="font-bold mb-2">Ações e pontuação</h2>
        <ul className="text-sm text-[#6B7280] space-y-1">
          {acoes.map((a) => (
            <li key={a.id}>• {a.label}: <strong>{a.pontos}</strong> Encantados</li>
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default AdminMoeda;
