import { useNavigate } from 'react-router-dom';
import { LogIn, X } from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import Button from '../ui/Button';

const LoginRequiredModal = () => {
  const navigate = useNavigate();
  const loginModal = useUIStore((s) => s.loginModal);
  const fecharLoginModal = useUIStore((s) => s.fecharLoginModal);

  if (!loginModal?.aberto) return null;

  const irLogin = () => {
    fecharLoginModal();
    navigate('/login', { state: { redirect: loginModal.redirect } });
  };

  const irCadastro = () => {
    fecharLoginModal();
    navigate('/cadastro');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full animate-in">
        <div className="flex justify-between items-start mb-4">
          <LogIn className="w-8 h-8 text-[#1a3a52]" />
          <button type="button" onClick={fecharLoginModal} aria-label="Fechar">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>
        <h2 className="text-xl font-bold text-[#1A1A1A] mb-2">Faça login para continuar</h2>
        <p className="text-gray-600 text-base mb-6 leading-relaxed">
          {loginModal.mensagem || 'Esta ação exige uma conta no Instituto Encantados.'}
        </p>
        <div className="space-y-3">
          <Button onClick={irLogin} className="!w-full">Entrar</Button>
          <Button variant="secondary" onClick={irCadastro} className="!w-full">Criar conta</Button>
        </div>
      </div>
    </div>
  );
};

export default LoginRequiredModal;
