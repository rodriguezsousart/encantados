import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useUserStore } from '../../store/useUserStore';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, carregar, usuario, isAtivo, isPendente } = useUserStore();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  useEffect(() => { carregar(); }, [carregar]);

  useEffect(() => {
    if (usuario && isAtivo()) navigate('/meu-painel', { replace: true });
    if (usuario && isPendente()) navigate('/aguardando-aprovacao', { replace: true });
  }, [usuario, isAtivo, isPendente, navigate]);

  const entrar = (e) => {
    e.preventDefault();
    const res = login(email, senha);
    if (!res.ok) return toast.error(res.erro);
    if (res.pendente) {
      toast.success('Login realizado. Aguardando aprovação.');
      navigate('/aguardando-aprovacao');
    } else {
      toast.success(`Bem-vindo(a), ${res.usuario.nome}!`);
      navigate(location.state?.redirect || '/meu-painel');
    }
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Entrar" />
      <div className={`${PAGE_WRAP} py-10 max-w-md mx-auto`}>
        <Card className="p-6">
          <form onSubmit={entrar} className="space-y-4">
            <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <Input label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
            <Button type="submit" className="!w-full min-h-[52px]">
              <LogIn className="w-5 h-5" /> Entrar
            </Button>
          </form>
          <p className="text-center text-sm text-gray-600 mt-6">
            Não tem conta?{' '}
            <Link to="/cadastro" className="text-[#1a3a52] font-semibold underline">Cadastre-se</Link>
          </p>
          <p className="text-center text-xs text-gray-500 mt-4">
            Demo: maria.silva@email.com / 123456
          </p>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
