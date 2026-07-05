import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { useDebounce } from '../../hooks/useDebounce';
import PageContainer from '../../components/layout/PageContainer';
import SearchInput from '../../components/shared/SearchInput';
import FilterTabs from '../../components/shared/FilterTabs';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { iniciais } from '../../utils/formatters';
import toast from 'react-hot-toast';

const filtros = [
  { id: '', label: 'Todos' },
  { id: 'Saúde', label: 'Saúde' },
  { id: 'Educação', label: 'Educação' },
  { id: 'Esporte', label: 'Esporte' },
];

const ListaVoluntarios = () => {
  const navigate = useNavigate();
  const { voluntarios, buscar, excluir } = useVoluntariosStore();
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('');
  const [confirmar, setConfirmar] = useState(null);
  const debounced = useDebounce(busca);

  const lista = buscar(debounced, { area: filtro, ordenacao: 'apadrinhamentos' });

  return (
    <PageContainer>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-extrabold tracking-tight">Voluntários</h1>
        <div className="flex gap-2">
          <Button variant="violet" size="sm" onClick={() => navigate('/apadrinhamento')}>Apadrinhar</Button>
          <Button size="sm" onClick={() => navigate('/voluntarios/novo')}>+ Novo</Button>
        </div>
      </div>

      <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por nome ou profissão..." className="mb-3" />
      <FilterTabs opcoes={filtros} ativo={filtro} onChange={setFiltro} />

      {lista.length === 0 ? (
        <EmptyState
          icone="🤝"
          titulo="Nenhum voluntário cadastrado"
          descricao="Recrute pessoas dispostas a transformar vidas!"
          acao={<Button onClick={() => navigate('/voluntarios/novo')}>Cadastrar Voluntário</Button>}
        />
      ) : (
        <div className="space-y-3 mt-4">
          {lista.map((v) => (
            <Card key={v.id} hover>
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-amber-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
                  {iniciais(v.nome)}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold">{v.nome}</h3>
                  <p className="text-sm text-gray-500">{v.profissao}</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    <Badge variant={badgeVariantArea(v.area)}>{v.area}</Badge>
                    <Badge variant="violet">{v.familiasApadrinhadas || 0} famílias</Badge>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <button onClick={() => navigate(`/voluntarios/${v.id}`)} className="p-1.5 text-gray-400 hover:text-blue-600"><Eye className="w-4 h-4" /></button>
                  <button onClick={() => navigate(`/voluntarios/${v.id}/editar`)} className="p-1.5 text-gray-400 hover:text-amber-600"><Pencil className="w-4 h-4" /></button>
                  <button onClick={() => setConfirmar(v)} className="p-1.5 text-gray-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <ConfirmDialog
        aberto={!!confirmar}
        titulo="Excluir voluntário?"
        mensagem={`Tem certeza que deseja excluir ${confirmar?.nome}?`}
        onConfirmar={() => { excluir(confirmar.id); toast.success('Voluntário removido.'); setConfirmar(null); }}
        onCancelar={() => setConfirmar(null)}
        confirmarTexto="Excluir"
        perigo
      />
    </PageContainer>
  );
};

export default ListaVoluntarios;
