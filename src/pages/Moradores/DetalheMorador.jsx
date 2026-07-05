import { useParams, useNavigate } from 'react-router-dom';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { useEventosStore } from '../../store/useEventosStore';
import PageContainer from '../../components/layout/PageContainer';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { formatarCPF, formatarTelefone, formatarData } from '../../utils/formatters';

const DetalheMorador = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const morador = useMoradoresStore((s) => s.obter(id));
  const voluntarios = useVoluntariosStore((s) => s.voluntarios);
  const eventos = useEventosStore((s) => s.eventos);

  if (!morador) {
    return (
      <PageContainer>
        <p className="text-center text-gray-500">Morador não encontrado.</p>
        <Button onClick={() => navigate('/moradores')} className="mt-4 mx-auto block">Voltar</Button>
      </PageContainer>
    );
  }

  const apadrinhador = voluntarios.find((v) => v.id === morador.apadrinhadoPor);
  const eventosParticipados = eventos.filter((e) => e.participantes?.includes(morador.id));

  return (
    <PageContainer>
      <div className="mb-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/moradores')}>← Voltar</Button>
      </div>

      <Card className="mb-4">
        <h1 className="text-xl font-extrabold">{morador.nome}</h1>
        <div className="flex gap-2 mt-2 flex-wrap">
          <Badge variant={badgeVariantArea(morador.principalNecessidade)}>{morador.principalNecessidade}</Badge>
          {apadrinhador && <Badge variant="violet">Apadrinhado por {apadrinhador.nome}</Badge>}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="font-bold mb-3">Informações</h2>
        <div className="space-y-2 text-sm">
          <p><span className="text-gray-400">CPF:</span> {formatarCPF(morador.cpf)}</p>
          <p><span className="text-gray-400">Telefone:</span> {formatarTelefone(morador.telefone)}</p>
          {morador.email && <p><span className="text-gray-400">Email:</span> {morador.email}</p>}
          <p><span className="text-gray-400">Endereço:</span> {morador.endereco}</p>
          {morador.dataNascimento && <p><span className="text-gray-400">Nascimento:</span> {formatarData(morador.dataNascimento)}</p>}
          {morador.observacoes && <p><span className="text-gray-400">Obs:</span> {morador.observacoes}</p>}
        </div>
      </Card>

      {morador.membrosFamilia?.length > 0 && (
        <Card className="mb-4">
          <h2 className="font-bold mb-3">👨‍👩‍👧‍👦 Família ({morador.membrosFamilia.length})</h2>
          {morador.membrosFamilia.map((m, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3 mb-2 text-sm">
              <p className="font-semibold">{m.nome}</p>
              <p className="text-gray-500">{m.parentesco} · {m.idade} anos</p>
            </div>
          ))}
        </Card>
      )}

      {apadrinhador && (
        <Card className="mb-4 border-violet-200 bg-violet-50">
          <h2 className="font-bold mb-2 text-violet-800">🤝 Voluntário Apadrinhador</h2>
          <p className="font-semibold">{apadrinhador.nome}</p>
          <p className="text-sm text-gray-600">{apadrinhador.profissao}</p>
          <Button size="sm" variant="violet" className="mt-2" onClick={() => navigate(`/voluntarios/${apadrinhador.id}`)}>
            Ver perfil
          </Button>
        </Card>
      )}

      <Card className="mb-4">
        <h2 className="font-bold mb-3">📅 Eventos ({eventosParticipados.length})</h2>
        {eventosParticipados.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhum evento participado ainda.</p>
        ) : (
          eventosParticipados.map((e) => (
            <div key={e.id} className="text-sm py-1 border-b last:border-0">{e.titulo} — {formatarData(e.data)}</div>
          ))
        )}
      </Card>

      <div className="flex gap-3">
        <Button variant="secondary" className="flex-1" onClick={() => navigate(`/moradores/${id}/editar`)}>Editar</Button>
        <Button variant="violet" className="flex-1" onClick={() => navigate('/apadrinhamento', { state: { moradorId: id } })}>Vincular Voluntário</Button>
      </div>
    </PageContainer>
  );
};

export default DetalheMorador;
