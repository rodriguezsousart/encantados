import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';

const ROTAS_LIBERADAS_PENDENTE = [
  '/aguardando-aprovacao',
  '/cadastro',
  '/login',
  '/',
  '/contatos',
];

const UsuarioStatusGuard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { usuario, carregar, isPendente } = useUserStore();

  useEffect(() => {
    carregar();
  }, [carregar]);

  useEffect(() => {
    if (!usuario || !isPendente()) return;
    const path = location.pathname;
    const liberada = ROTAS_LIBERADAS_PENDENTE.some(
      (r) => path === r || path.startsWith('/cadastro')
    );
    if (!liberada) navigate('/aguardando-aprovacao', { replace: true });
  }, [usuario, isPendente, location.pathname, navigate]);

  return null;
};

export default UsuarioStatusGuard;
