import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { eventoSchema } from '../../utils/validators';
import { useEventosStore } from '../../store/useEventosStore';
import { AREAS_LISTA } from '../../utils/constants';
import { labelDataEvento, obterCorArea, formatarData } from '../../utils/formatters';
import PageContainer from '../../components/layout/PageContainer';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import FilterTabs from '../../components/shared/FilterTabs';
import PresencaModal from './PresencaModal';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import EmptyState from '../../components/ui/EmptyState';
import toast from 'react-hot-toast';

const filtros = [
  { id: 'futuros', label: 'Próximos' },
  { id: 'passados', label: 'Realizados' },
  { id: 'todos', label: 'Todos' },
];

const Agenda = () => {
  const navigate = useNavigate();
  const { eventos, adicionar, excluir, concluir, futuros, passados } = useEventosStore();
  const [filtro, setFiltro] = useState('futuros');
  const [presencaEvento, setPresencaEvento] = useState(null);
  const [confirmar, setConfirmar] = useState(null);
  const [mostrarForm, setMostrarForm] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(eventoSchema),
    defaultValues: { titulo: '', data: '', area: '', vagas: 10, descricao: '' },
  });

  const lista = filtro === 'futuros' ? futuros() : filtro === 'passados' ? passados() : eventos;

  const onSubmit = (dados) => {
    adicionar(dados);
    reset();
    setMostrarForm(false);
    toast.success('Evento criado com sucesso! 📅');
  };

  return (
    <PageContainer>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-extrabold">Agenda</h1>
        <Button size="sm" onClick={() => setMostrarForm(!mostrarForm)}>
          {mostrarForm ? 'Cancelar' : '+ Evento'}
        </Button>
      </div>

      {mostrarForm && (
        <Card className="mb-4">
          <h2 className="font-bold mb-3">Criar Novo Evento</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <input {...register('titulo')} placeholder="Título do evento" className="w-full border rounded-xl p-3 text-sm" />
            {errors.titulo && <p className="text-red-600 text-xs">{errors.titulo.message}</p>}
            <input {...register('data')} type="date" className="w-full border rounded-xl p-3 text-sm" />
            {errors.data && <p className="text-red-600 text-xs">{errors.data.message}</p>}
            <select {...register('area')} className="w-full border rounded-xl p-3 text-sm">
              <option value="">Área</option>
              {AREAS_LISTA.map((a) => <option key={a.id} value={a.id}>{a.label}</option>)}
            </select>
            <input {...register('vagas')} type="number" placeholder="Vagas" className="w-full border rounded-xl p-3 text-sm" />
            <textarea {...register('descricao')} placeholder="Descrição (opcional)" rows={2} className="w-full border rounded-xl p-3 text-sm" />
            <Button type="submit" className="w-full">Criar Evento</Button>
          </form>
        </Card>
      )}

      <FilterTabs opcoes={filtros} ativo={filtro} onChange={setFiltro} />

      {lista.length === 0 ? (
        <EmptyState
          icone="📅"
          titulo="Nenhum evento encontrado"
          descricao="Crie o primeiro evento e comece a transformar vidas!"
          acao={<Button onClick={() => setMostrarForm(true)}>Criar Evento</Button>}
        />
      ) : (
        <div className="space-y-3 mt-4">
          {lista.map((e) => {
            const cor = obterCorArea(e.area);
            return (
              <Card key={e.id}>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">{e.titulo}</h3>
                    <p className="text-sm text-gray-500">{formatarData(e.data)}</p>
                  </div>
                  <div className="flex gap-1 flex-wrap justify-end">
                    <Badge variant={badgeVariantArea(e.area)}>{e.area}</Badge>
                    <Badge>{labelDataEvento(e.data)}</Badge>
                    {e.concluido && <Badge variant="success">Concluído</Badge>}
                  </div>
                </div>
                <ProgressBar valor={e.confirmados || 0} maximo={e.vagas} cor={cor.bg} className="mb-2" />
                <p className="text-xs text-gray-400 mb-3">{e.confirmados || 0}/{e.vagas} vagas</p>
                <div className="flex gap-2 flex-wrap">
                  <Button size="sm" onClick={() => navigate(`/agenda/${e.id}`)}>Detalhes</Button>
                  <Button size="sm" variant="secondary" onClick={() => setPresencaEvento(e)}>Presença</Button>
                  {!e.concluido && <Button size="sm" variant="success" onClick={() => { concluir(e.id); toast.success('Evento concluído!'); }}>Concluir</Button>}
                  <Button size="sm" variant="danger" onClick={() => setConfirmar(e)}>Excluir</Button>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {presencaEvento && (
        <PresencaModal evento={presencaEvento} onFechar={() => setPresencaEvento(null)} />
      )}

      <ConfirmDialog
        aberto={!!confirmar}
        titulo="Excluir evento?"
        mensagem={`Excluir "${confirmar?.titulo}"?`}
        onConfirmar={() => { excluir(confirmar.id); toast.success('Evento excluído.'); setConfirmar(null); }}
        onCancelar={() => setConfirmar(null)}
        confirmarTexto="Excluir"
        perigo
      />
    </PageContainer>
  );
};

export default Agenda;
