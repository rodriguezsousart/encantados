import { useParams, useNavigate } from 'react-router-dom';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { useApadrinhamentoStore } from '../../store/useApadrinhamentoStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useGamificacaoStore } from '../../store/useGamificacaoStore';
import { BADGES } from '../../utils/constants';
import PageContainer from '../../components/layout/PageContainer';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { formatarCPF, formatarTelefone, iniciais } from '../../utils/formatters';

const DetalheVoluntario = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const voluntario = useVoluntariosStore((s) => s.obter(id));
  const moradores = useMoradoresStore((s) => s.moradores);
  const apadrinhamentos = useApadrinhamentoStore((s) => s.porVoluntario(id));
  const selos = useGamificacaoStore((s) => s.selos);

  if (!voluntario) {
    return (
      <PageContainer>
        <p className="text-center text-gray-500">Voluntário não encontrado.</p>
        <Button onClick={() => navigate('/voluntarios')} className="mt-4 mx-auto block">Voltar</Button>
      </PageContainer>
    );
  }

  const familias = apadrinhamentos.map((a) => moradores.find((m) => m.id === a.moradorId)).filter(Boolean);

  return (
    <PageContainer>
      <Button variant="ghost" size="sm" onClick={() => navigate('/voluntarios')} className="mb-4">← Voltar</Button>

      <Card className="mb-4 text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-red-500 to-amber-500 flex items-center justify-center text-white font-black text-2xl mx-auto mb-3">
          {iniciais(voluntario.nome)}
        </div>
        <h1 className="text-xl font-extrabold">{voluntario.nome}</h1>
        <p className="text-gray-500">{voluntario.profissao}</p>
        <Badge variant={badgeVariantArea(voluntario.area)} className="mt-2">{voluntario.area}</Badge>
      </Card>

      <div className="grid grid-cols-3 gap-3 mb-4">
        <Card className="text-center p-3">
          <p className="text-2xl font-black text-violet-600">{voluntario.familiasApadrinhadas || 0}</p>
          <p className="text-xs text-gray-500">Famílias</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-black text-blue-600">{voluntario.eventosParticipados || 0}</p>
          <p className="text-xs text-gray-500">Eventos</p>
        </Card>
        <Card className="text-center p-3">
          <p className="text-2xl font-black text-emerald-600">{voluntario.horasDedicadas || 0}h</p>
          <p className="text-xs text-gray-500">Dedicadas</p>
        </Card>
      </div>

      <Card className="mb-4">
        <h2 className="font-bold mb-2">Informações</h2>
        <div className="text-sm space-y-1">
          <p>CPF: {formatarCPF(voluntario.cpf)}</p>
          <p>Tel: {formatarTelefone(voluntario.telefone)}</p>
          {voluntario.email && <p>Email: {voluntario.email}</p>}
          {voluntario.regiao && <p>Região: {voluntario.regiao}</p>}
        </div>
      </Card>

      {voluntario.habilidades?.length > 0 && (
        <Card className="mb-4">
          <h2 className="font-bold mb-2">Habilidades</h2>
          <div className="flex flex-wrap gap-2">
            {voluntario.habilidades.map((h) => <Badge key={h} variant="violet">{h}</Badge>)}
          </div>
        </Card>
      )}

      <Card className="mb-4">
        <h2 className="font-bold mb-3">🏆 Selos Conquistados</h2>
        {selos.length === 0 ? (
          <p className="text-gray-400 text-sm">Continue ajudando para desbloquear selos!</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selos.map((s) => {
              const badge = Object.values(BADGES).find((b) => b.id === s);
              return badge ? (
                <span key={s} className={`${badge.cor} text-white px-3 py-1 rounded-full text-xs font-semibold`}>
                  {badge.nome}
                </span>
              ) : null;
            })}
          </div>
        )}
      </Card>

      <Card className="mb-4">
        <h2 className="font-bold mb-3">Famílias Apadrinhadas ({familias.length})</h2>
        {familias.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhuma família vinculada ainda.</p>
        ) : (
          familias.map((f) => (
            <button key={f.id} onClick={() => navigate(`/moradores/${f.id}`)}
              className="block w-full text-left bg-gray-50 rounded-lg p-3 mb-2 hover:bg-gray-100 text-sm">
              <p className="font-semibold">{f.nome}</p>
              <p className="text-gray-500">{f.principalNecessidade}</p>
            </button>
          ))
        )}
      </Card>

      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={() => navigate(`/voluntarios/${id}/editar`)}>Editar</Button>
        <Button variant="violet" className="flex-1" onClick={() => navigate('/apadrinhamento', { state: { voluntarioId: id } })}>Apadrinhar Família</Button>
      </div>
    </PageContainer>
  );
};

export default DetalheVoluntario;
