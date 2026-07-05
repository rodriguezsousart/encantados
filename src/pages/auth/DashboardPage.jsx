import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Award, Clock, Bell } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useUserStore } from '../../store/useUserStore';
import { useCampanhasStore } from '../../store/useCampanhasStore';
import { PAGE_WRAP } from '../../utils/theme';
import { formatarData } from '../../utils/formatters';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { usuario, carregar, logout, isAtivo, isLogado } = useUserStore();
  const { campanhas, carregar: carregarCamp, porUsuario } = useCampanhasStore();

  useEffect(() => {
    carregar();
    carregarCamp();
  }, [carregar, carregarCamp]);

  useEffect(() => {
    if (!isLogado()) navigate('/login', { replace: true });
    else if (!isAtivo()) navigate('/aguardando-aprovacao', { replace: true });
  }, [isLogado, isAtivo, navigate]);

  if (!usuario || !isAtivo()) return null;

  const minhas = porUsuario(usuario.id);
  const horasVoluntariadas = minhas.filter((c) => c.tipo === 'voluntario').length * 4;

  return (
    <div className="pb-28">
      <BrandHeader titulo="Meu Painel" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <Card className="p-6 flex items-center gap-4">
          <img src={usuario.avatar} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-[#c8a951]" />
          <div>
            <p className="font-bold text-lg text-[#1a3a52]">{usuario.nome}</p>
            <p className="text-sm text-gray-600 capitalize">{usuario.tipo} · Ativo</p>
          </div>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="p-5 text-center">
            <Calendar className="w-8 h-8 text-[#1a3a52] mx-auto mb-2" />
            <p className="text-2xl font-bold">{minhas.length}</p>
            <p className="text-sm text-gray-600">Campanhas</p>
          </Card>
          {usuario.tipo === 'voluntario' && (
            <Card className="p-5 text-center">
              <Clock className="w-8 h-8 text-[#c8a951] mx-auto mb-2" />
              <p className="text-2xl font-bold">{horasVoluntariadas}h</p>
              <p className="text-sm text-gray-600">Voluntariado</p>
            </Card>
          )}
        </div>

        <section>
          <h2 className="text-xl font-bold text-[#1a3a52] mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" /> Minhas ações
          </h2>
          {minhas.length === 0 ? (
            <Card className="p-5 text-gray-600 text-center">Você ainda não participou de campanhas.</Card>
          ) : (
            minhas.map((c) => (
              <Card key={c.id} className="p-5 mb-3">
                <p className="font-semibold text-base">{c.titulo}</p>
                <p className="text-sm text-gray-600 mt-1">{c.local} · {c.horario || formatarData(c.data)}</p>
              </Card>
            ))
          )}
        </section>

        {usuario.tipo === 'voluntario' && (
          <Card className="p-5 flex items-center gap-3 bg-[#c8a951]/10 border-[#c8a951]/30">
            <Award className="w-10 h-10 text-[#c8a951]" />
            <div>
              <p className="font-semibold">Certificado de horas</p>
              <p className="text-sm text-gray-600">Disponível após 10h de voluntariado</p>
            </div>
          </Card>
        )}

        <Button variant="secondary" className="!w-full" onClick={() => navigate('/campanhas')}>
          Ver campanhas
        </Button>
        <Button variant="ghost" className="!w-full" onClick={() => { logout(); navigate('/'); }}>
          Sair
        </Button>
      </div>
    </div>
  );
};

export default DashboardPage;
