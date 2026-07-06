import { useEffect, useMemo, useState } from 'react';
import {
  Users, UserCheck, Clock, HandHeart, Heart, Home, TrendingUp,
  Search, CheckCircle, XCircle, Ban, Trash2, ChevronDown, ChevronUp,
  Calendar, Target, Megaphone,
} from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import FilterTabs from '../../components/shared/FilterTabs';
import ConfirmDialog from '../../components/shared/ConfirmDialog';
import { useUserStore } from '../../store/useUserStore';
import { useCampanhasStore } from '../../store/useCampanhasStore';
import { formatarData, formatarTelefone } from '../../utils/formatters';
import toast from 'react-hot-toast';

const FILTROS = [
  { id: 'todos', label: 'Todos' },
  { id: 'pendente', label: 'Pendentes' },
  { id: 'ativo', label: 'Ativos' },
  { id: 'voluntario', label: 'Voluntários' },
  { id: 'doador', label: 'Doadores' },
  { id: 'beneficiario', label: 'Beneficiários' },
  { id: 'bloqueado', label: 'Bloqueados' },
];

const STATUS_BADGE = {
  pendente: { label: 'Pendente', cls: 'bg-[#c8a951]/20 text-[#8a6d1a]' },
  ativo: { label: 'Ativo', cls: 'bg-[#1B5E3B]/15 text-[#1B5E3B]' },
  bloqueado: { label: 'Bloqueado', cls: 'bg-red-100 text-red-800' },
  inativo: { label: 'Inativo', cls: 'bg-gray-100 text-gray-600' },
};

const TIPO_LABEL = { voluntario: 'Voluntário', doador: 'Doador', beneficiario: 'Beneficiário' };

const StatCard = ({ icone: Icone, valor, label, cor }) => (
  <Card className="p-4 text-center">
    <div className={`w-10 h-10 rounded-xl ${cor} flex items-center justify-center mx-auto mb-2`}>
      <Icone className="w-5 h-5" />
    </div>
    <p className="text-2xl font-bold text-[#1a3a52]">{valor}</p>
    <p className="text-xs text-gray-600 mt-1">{label}</p>
  </Card>
);

