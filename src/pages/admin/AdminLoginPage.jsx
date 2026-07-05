import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { IMAGENS } from '../../data/siteImages';
import toast from 'react-hot-toast';

const AdminLoginPage = () => {
  const navigate = useNavigate();
  const loginAdmin = useAuthStore((s) => s.loginAdmin);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(email, senha);
    if (res.ok) {
      toast.success('Bem-vinda! Painel administrativo.');
      navigate('/admin');
    } else {
      toast.error(res.erro);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url('${IMAGENS.painel}')` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0D3B66]/10 to-[#F4F2ED]" />

      <div className="relative w-full max-w-md bg-white rounded-xl border border-[#E5E0D8] p-8 shadow-lg">
        <img
          src={IMAGENS.logo}
          alt="Logo Instituto Encantados"
          className="h-20 w-auto mx-auto mb-4 object-contain"
        />
        <h1 className="text-2xl font-bold text-center text-[#1A1A1A] mb-1">Área Administrativa</h1>
        <p className="text-[#6B7280] text-center mb-6">Somente para a gestão do instituto</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
          <Button type="submit" className="w-full">Entrar</Button>
        </form>
        <button onClick={() => navigate('/')} className="w-full text-center text-[#6B7280] mt-4 text-sm underline">
          Voltar ao início
        </button>
      </div>
    </div>
  );
};

export default AdminLoginPage;
