import { useParams, useNavigate } from 'react-router-dom';
import { useEventosStore } from '../../store/useEventosStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import PageContainer from '../../components/layout/PageContainer';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { formatarData } from '../../utils/formatters';

const EventoDetalhe = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const evento = useEventosStore((s) => s.obter(id));
  const moradores = useMoradoresStore((s) => s.moradores);

  if (!evento) {
    return (
      <PageContainer>
        <p className="text-center text-gray-500">Evento não encontrado.</p>
        <Button onClick={() => navigate('/agenda')} className="mt-4 mx-auto block">Voltar</Button>
      </PageContainer>
    );
  }

  const inscritos = (evento.participantes || []).map((pid) => moradores.find((m) => m.id === pid)).filter(Boolean);
  const presencas = evento.presencas || {};

  return (
    <PageContainer>
      <Button variant="ghost" size="sm" onClick={() => navigate('/agenda')} className="mb-4">← Voltar</Button>

      <Card className="mb-4">
        <h1 className="text-xl font-extrabold">{evento.titulo}</h1>
        <div className="flex gap-2 mt-2">
          <Badge variant={badgeVariantArea(evento.area)}>{evento.area}</Badge>
          {evento.concluido && <Badge variant="success">Concluído</Badge>}
        </div>
        <p className="text-gray-500 mt-3">{formatarData(evento.data)}</p>
        {evento.descricao && <p className="text-sm mt-2">{evento.descricao}</p>}
        <p className="text-sm font-semibold mt-3">{evento.confirmados || 0}/{evento.vagas} vagas preenchidas</p>
      </Card>

      <Card>
        <h2 className="font-bold mb-3">Participantes ({inscritos.length})</h2>
        {inscritos.length === 0 ? (
          <p className="text-gray-400 text-sm">Nenhum participante inscrito.</p>
        ) : (
          inscritos.map((m) => (
            <div key={m.id} className="flex justify-between items-center py-2 border-b last:border-0 text-sm">
              <span>{m.nome}</span>
              <span>{presencas[m.id] ? '✅ Presente' : '⏳ Aguardando'}</span>
            </div>
          ))
        )}
      </Card>
    </PageContainer>
  );
};

export default EventoDetalhe;
