import { useEffect, useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { LogIn, Shield } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useUserStore } from '../../store/useUserStore';
import { useAuthStore } from '../../store/useAuthStore';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, carregar, usuario, isAtivo, isPendente, logout: logoutUser } = useUserStore();
  const { loginAdmin, carregar: carregarAdmin, isAdmin } = useAuthStore();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const modoCoord = location.state?.coordenador || location.search.includes('coordenador');

  useEffect(() => {
    carregar();
    carregarAdmin();
  }, [carregar, carregarAdmin]);

  useEffect(() => {
    if (isAdmin) navigate('/admin', { replace: true });
  }, [isAdmin, navigate]);

  useEffect(() => {
    if (!modoCoord && usuario && isAtivo()) navigate('/meu-painel', { replace: true });
    if (!modoCoord && usuario && isPendente()) navigate('/aguardando-aprovacao', { replace: true });
  }, [usuario, isAtivo, isPendente, navigate, modoCoord]);

  const entrar = (e) => {
    e.preventDefault();

    const adminRes = loginAdmin(email, senha);
    if (adminRes.ok) {
      toast.success('Bem-vindo ao painel administrativo!');
      navigate('/admin');
      return;
    }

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

  const entrarComoCoordenador = (e) => {
    e.preventDefault();
    const res = loginAdmin(email, senha);
    if (!res.ok) return toast.error('Credenciais de coordenador incorretas.');
    if (usuario) logoutUser();
    toast.success('Painel administrativo liberado!');
    navigate('/admin');
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo={modoCoord ? 'Área do Coordenador' : 'Entrar'} />
      <div className={`${PAGE_WRAP} py-10 max-w-md mx-auto space-y-4`}>
        {modoCoord ? (
          <Card className="p-6 border-[#0D3B66]/20 bg-[#0D3B66]/5">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-8 h-8 text-[#0D3B66]" />
              <div>
                <h2 className="font-bold text-lg text-[#1a3a52]">Coordenador / Admin</h2>
                <p className="text-sm text-gray-600">Acesso à gestão do instituto</p>
              </div>
            </div>
            <form onSubmit={entrarComoCoordenador} className="space-y-4">
              <Input label="Email institucional" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              <Input label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
              <Button type="submit" className="!w-full min-h-[52px]">
                <Shield className="w-5 h-5" /> Entrar no painel
              </Button>
            </form>
            <button type="button" className="w-full text-center text-sm text-gray-600 mt-4 underline" onClick={() => navigate('/login')}>
              Voltar ao login de usuário
            </button>
          </Card>
        ) : (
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
          </Card>
        )}

        {!modoCoord && (
          <Card className="p-5">
            <p className="text-sm text-gray-600 text-center mb-3">É coordenador da instituição?</p>
            <Button variant="secondary" className="!w-full" onClick={() => navigate('/login', { state: { coordenador: true } })}>
              <Shield className="w-5 h-5" /> Entrar como coordenador
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
