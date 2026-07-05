import { useNavigate } from 'react-router-dom';
import { useOutletContext } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Users, Calendar, Megaphone, Wallet } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { moradores, eventos, posts } = useOutletContext();

  const stats = [
    { label: 'Moradores', valor: moradores?.length || 0, icone: Users, cor: 'bg-[#1B4965]/10 text-[#1B4965]' },
    { label: 'Eventos', valor: eventos?.length || 0, icone: Calendar, cor: 'bg-[#2D6A4F]/10 text-[#2D6A4F]' },
    { label: 'Avisos', valor: posts?.length || 0, icone: Megaphone, cor: 'bg-[#CA6702]/10 text-[#CA6702]' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Olá! O que deseja fazer hoje?</h1>

      <div className="grid grid-cols-3 gap-3 mb-8">
        {stats.map(({ label, valor, icone: Icone, cor }) => (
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
        <Button className="w-full justify-start" onClick={() => navigate('/admin/beneficios')}>
          <Wallet className="w-5 h-5" /> Atualizar datas dos benefícios
        </Button>
        <Button variant="secondary" className="w-full justify-start" onClick={() => navigate('/admin/moradores/novo')}>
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
          Atualize o calendário de benefícios sempre que o governo divulgar novas datas.
          Não é necessário atualizar todo mês automaticamente — basta entrar aqui quando souber de mudanças.
        </p>
      </Card>
    </div>
  );
};

export default AdminDashboard;
