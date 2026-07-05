import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, LogOut, Edit } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useUserStore } from '../../store/useUserStore';
import { PAGE_WRAP } from '../../utils/theme';

const PendingApprovalPage = () => {
  const navigate = useNavigate();
  const { usuario, carregar, logout, isPendente, isAtivo } = useUserStore();

  useEffect(() => {
    carregar();
  }, [carregar]);

  useEffect(() => {
    if (isAtivo()) navigate('/meu-painel', { replace: true });
    if (!usuario) navigate('/login', { replace: true });
  }, [usuario, isAtivo, navigate]);

  if (!usuario || !isPendente()) return null;

  return (
    <div className="pb-28">
      <BrandHeader titulo="Aguardando aprovação" />
      <div className={`${PAGE_WRAP} py-10 max-w-md mx-auto`}>
        <Card className="p-6 text-center border-[#c8a951]/40 bg-[#c8a951]/5">
          <Clock className="w-14 h-14 text-[#c8a951] mx-auto mb-4" />
          <p className="font-bold text-lg text-[#1a3a52] mb-2">Olá, {usuario.nome}!</p>
          <p className="inline-block px-3 py-1 rounded-full bg-[#c8a951]/20 text-[#1a3a52] text-sm font-bold mb-4">
            Status: PENDENTE
          </p>
          <p className="text-gray-600 text-base leading-relaxed">
            Estamos analisando seu cadastro. Isso geralmente leva até 24 horas. Você receberá acesso total quando for aprovado.
          </p>
        </Card>
        <div className="space-y-3 mt-6">
          <Button variant="secondary" className="!w-full" onClick={() => navigate('/cadastro/formulario?tipo=' + usuario.tipo)}>
            <Edit className="w-5 h-5" /> Editar cadastro
          </Button>
          <Button variant="ghost" className="!w-full" onClick={() => { logout(); navigate('/'); }}>
            <LogOut className="w-5 h-5" /> Sair
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PendingApprovalPage;
