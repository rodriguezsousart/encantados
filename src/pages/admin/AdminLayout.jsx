import { useEffect } from 'react';
import { useNavigate, Outlet, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useEventosStore } from '../../store/useEventosStore';
import { useCommunityStore } from '../../store/useCommunityStore';
import { LogOut, LayoutDashboard, Wallet, Users, Calendar, Megaphone, Coins, Store, UserCog } from 'lucide-react';
import { useUserStore } from '../../store/useUserStore';
import Button from '../../components/ui/Button';

const AdminLayout = () => {
  const navigate = useNavigate();
  const { logout, email } = useAuthStore();
  const moradores = useMoradoresStore((s) => s.moradores);
  const eventos = useEventosStore((s) => s.eventos);
  const posts = useCommunityStore((s) => s.posts);
  const carregarMoradores = useMoradoresStore((s) => s.carregar);
  const carregarEventos = useEventosStore((s) => s.carregar);
  const carregarPosts = useCommunityStore((s) => s.carregar);
  const usuarios = useUserStore((s) => s.usuarios);
  const pendentes = usuarios.filter((u) => u.status === 'pendente').length;

  useEffect(() => {
    carregarMoradores();
    carregarEventos();
    carregarPosts();
    useUserStore.getState().carregar();
  }, [carregarMoradores, carregarEventos, carregarPosts]);

  const menu = [
    { rota: '/admin', label: 'Painel', icone: LayoutDashboard },
    { rota: '/admin/usuarios', label: pendentes > 0 ? `Cadastros (${pendentes})` : 'Cadastros', icone: UserCog },
    { rota: '/admin/beneficios', label: 'Benefícios', icone: Wallet },
    { rota: '/admin/moeda', label: 'Moeda', icone: Coins },
    { rota: '/admin/comercio', label: 'Feirinha', icone: Store },
    { rota: '/admin/moradores', label: 'Moradores', icone: Users },
    { rota: '/admin/eventos', label: 'Eventos', icone: Calendar },
    { rota: '/admin/avisos', label: 'Avisos', icone: Megaphone },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF5]">
      <header className="bg-[#2D6A4F] text-white px-4 py-4">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div>
            <p className="font-bold text-lg texto-sobre-verde">Painel Admin</p>
            <p className="text-white text-sm opacity-100">{email}</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="!text-white !min-h-[44px]"
            onClick={() => { logout(); navigate('/'); }}
          >
            <LogOut className="w-5 h-5" /> Sair
          </Button>
        </div>
      </header>

      <nav className="bg-white border-b border-[#E5E7EB] overflow-x-auto">
        <div className="max-w-2xl mx-auto flex gap-1 px-2 py-2">
          {menu.map(({ rota, label, icone: Icone }) => (
            <Link
              key={rota}
              to={rota}
              className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-[#1B4965] hover:bg-[#2D6A4F]/10 whitespace-nowrap min-h-[48px]"
            >
              <Icone className="w-5 h-5" /> {label}
            </Link>
          ))}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto p-4 pb-12">
        <Outlet context={{ moradores, eventos, posts }} />
      </main>
    </div>
  );
};

export default AdminLayout;
