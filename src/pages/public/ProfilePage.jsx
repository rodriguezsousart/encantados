import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogIn, Shield, Coins, Gift, History, LayoutDashboard, UserCog } from 'lucide-react';
import { usePerfilStore } from '../../store/usePerfilStore';
import { useUserStore } from '../../store/useUserStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useMoedaStore } from '../../store/useMoedaStore';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const navigate = useNavigate();
  const { perfil, carregar, salvarPerfil, sair } = usePerfilStore();
  const { usuario, carregar: carregarUser, isAtivo, isLogado, logout } = useUserStore();
  const { loginAdmin, isAdmin, carregar: carregarAdmin, logout: logoutAdmin } = useAuthStore();
  const { carregar: carregarMoeda, saldo, recompensas, solicitarResgate, extrato } = useMoedaStore();
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminSenha, setAdminSenha] = useState('');

  useEffect(() => {
    carregar();
    carregarMoeda();
    carregarUser();
    carregarAdmin();
  }, [carregar, carregarMoeda, carregarUser, carregarAdmin]);

  useEffect(() => {
    if (perfil) {
      setNome(perfil.nome);
      setTelefone(perfil.telefone);
    }
  }, [perfil]);

  const entrarMoeda = (e) => {
    e.preventDefault();
    if (!nome.trim() || !telefone.trim()) {
      toast.error('Preencha nome e telefone.');
      return;
    }
    salvarPerfil({ nome, telefone });
    toast.success('Bem-vindo(a) à comunidade!');
  };

  const entrarCoordenador = (e) => {
    e.preventDefault();
    const res = loginAdmin(adminEmail, adminSenha);
    if (!res.ok) return toast.error('Email ou senha de coordenador incorretos.');
    toast.success('Painel administrativo liberado!');
    navigate('/admin');
  };

  const perfilMoeda = perfil || (usuario ? { id: usuario.id, nome: usuario.nome, telefone: usuario.telefone } : null);
  const pontos = perfilMoeda ? saldo(perfilMoeda.id) : 0;
  const meuExtrato = perfilMoeda ? extrato.filter((e) => e.perfilId === perfilMoeda.id).slice(0, 5) : [];

  const resgatar = (recId) => {
    if (!isAtivo()) {
      toast.error('Conta completa necessária para resgatar recompensas.');
      navigate('/login');
      return;
    }
    const res = solicitarResgate(perfilMoeda.id, recId, perfilMoeda.nome);
    if (res.ok) toast.success('Pedido enviado! A administração vai confirmar.');
    else toast.error(res.erro);
  };

  const sairTudo = () => {
    sair();
    logout();
    logoutAdmin();
    toast.success('Você saiu da conta.');
  };

  const secaoCoordenador = (
    <Card className="p-6 border-[#0D3B66]/20">
      <div className="flex items-center gap-3 mb-4">
        <Shield className="w-8 h-8 text-[#0D3B66] shrink-0" />
        <div>
          <h3 className="font-bold text-lg text-[#1a3a52]">Área do Coordenador</h3>
          <p className="text-sm text-gray-600">Gestão de cadastros e campanhas</p>
        </div>
      </div>
      {isAdmin ? (
        <Button className="!w-full" onClick={() => navigate('/admin')}>
          <UserCog className="w-5 h-5" /> Abrir Painel Administrativo
        </Button>
      ) : (
        <form onSubmit={entrarCoordenador} className="space-y-4">
          <Input label="Email institucional" type="email" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} placeholder="admin@encantados.org" required />
          <Input label="Senha" type="password" value={adminSenha} onChange={(e) => setAdminSenha(e.target.value)} required />
          <Button type="submit" variant="secondary" className="!w-full">
            <Shield className="w-5 h-5" /> Entrar como coordenador
          </Button>
        </form>
      )}
    </Card>
  );

  if (!isLogado() && !perfil) {
    return (
      <div className="pb-28">
        <BrandHeader titulo="Entrar / Configurações" />
        <div className={`${PAGE_WRAP} py-10 space-y-4`}>
          <Card className="py-6">
            <div className="w-20 h-20 rounded-full bg-[#1B5E3B]/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-[#1B5E3B]" />
            </div>
            <h2 className="text-xl font-bold mb-2 text-center">Entre ou cadastre-se</h2>
            <p className="text-[#4A4A4A] mb-6 text-center leading-relaxed">
              Faça login para acessar campanhas, dashboard e Moeda Encantados.
            </p>
            <div className="space-y-3">
              <Button className="w-full min-h-[52px]" onClick={() => navigate('/login')}>
                <LogIn className="w-5 h-5" /> Entrar
              </Button>
              <Button variant="secondary" className="w-full min-h-[52px]" onClick={() => navigate('/cadastro')}>
                Criar conta
              </Button>
            </div>
          </Card>

          <Card className="py-6">
            <h3 className="font-bold text-center mb-2">Moeda Encantados (rápido)</h3>
            <p className="text-sm text-gray-600 text-center mb-4">Use nome e telefone sem cadastro completo</p>
            <form onSubmit={entrarMoeda} className="space-y-4">
              <Input label="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
              <Input label="Telefone / WhatsApp" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="(85) 99999-9999" required />
              <Button type="submit" variant="ghost" className="w-full">Continuar com Moeda</Button>
            </form>
          </Card>

          {secaoCoordenador}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28">
      <BrandHeader titulo="Entrar / Configurações" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        {isAtivo() && (
          <Button className="w-full" onClick={() => navigate('/meu-painel')}>
            <LayoutDashboard className="w-5 h-5" /> Meu Painel
          </Button>
        )}

        <Card className="text-center py-6 bg-gradient-to-br from-[#1B5E3B]/10 to-[#0D3B66]/5">
          {usuario?.avatar ? (
            <img src={usuario.avatar} alt="" className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-[#c8a951]" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#1B5E3B] flex items-center justify-center mx-auto mb-3">
              <User className="w-8 h-8 texto-sobre-verde" />
            </div>
          )}
          <h2 className="text-xl font-bold texto-quebra">{usuario?.nome || perfil?.nome}</h2>
          <p className="text-[#4A4A4A] text-sm">{usuario?.telefone || perfil?.telefone}</p>
          {usuario && (
            <p className="text-sm text-[#c8a951] font-medium mt-1 capitalize">{usuario.tipo} · {usuario.status}</p>
          )}
          <div className="mt-4 inline-flex items-center gap-2 bg-[#1B5E3B]/15 text-[#1B5E3B] px-4 py-2 rounded-full font-bold text-lg">
            <Coins className="w-6 h-6" />
            {pontos} Encantados
          </div>
        </Card>

        <Card>
          <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
            <Gift className="w-5 h-5 text-[#1B5E3B]" /> Trocar pontos
          </h3>
          <div className="space-y-4">
            {recompensas.map((r) => (
              <div key={r.id} className="border-b border-[#E5E0D8] pb-4 last:border-0 last:pb-0">
                <p className="font-semibold text-base text-[#1A1A1A] leading-snug">{r.label}</p>
                <p className="text-sm text-gray-600 mt-1">{r.custo} Encantados</p>
                <Button size="sm" disabled={pontos < r.custo} onClick={() => resgatar(r.id)} className="!w-full mt-3">
                  Resgatar
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {meuExtrato.length > 0 && (
          <Card>
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <History className="w-5 h-5" /> Extrato
            </h3>
            {meuExtrato.map((e) => (
              <p key={e.id} className="text-sm text-[#4A4A4A] py-1 border-b border-[#E5E0D8] last:border-0">
                <span className={e.pontos > 0 ? 'text-[#1B5E3B] font-semibold' : 'text-[#0D3B66] font-semibold'}>
                  {e.pontos > 0 ? '+' : ''}{e.pontos}
                </span>
                {' '}{e.descricao}
              </p>
            ))}
          </Card>
        )}

        {secaoCoordenador}

        <Button variant="ghost" onClick={sairTudo}>
          Sair da conta
        </Button>
      </div>
    </div>
  );
};

export default ProfilePage;
