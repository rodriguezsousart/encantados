import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Pencil, Trash2 } from 'lucide-react';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { useDebounce } from '../../hooks/useDebounce';
import { useUIStore } from '../../store/useUIStore';
import PageContainer from '../../components/layout/PageContainer';
import SearchInput from '../../components/shared/SearchInput';
import FilterTabs from '../../components/shared/FilterTabs';
import Card from '../../components/ui/Card';
import Badge, { badgeVariantArea } from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { mascararCPF, formatarData } from '../../utils/formatters';
import toast from 'react-hot-toast';

const filtros = [
  { id: '', label: 'Todos' },
  { id: 'Saúde', label: 'Saúde' },
  { id: 'Educação', label: 'Educação' },
  { id: 'Esporte', label: 'Esporte' },
];

const ListaMoradores = () => {
  const navigate = useNavigate();
  const { moradores, buscar, excluir } = useMoradoresStore();
  const voluntarios = useVoluntariosStore((s) => s.voluntarios);
  const buscaGlobal = useUIStore((s) => s.buscaGlobal);
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('');
  const [ordenacao, setOrdenacao] = useState('recente');
  const [confirmar, setConfirmar] = useState(null);
  const debounced = useDebounce(busca || buscaGlobal);

  const lista = buscar(debounced, { necessidade: filtro, ordenacao });

  const handleExcluir = () => {
    if (confirmar) {
      excluir(confirmar.id);
      toast.success('Morador removido.');
      setConfirmar(null);
    }
  };

  return (
    <PageContainer>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-extrabold tracking-tight">Moradores</h1>
        <Button onClick={() => navigate('/moradores/novo')} size="sm">+ Novo</Button>
      </div>

      <SearchInput value={busca} onChange={setBusca} placeholder="Buscar por nome..." className="mb-3" />
      <FilterTabs opcoes={filtros} ativo={filtro} onChange={setFiltro} />

      <select
        value={ordenacao}
        onChange={(e) => setOrdenacao(e.target.value)}
        className="w-full mt-3 mb-4 p-2 border rounded-xl text-sm"
      >
        <option value="recente">Mais recentes</option>
        <option value="nome">Nome A-Z</option>
      </select>

      {lista.length === 0 ? (
        <EmptyState
          icone="🏘️"
          titulo="Nenhum morador cadastrado"
          descricao="Comece agora! Cada cadastro é uma vida impactada."
          acao={<Button onClick={() => navigate('/moradores/novo')}>Cadastrar Morador</Button>}
        />
      ) : (
        <div className="space-y-3">
          {lista.map((m) => {
            const apadrinhador = voluntarios.find((v) => v.id === m.apadrinhadoPor);
            return (
              <Card key={m.id} hover>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900">{m.nome}</h3>
                    <p className="text-xs text-gray-400">CPF: {mascararCPF(m.cpf)}</p>
                    <div className="flex gap-2 mt-2 flex-wrap">
                      <Badge variant={badgeVariantArea(m.principalNecessidade)}>{m.principalNecessidade}</Badge>
                      {apadrinhador && <Badge variant="violet">Apadrinhado</Badge>}
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{formatarData(m.dataCadastro)}</p>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => navigate(`/moradores/${m.id}`)} className="p-2 text-gray-400 hover:text-blue-600" aria-label="Ver"><Eye className="w-4 h-4" /></button>
                    <button onClick={() => navigate(`/moradores/${m.id}/editar`)} className="p-2 text-gray-400 hover:text-amber-600" aria-label="Editar"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => setConfirmar(m)} className="p-2 text-gray-400 hover:text-red-600" aria-label="Excluir"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        aberto={!!confirmar}
        titulo="Excluir morador?"
        mensagem={`Tem certeza que deseja excluir ${confirmar?.nome}?`}
        onConfirmar={handleExcluir}
        onCancelar={() => setConfirmar(null)}
        confirmarTexto="Excluir"
        perigo
      />
    </PageContainer>
  );
};

export default ListaMoradores;
