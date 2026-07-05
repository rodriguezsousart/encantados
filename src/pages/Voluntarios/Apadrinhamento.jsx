import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useApadrinhamentoStore } from '../../store/useApadrinhamentoStore';
import { useGamificacaoStore } from '../../store/useGamificacaoStore';
import PageContainer from '../../components/layout/PageContainer';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import { iniciais } from '../../utils/formatters';
import toast from 'react-hot-toast';

const Apadrinhamento = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const voluntarios = useVoluntariosStore((s) => s.voluntarios);
  const moradores = useMoradoresStore((s) => s.moradores);
  const vincular = useApadrinhamentoStore((s) => s.vincular);
  const verificarConquistas = useGamificacaoStore((s) => s.verificarConquistas);

  const [voluntarioId, setVoluntarioId] = useState(location.state?.voluntarioId || '');
  const [moradorId, setMoradorId] = useState(location.state?.moradorId || '');
  const [observacoes, setObservacoes] = useState('');

  const voluntario = voluntarios.find((v) => v.id === voluntarioId);
  const morador = moradores.find((m) => m.id === moradorId);
  const moradoresDisponiveis = moradores.filter((m) => !m.apadrinhadoPor);

  const handleVincular = () => {
    if (!voluntarioId || !moradorId) {
      toast.error('Selecione voluntário e família.');
      return;
    }
    vincular({ voluntarioId, moradorId, observacoes });
    verificarConquistas({
      totalMoradores: moradores.length,
      totalVoluntarios: voluntarios.length,
      totalApadrinhamentos: moradores.filter((m) => m.apadrinhadoPor).length + 1,
    });
    toast.success('Apadrinhamento realizado! Um novo vínculo de esperança foi criado. 💜');
    navigate('/voluntarios');
  };

  return (
    <PageContainer>
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-4">← Voltar</Button>
      <h1 className="text-2xl font-extrabold mb-2">Sistema de Apadrinhamento</h1>
      <p className="text-gray-500 text-sm mb-6">Conecte um voluntário a uma família para acompanhamento contínuo.</p>

      <Card className="mb-4">
        <label className="block text-sm font-medium mb-2">Selecionar Voluntário</label>
        <select value={voluntarioId} onChange={(e) => setVoluntarioId(e.target.value)} className="w-full border rounded-xl p-3">
          <option value="">Escolha um voluntário...</option>
          {voluntarios.map((v) => <option key={v.id} value={v.id}>{v.nome} — {v.profissao}</option>)}
        </select>
      </Card>

      <Card className="mb-4">
        <label className="block text-sm font-medium mb-2">Selecionar Família</label>
        <select value={moradorId} onChange={(e) => setMoradorId(e.target.value)} className="w-full border rounded-xl p-3">
          <option value="">Escolha uma família...</option>
          {moradoresDisponiveis.map((m) => <option key={m.id} value={m.id}>{m.nome} — {m.principalNecessidade}</option>)}
        </select>
      </Card>

      {voluntario && morador && (
        <Card className="mb-4 border-violet-200 bg-violet-50">
          <p className="text-sm font-medium text-violet-800 mb-3 text-center">Confirme o vínculo</p>
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-bold mx-auto">
                {iniciais(voluntario.nome)}
              </div>
              <p className="text-sm font-semibold mt-2">{voluntario.nome}</p>
              <Badge variant={badgeVariantArea(voluntario.area)}>{voluntario.area}</Badge>
            </div>
            <span className="text-2xl">🤝</span>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-red-700 text-white flex items-center justify-center font-bold mx-auto">
                {iniciais(morador.nome)}
              </div>
              <p className="text-sm font-semibold mt-2">{morador.nome}</p>
              <Badge variant={badgeVariantArea(morador.principalNecessidade)}>{morador.principalNecessidade}</Badge>
            </div>
          </div>
        </Card>
      )}

      <textarea
        value={observacoes}
        onChange={(e) => setObservacoes(e.target.value)}
        placeholder="Observações sobre o apadrinhamento..."
        rows={3}
        className="w-full border rounded-xl p-3 mb-4 text-sm"
      />

      <Button variant="violet" className="w-full" onClick={handleVincular} disabled={!voluntarioId || !moradorId}>
        Confirmar Apadrinhamento
      </Button>
    </PageContainer>
  );
};

export default Apadrinhamento;
