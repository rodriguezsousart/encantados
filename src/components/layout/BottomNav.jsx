import { useLocation, useNavigate } from 'react-router-dom';
import { Coins, Store, Wallet, User } from 'lucide-react';
import { IMAGENS } from '../../data/siteImages';

const tabs = [
  { rota: '/moeda', icone: Coins, label: 'Moeda' },
  { rota: '/feirinha', icone: Store, label: 'Feirinha' },
  { rota: '/beneficios', icone: Wallet, label: 'Benefícios' },
  { rota: '/perfil', icone: User, label: 'Perfil' },
];

const HomeNavIcon = ({ ativo }) => (
  <img
    src={IMAGENS.logoEncantadosIcon}
    alt=""
    className={`w-7 h-7 object-cover object-left rounded-md ${ativo ? 'ring-2 ring-[#1B5E3B]/40' : 'opacity-80'}`}
    aria-hidden
  />
);

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (location.pathname.startsWith('/admin')) return null;
  if (['/cadastro', '/login', '/aguardando-aprovacao'].some((p) => location.pathname.startsWith(p))) return null;

  const ativo = (rota) => {
    if (rota === '/') return location.pathname === '/';
    return location.pathname.startsWith(rota);
  };

  const homeAtivo = ativo('/');

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#E5E0D8] shadow-[0_-4px_20px_rgba(0,0,0,0.06)] safe-area-bottom">
      <div className="flex justify-around items-stretch max-w-[1200px] mx-auto">
        <button
          onClick={() => navigate('/')}
          className={`flex flex-col items-center justify-center py-2 px-1 flex-1 min-h-[64px] transition-colors ${
            homeAtivo ? 'text-[#1B5E3B]' : 'text-[#4A4A4A]'
          }`}
          aria-label="Home"
          aria-current={homeAtivo ? 'page' : undefined}
        >
          <HomeNavIcon ativo={homeAtivo} />
          <span className={`text-sm leading-tight text-center mt-1 ${homeAtivo ? 'font-bold' : 'font-medium'}`}>
            Home
          </span>
        </button>

        {tabs.map(({ rota, icone: Icone, label }) => {
          const isAtivo = ativo(rota);
          return (
            <button
              key={rota}
              onClick={() => navigate(rota)}
              className={`flex flex-col items-center justify-center py-2 px-1 flex-1 min-h-[64px] transition-colors ${
                isAtivo ? 'text-[#1B5E3B]' : 'text-[#4A4A4A]'
              }`}
              aria-label={label}
              aria-current={isAtivo ? 'page' : undefined}
            >
              <Icone className="w-6 h-6 mb-1" strokeWidth={isAtivo ? 2.5 : 2} />
              <span className={`text-sm leading-tight text-center ${isAtivo ? 'font-bold' : 'font-medium'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
