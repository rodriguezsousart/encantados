import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import BottomNav from './components/layout/BottomNav';
import SideMenu from './components/layout/SideMenu';
import WhatsAppFloat from './components/layout/WhatsAppFloat';
import SiteFooter from './components/layout/SiteFooter';
import OnlineStatusBar from './components/shared/OnlineStatusBar';
import VoiceFloat from './components/features/VoiceFloat';
import ProtectedAdmin from './components/layout/ProtectedAdmin';
import HomePage from './pages/public/HomePage';
import BenefitsPage from './pages/public/BenefitsPage';
import ContactsPage from './pages/public/ContactsPage';
import EventsPage from './pages/public/EventsPage';
import NoticesPage from './pages/public/NoticesPage';
import ProfilePage from './pages/public/ProfilePage';
import ComercioPage from './pages/public/ComercioPage';
import MoedaPage from './pages/public/MoedaPage';
import MariaPenhaPage from './pages/public/MariaPenhaPage';
import BancoHorasPage from './pages/public/BancoHorasPage';
import SaudePage from './pages/public/SaudePage';
import CursosPage from './pages/public/CursosPage';
import ComunidadePage from './pages/public/ComunidadePage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminBeneficios from './pages/admin/AdminBeneficios';
import AdminMoeda from './pages/admin/AdminMoeda';
import AdminComercio from './pages/admin/AdminComercio';
import AdminUsuarios from './pages/admin/AdminUsuarios';
import ListaMoradores from './pages/Moradores/ListaMoradores';
import CadastroMorador from './pages/Moradores/CadastroMorador';
import Agenda from './pages/Agenda/Agenda';
import Comunidade from './pages/Comunidade';
import { useMoradoresStore } from './store/useMoradoresStore';
import { useEventosStore } from './store/useEventosStore';
import { useCommunityStore } from './store/useCommunityStore';
import { useBeneficiosStore } from './store/useBeneficiosStore';
import { useAuthStore } from './store/useAuthStore';
import { useMoedaStore } from './store/useMoedaStore';
import { useComercioStore } from './store/useComercioStore';
import { usePerfilStore } from './store/usePerfilStore';
import { useBancoHorasStore } from './store/useBancoHorasStore';
import { aplicarSeed } from './data/seedData';
import { aplicarSeedUsuarios } from './data/aplicarSeedUsuarios';
import { initFirebase } from './services/firebase';
import LoginRequiredModal from './components/shared/LoginRequiredModal';
import UsuarioStatusGuard from './components/layout/UsuarioStatusGuard';
import RegisterStep1 from './pages/auth/RegisterStep1';
import RegisterStep2 from './pages/auth/RegisterStep2';
import RegisterStep3 from './pages/auth/RegisterStep3';
import PendingApprovalPage from './pages/auth/PendingApprovalPage';
import LoginPage from './pages/auth/LoginPage';
import DashboardPage from './pages/auth/DashboardPage';
import CampanhasPage from './pages/auth/CampanhasPage';
import { useUserStore } from './store/useUserStore';
import { useCampanhasStore } from './store/useCampanhasStore';

function App() {
  const carregarDados = () => {
    useMoradoresStore.getState().carregar();
    useEventosStore.getState().carregar();
    useCommunityStore.getState().carregar();
    useBeneficiosStore.getState().carregar();
    useAuthStore.getState().carregar();
    useMoedaStore.getState().carregar();
    useComercioStore.getState().carregar();
    usePerfilStore.getState().carregar();
    useBancoHorasStore.getState().carregar();
  };

  useEffect(() => {
    aplicarSeed();
    aplicarSeedUsuarios();
    carregarDados();
    useUserStore.getState().carregar();
    useCampanhasStore.getState().carregar();
    initFirebase();
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F4F2ED] pt-7">
        <OnlineStatusBar />
        <UsuarioStatusGuard />
        <SideMenu />
        <LoginRequiredModal />
        <Routes>
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<ProtectedAdmin><AdminLayout /></ProtectedAdmin>}>
            <Route index element={<AdminDashboard />} />
            <Route path="beneficios" element={<AdminBeneficios />} />
            <Route path="moeda" element={<AdminMoeda />} />
            <Route path="comercio" element={<AdminComercio />} />
            <Route path="usuarios" element={<AdminUsuarios />} />
            <Route path="moradores" element={<ListaMoradores />} />
            <Route path="moradores/novo" element={<CadastroMorador />} />
            <Route path="eventos" element={<Agenda />} />
            <Route path="avisos" element={<Comunidade />} />
          </Route>

          <Route path="/" element={<HomePage />} />
          <Route path="/moeda" element={<MoedaPage />} />
          <Route path="/protecao" element={<MariaPenhaPage />} />
          <Route path="/protecao-mulher" element={<Navigate to="/protecao" replace />} />
          <Route path="/banco-de-horas" element={<BancoHorasPage />} />
          <Route path="/beneficios" element={<BenefitsPage />} />
          <Route path="/feirinha" element={<ComercioPage />} />
          <Route path="/comercio" element={<Navigate to="/feirinha" replace />} />
          <Route path="/saude" element={<SaudePage />} />
          <Route path="/cursos" element={<CursosPage />} />
          <Route path="/comunidade" element={<ComunidadePage />} />
          <Route path="/contatos" element={<ContactsPage />} />
          <Route path="/eventos" element={<EventsPage />} />
          <Route path="/eventos/:id" element={<EventsPage />} />
          <Route path="/avisos" element={<NoticesPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="/cadastro" element={<RegisterStep1 />} />
          <Route path="/cadastro/formulario" element={<RegisterStep2 />} />
          <Route path="/cadastro/sucesso" element={<RegisterStep3 />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/aguardando-aprovacao" element={<PendingApprovalPage />} />
          <Route path="/meu-painel" element={<DashboardPage />} />
          <Route path="/campanhas" element={<CampanhasPage />} />
          <Route path="/rede-apoio" element={<Navigate to="/banco-de-horas" replace />} />

          <Route path="/agenda" element={<Navigate to="/eventos" replace />} />
          <Route path="/moradores" element={<Navigate to="/admin/moradores" replace />} />
          <Route path="/voluntarios" element={<Navigate to="/" replace />} />
          <Route path="/impacto" element={<Navigate to="/comunidade" replace />} />
        </Routes>

        <SiteFooter />
        <BottomNav />
        <VoiceFloat />
        <WhatsAppFloat />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: { borderRadius: '12px', fontSize: '16px', fontWeight: 500 },
            success: { style: { background: '#1B5E3B', color: '#fff' } },
            error: { style: { background: '#0D3B66', color: '#fff' } },
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