const AdminUsuarios = () => {
  const { usuarios, carregar, aprovar, bloquear, inativar, reativar, excluir, estatisticas } = useUserStore();
  const { carregar: carregarCamp, resumoAdmin, campanhasDoUsuario, campanhas } = useCampanhasStore();

  const [filtro, setFiltro] = useState('pendente');
  const [busca, setBusca] = useState('');
  const [expandido, setExpandido] = useState(null);
  const [confirm, setConfirm] = useState(null);

  useEffect(() => {
    carregar();
    carregarCamp();
  }, [carregar, carregarCamp]);

  const stats = useMemo(() => estatisticas(), [usuarios, estatisticas]);
  const resumo = useMemo(() => resumoAdmin(), [campanhas, resumoAdmin]);

  const lista = useMemo(() => {
    let r = [...usuarios];
    if (filtro === 'pendente' || filtro === 'ativo' || filtro === 'bloqueado') {
      r = r.filter((u) => u.status === filtro);
    } else if (filtro !== 'todos') {
      r = r.filter((u) => u.tipo === filtro);
    }
    if (busca.trim()) {
      const q = busca.toLowerCase();
      r = r.filter(
        (u) =>
          u.nome?.toLowerCase().includes(q) ||
          u.email?.toLowerCase().includes(q) ||
          u.telefone?.includes(q)
      );
    }
    return r.sort((a, b) => {
      if (a.status === 'pendente' && b.status !== 'pendente') return -1;
      if (b.status === 'pendente' && a.status !== 'pendente') return 1;
      return new Date(b.cadastradoEm) - new Date(a.cadastradoEm);
    });
  }, [usuarios, filtro, busca]);

  const pctArrecadacao = resumo.meta ? Math.min(100, Math.round((resumo.arrecadado / resumo.meta) * 100)) : 0;

  const executar = (acao, id, nome) => {
    const mapa = {
      aprovar: () => { aprovar(id); toast.success(`${nome} aprovado(a)!`); },
      bloquear: () => { bloquear(id); toast.success('Conta bloqueada.'); },
      inativar: () => { inativar(id); toast.success('Conta inativada.'); },
      reativar: () => { reativar(id); toast.success('Conta reativada!'); },
      excluir: () => { excluir(id); toast.success('Cadastro removido.'); setExpandido(null); },
    };
    mapa[acao]?.();
    setConfirm(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#1a3a52]">Central de Cadastros</h1>
        <p className="text-gray-600 text-sm mt-1">Aprove pessoas, acompanhe voluntários e veja o crescimento da comunidade.</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatCard icone={Users} valor={stats.total} label="Total cadastrados" cor="bg-[#0D3B66]/10 text-[#0D3B66]" />
        <StatCard icone={Clock} valor={stats.pendentes} label="Aguardando aprovação" cor="bg-[#c8a951]/20 text-[#8a6d1a]" />
        <StatCard icone={UserCheck} valor={stats.ativos} label="Ativos" cor="bg-[#1B5E3B]/10 text-[#1B5E3B]" />
        <StatCard icone={HandHeart} valor={stats.voluntarios} label="Voluntários" cor="bg-[#1a3a52]/10 text-[#1a3a52]" />
        <StatCard icone={Heart} valor={stats.doadores} label="Doadores" cor="bg-[#c8a951]/15 text-[#8a6d1a]" />
        <StatCard icone={Home} valor={stats.beneficiarios} label="Beneficiários" cor="bg-[#1B5E3B]/10 text-[#1B5E3B]" />
      </div>

      {stats.pendentes > 0 && (
        <Card className="p-4 bg-[#c8a951]/10 border-[#c8a951]/40 flex items-center gap-3">
          <Clock className="w-8 h-8 text-[#c8a951] shrink-0" />
          <div>
            <p className="font-bold text-[#1a3a52]">{stats.pendentes} cadastro(s) aguardando sua análise</p>
            <p className="text-sm text-gray-600">Revise e aprove abaixo para liberar o acesso.</p>
          </div>
        </Card>
      )}

      {/* Arrecadação e campanhas */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card className="p-5">
          <h2 className="font-bold text-[#0D3B66] flex items-center gap-2 mb-3">
            <Target className="w-5 h-5" /> Arrecadação
          </h2>
          <p className="text-3xl font-bold text-[#1B5E3B]">
            R$ {resumo.arrecadado.toLocaleString('pt-BR')}
          </p>
          <p className="text-sm text-gray-600 mt-1">de R$ {resumo.meta.toLocaleString('pt-BR')} em metas ativas</p>
          <div className="mt-3 h-3 bg-[#E5E0D8] rounded-full overflow-hidden">
            <div className="h-full bg-[#1B5E3B] rounded-full transition-all" style={{ width: `${pctArrecadacao}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-2">{pctArrecadacao}% da meta alcançada</p>
        </Card>

        <Card className="p-5">
          <h2 className="font-bold text-[#0D3B66] flex items-center gap-2 mb-3">
            <Megaphone className="w-5 h-5" /> Campanhas
          </h2>
          <div className="grid grid-cols-2 gap-3 text-center">
            <div>
              <p className="text-2xl font-bold text-[#1a3a52]">{resumo.ativas}</p>
              <p className="text-xs text-gray-600">Ativas</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1B5E3B]">{resumo.inscricoes}</p>
              <p className="text-xs text-gray-600">Inscrições</p>
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3 flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-[#1B5E3B]" />
            {stats.novos30dias} novos cadastros nos últimos 30 dias
          </p>
        </Card>
      </div>

      {/* Busca e filtros */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="search"
            placeholder="Buscar por nome, email ou telefone..."
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#E5E0D8] text-base focus:outline-none focus:border-[#1B5E3B]"
          />
        </div>
        <FilterTabs opcoes={FILTROS.map((f) => ({ ...f, label: f.id === 'pendente' ? `${f.label} (${stats.pendentes})` : f.label }))} ativo={filtro} onChange={setFiltro} />
      </div>

      {/* Lista de usuários */}
      <div className="space-y-3">
        {lista.length === 0 ? (
          <Card className="p-8 text-center text-gray-600">Nenhum cadastro encontrado.</Card>
        ) : (
          lista.map((u) => {
            const st = STATUS_BADGE[u.status] || STATUS_BADGE.inativo;
            const aberto = expandido === u.id;
            const campanhas = campanhasDoUsuario(u.id);

            return (
              <Card key={u.id} className={`p-0 overflow-hidden ${u.status === 'pendente' ? 'border-[#c8a951]/50 ring-1 ring-[#c8a951]/20' : ''}`}>
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <img src={u.avatar} alt="" className="w-14 h-14 rounded-full object-cover border-2 border-[#E5E0D8] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-base text-[#1A1A1A] truncate">{u.nome}</p>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${st.cls}`}>{st.label}</span>
                        <Badge variant="success">{TIPO_LABEL[u.tipo] || u.tipo}</Badge>
                      </div>
                      <p className="text-sm text-gray-600 truncate">{u.email}</p>
                      <p className="text-sm text-gray-500">{formatarTelefone(u.telefone)}</p>
                      {u.cadastradoEm && (
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Cadastro: {formatarData(u.cadastradoEm)}
                        </p>
                      )}
                    </div>
                    <button type="button" onClick={() => setExpandido(aberto ? null : u.id)} className="p-2 text-gray-500" aria-label="Ver detalhes">
                      {aberto ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Ações rápidas */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {u.status === 'pendente' && (
                      <Button size="sm" onClick={() => executar('aprovar', u.id, u.nome)}>
                        <CheckCircle className="w-4 h-4" /> Aprovar
                      </Button>
                    )}
                    {u.status === 'ativo' && (
                      <>
                        <Button size="sm" variant="secondary" onClick={() => setConfirm({ acao: 'inativar', id: u.id, nome: u.nome })}>
                          <Ban className="w-4 h-4" /> Inativar
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => setConfirm({ acao: 'bloquear', id: u.id, nome: u.nome })}>
                          <XCircle className="w-4 h-4" /> Bloquear
                        </Button>
                      </>
                    )}
                    {(u.status === 'bloqueado' || u.status === 'inativo') && (
                      <Button size="sm" onClick={() => executar('reativar', u.id, u.nome)}>
                        <CheckCircle className="w-4 h-4" /> Reativar
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => setConfirm({ acao: 'excluir', id: u.id, nome: u.nome, perigo: true })}>
                      <Trash2 className="w-4 h-4" /> Excluir
                    </Button>
                  </div>
                </div>

                {/* Detalhes expandidos */}
                {aberto && (
                  <div className="px-4 pb-4 pt-0 border-t border-[#E5E0D8] bg-[#F4F2ED]/50">
                    <div className="pt-4 space-y-3 text-sm">
                      <p className="text-gray-700 leading-relaxed"><strong>Sobre:</strong> {u.sobre || '—'}</p>
                      {u.tipo === 'voluntario' && (
                        <>
                          <p><strong>Habilidades:</strong> {u.habilidades?.join(', ') || '—'}</p>
                          <p><strong>Disponibilidade:</strong> {u.disponibilidade?.join(', ') || '—'} · {u.turno || '—'}</p>
                          {campanhas.length > 0 && (
                            <p><strong>Campanhas inscritas:</strong> {campanhas.join(' · ')}</p>
                          )}
                        </>
                      )}
                      {u.tipo === 'doador' && u.doacaoValor > 0 && (
                        <p><strong>Doação:</strong> R$ {u.doacaoValor.toLocaleString('pt-BR')} ({u.doacaoTipo || 'pontual'})</p>
                      )}
                      {u.tipo === 'beneficiario' && (
                        <>
                          <p><strong>Responsável:</strong> {u.responsavel || u.nome}</p>
                          <p><strong>Família:</strong> {u.membrosFamilia || 1} membro(s)</p>
                          <p><strong>Endereço:</strong> {u.endereco || '—'}</p>
                        </>
                      )}
                      {u.aprovadoEm && (
                        <p className="text-[#1B5E3B]"><strong>Aprovado em:</strong> {format(parseISO(u.aprovadoEm), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}</p>
                      )}
                    </div>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      <ConfirmDialog
        aberto={!!confirm}
        titulo={confirm?.perigo ? 'Excluir cadastro?' : 'Confirmar ação'}
        mensagem={
          confirm?.acao === 'excluir'
            ? `Remover permanentemente o cadastro de ${confirm?.nome}? Esta ação não pode ser desfeita.`
            : `Deseja ${confirm?.acao} o cadastro de ${confirm?.nome}?`
        }
        confirmarTexto={confirm?.acao === 'excluir' ? 'Excluir' : 'Confirmar'}
        perigo={confirm?.perigo}
        onConfirmar={() => executar(confirm.acao, confirm.id, confirm.nome)}
        onCancelar={() => setConfirm(null)}
      />
    </div>
  );
};

export default AdminUsuarios;
