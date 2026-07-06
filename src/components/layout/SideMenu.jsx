import { useNavigate } from 'react-router-dom';
import {
  X, Shield, Clock, Heart, GraduationCap, Users, Settings, LogOut, UserCog,
} from 'lucide-react';
import { useUIStore } from '../../store/useUIStore';
import { usePerfilStore } from '../../store/usePerfilStore';
import { useUserStore } from '../../store/useUserStore';
import { useAuthStore } from '../../store/useAuthStore';

const itens = [
  { rota: '/protecao', icone: Shield, label: 'Rede Maria da Penha' },
  { rota: '/banco-de-horas', icone: Clock, label: 'Banco de Horas' },
  { rota: '/saude', icone: Heart, label: 'Saúde' },
  { rota: '/cursos', icone: GraduationCap, label: 'Cursos' },
  { rota: '/comunidade', icone: Users, label: 'Comunidade' },
  { rota: '/eventos', icone: Clock, label: 'Eventos' },
  { rota: '/avisos', icone: Settings, label: 'Avisos' },
  { rota: '/contatos', icone: Heart, label: 'Contatos' },
];

const SideMenu = () => {
  const navigate = useNavigate();
  const modalAberto = useUIStore((s) => s.modalAberto);
  const fecharModal = useUIStore((s) => s.fecharModal);
  const { perfil, sair } = usePerfilStore();
  const { isLogado, logout: logoutUser } = useUserStore();
  const { isAdmin, logout: logoutAdmin } = useAuthStore();

  if (modalAberto !== 'sideMenu') return null;

  const ir = (rota) => {
    fecharModal();
    navigate(rota);
  };

  const sairTudo = () => {
    sair();
    logoutUser();
    logoutAdmin();
    fecharModal();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/40 animate-in"
        onClick={fecharModal}
        aria-hidden
      />
      <aside className="fixed top-0 left-0 bottom-0 z-50 w-[min(300px,85vw)] bg-white shadow-xl animate-in flex flex-col">
        <div className="flex items-center justify-between px-4 py-4 border-b border-[#E5E0D8]">
          <p className="font-bold text-lg text-[#1A1A1A]">Menu</p>
          <button type="button" onClick={fecharModal} className="touch-target p-1" aria-label="Fechar menu">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {itens.map(({ rota, icone: Icone, label }) => (
            <button
              key={rota}
              type="button"
              onClick={() => ir(rota)}
              className="w-full flex items-center gap-4 px-5 py-4 min-h-[56px] text-left hover:bg-[#F4F2ED] transition-colors"
            >
              <Icone className="w-6 h-6 text-[#1B5E3B] shrink-0" />
              <span className="font-medium text-[#1A1A1A]">{label}</span>
            </button>
          ))}
        </nav>

        <div className="border-t border-[#E5E0D8] p-4 space-y-2">
          {isAdmin && (
            <button
              type="button"
              onClick={() => ir('/admin')}
              className="w-full flex items-center gap-3 px-3 py-3 min-h-[48px] text-[#0D3B66] font-semibold rounded-lg bg-[#0D3B66]/10"
            >
              <UserCog className="w-5 h-5" /> Painel Administrativo
            </button>
          )}

          <button
            type="button"
            onClick={() => ir('/perfil')}
            className="w-full flex items-center gap-3 px-3 py-3 min-h-[48px] text-[#1B5E3B] font-semibold rounded-lg hover:bg-[#1B5E3B]/5"
          >
            <Settings className="w-5 h-5" /> Entrar / Configurações
          </button>

          {(isLogado() || perfil || isAdmin) && (
            <button
              type="button"
              onClick={sairTudo}
              className="w-full flex items-center gap-3 px-3 py-3 min-h-[48px] text-[#4A4A4A] font-medium rounded-lg hover:bg-[#F4F2ED]"
            >
              <LogOut className="w-5 h-5" /> Sair
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default SideMenu;
