import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Button from '../../components/ui/Button';
import { PAGE_WRAP } from '../../utils/theme';

const RegisterStep3 = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-28">
      <BrandHeader titulo="Cadastro enviado" />
      <div className={`${PAGE_WRAP} py-16 text-center max-w-md mx-auto`}>
        <CheckCircle className="w-20 h-20 text-[#1B5E3B] mx-auto mb-6 animate-in" />
        <h1 className="text-2xl font-bold text-[#1a3a52] mb-3">Cadastro enviado com sucesso!</h1>
        <p className="text-gray-600 text-base leading-relaxed mb-8">
          Seu perfil será analisado pela nossa equipe. Você receberá uma notificação quando for aprovado.
        </p>
        <p className="text-sm font-semibold text-[#c8a951] mb-8">Status: PENDENTE</p>
        <Button size="lg" className="!w-full" onClick={() => navigate('/')}>
          Voltar para Home
        </Button>
      </div>
    </div>
  );
};

export default RegisterStep3;
