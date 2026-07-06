import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useOutletContext } from 'react-router-dom';
import { Users, Calendar, Megaphone, Wallet, UserCog, Clock } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useUserStore } from '../../store/useUserStore';
import { useCampanhasStore } from '../../store/useCampanhasStore';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { moradores, eventos, posts } = useOutletContext();
  const stats = useUserStore((s) => s.estatisticas());
  const resumo = useCampanhasStore((s) => s.resumoAdmin());
  const carregarCamp = useCampanhasStore((s) => s.carregar);
  const carregarUsers = useUserStore((s) => s.carregar);

  useEffect(() => {
    carregarCamp();
    carregarUsers();
  }, [carregarCamp, carregarUsers]);

  const statsCards = [
    { label: 'Moradores', valor: moradores?.length || 0, icone: Users, cor: 'bg-[#1B4965]/10 text-[#1B4965]' },
    { label: 'Eventos', valor: eventos?.length || 0, icone: Calendar, cor: 'bg-[#2D6A4F]/10 text-[#2D6A4F]' },
    { label: 'Avisos', valor: posts?.length || 0, icone: Megaphone, cor: 'bg-[#CA6702]/10 text-[#CA6702]' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Olá! O que deseja fazer hoje?</h1>
      <p className="text-gray-600 text-sm mb-6">Visão geral do Instituto Encantados</p>

      {stats.pendentes > 0 && (
        <Card className="p-4 mb-6 bg-[#c8a951]/10 border-[#c8a951]/40">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-[#c8a951]" />
              <div>
                <p className="font-bold text-[#1a3a52]">{stats.pendentes} cadastro(s) aguardando aprovação</p>
                <p className="text-sm text-gray-600">Libere o acesso das pessoas cadastradas.</p>
              </div>
            </div>
            <Button onClick={() => navigate('/admin/usuarios')}>
              <UserCog className="w-5 h-5" /> Revisar agora
            </Button>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        <Card className="text-center py-4">
          <p className="text-2xl font-black text-[#1a3a52]">{stats.total}</p>
          <p className="text-xs text-gray-600">Cadastrados</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-2xl font-black text-[#1B5E3B]">{stats.ativos}</p>
          <p className="text-xs text-gray-600">Ativos</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-2xl font-black text-[#0D3B66]">{stats.voluntarios}</p>
          <p className="text-xs text-gray-600">Voluntários</p>
        </Card>
        <Card className="text-center py-4">
          <p className="text-2xl font-black text-[#c8a951]">R$ {resumo.arrecadado.toLocaleString('pt-BR')}</p>
          <p className="text-xs text-gray-600">Arrecadado</p>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {statsCards.map(({ label, valor, icone: Icone, cor }) => (
          <Card key={label} className="text-center py-4">
            <div className={`w-10 h-10 rounded-xl ${cor} flex items-center justify-center mx-auto mb-2`}>
              <Icone className="w-5 h-5" />
            </div>
            <p className="text-2xl font-black">{valor}</p>
            <p className="text-xs text-[#6B7280] font-medium">{label}</p>
          </Card>
        ))}
      </div>

      <h2 className="font-bold text-lg mb-3">Ações rápidas</h2>
      <div className="space-y-3">
        <Button className="w-full justify-start" onClick={() => navigate('/admin/usuarios')}>
          <UserCog className="w-5 h-5" /> Gerenciar cadastros e aprovações
        </Button>
        <Button variant="secondary" className="w-full justify-start" onClick={() => navigate('/admin/beneficios')}>
          <Wallet className="w-5 h-5" /> Atualizar datas dos benefícios
        </Button>
        <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/moradores/novo')}>
          <Users className="w-5 h-5" /> Cadastrar morador
        </Button>
        <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/eventos')}>
          <Calendar className="w-5 h-5" /> Gerenciar eventos
        </Button>
        <Button variant="outline" className="w-full justify-start" onClick={() => navigate('/admin/avisos')}>
          <Megaphone className="w-5 h-5" /> Publicar aviso
        </Button>
      </div>

      <Card className="mt-6 bg-[#2D6A4F]/5 border-[#2D6A4F]/20">
        <p className="text-[#2D6A4F] font-semibold">Dica importante</p>
        <p className="text-[#6B7280] text-sm mt-1 leading-relaxed">
          Use <strong>Cadastros</strong> para aprovar voluntários, doadores e beneficiários.
          Os dados ficam no navegador de cada dispositivo — aprovações feitas aqui valem para quem acessa pelo mesmo aparelho/navegador.
        </p>
      </Card>
    </div>
  );
};

export default AdminDashboard;
