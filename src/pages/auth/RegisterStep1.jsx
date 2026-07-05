import { useNavigate } from 'react-router-dom';
import { HandHeart, Heart, Home } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { PAGE_WRAP } from '../../utils/theme';

const perfis = [
  {
    tipo: 'voluntario',
    icone: HandHeart,
    titulo: 'Quero ser VOLUNTÁRIO',
    subtitulo: 'Doar meu tempo e habilidades',
    cor: 'border-[#1a3a52]/30 hover:border-[#c8a951]',
    iconeCor: 'text-[#1a3a52]',
  },
  {
    tipo: 'doador',
    icone: Heart,
    titulo: 'Quero ser DOADOR',
    subtitulo: 'Contribuir com recursos',
    cor: 'border-[#c8a951]/40 hover:border-[#c8a951]',
    iconeCor: 'text-[#c8a951]',
  },
  {
    tipo: 'beneficiario',
    icone: Home,
    titulo: 'Preciso de AJUDA',
    subtitulo: 'Sou da comunidade',
    cor: 'border-[#1B5E3B]/30 hover:border-[#1B5E3B]',
    iconeCor: 'text-[#1B5E3B]',
  },
];

const RegisterStep1 = () => {
  const navigate = useNavigate();

  return (
    <div className="pb-28">
      <BrandHeader titulo="Fazer Parte" />
      <div className={`${PAGE_WRAP} py-10`}>
        <h1 className="text-2xl font-bold text-[#1a3a52] mb-2 text-center">Como você quer ajudar?</h1>
        <p className="text-gray-600 text-center mb-8">Escolha seu perfil para continuar o cadastro</p>
        <div className="space-y-4 max-w-md mx-auto">
          {perfis.map(({ tipo, icone: Icone, titulo, subtitulo, cor, iconeCor }) => (
            <Card
              key={tipo}
              hover
              onClick={() => navigate(`/cadastro/formulario?tipo=${tipo}`)}
              className={`p-6 border-2 ${cor}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#F4F2ED] flex items-center justify-center shrink-0">
                  <Icone className={`w-8 h-8 ${iconeCor}`} />
                </div>
                <div>
                  <p className="font-bold text-base text-[#1A1A1A]">{titulo}</p>
                  <p className="text-sm text-gray-600 mt-1">{subtitulo}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <p className="text-center mt-8 text-gray-600 text-sm">
          Já tem conta?{' '}
          <button type="button" className="text-[#1a3a52] font-semibold underline" onClick={() => navigate('/login')}>
            Entrar
          </button>
        </p>
      </div>
    </div>
  );
};

export default RegisterStep1;
