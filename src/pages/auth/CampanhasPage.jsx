import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useCampanhasStore } from '../../store/useCampanhasStore';
import { useUserStore } from '../../store/useUserStore';
import { useUIStore } from '../../store/useUIStore';
import { PAGE_WRAP } from '../../utils/theme';
import { formatarData } from '../../utils/formatters';
import toast from 'react-hot-toast';

const CampanhasPage = () => {
  const navigate = useNavigate();
  const { campanhas, carregar, inscrever, ativas } = useCampanhasStore();
  const { usuario, isAtivo, isLogado, carregar: carregarUser } = useUserStore();
  const abrirLoginModal = useUIStore((s) => s.abrirLoginModal);

  useEffect(() => {
    carregar();
    carregarUser();
  }, [carregar, carregarUser]);

  const participar = (campId) => {
    if (!isLogado()) {
      abrirLoginModal({ mensagem: 'Faça login para se inscrever nesta campanha.', redirect: '/campanhas' });
      return;
    }
    if (!isAtivo()) {
      toast.error('Sua conta ainda está aguardando aprovação.');
      navigate('/aguardando-aprovacao');
      return;
    }
    if (usuario.tipo !== 'voluntario') {
      toast.error('Inscrição disponível para perfil voluntário.');
      return;
    }
    inscrever(campId, usuario.id);
    toast.success('Inscrição realizada!');
  };

  const lista = ativas().length ? ativas() : campanhas;

  return (
    <div className="pb-28">
      <BrandHeader titulo="Campanhas" />
      <div className={`${PAGE_WRAP} py-10 space-y-4`}>
        {lista.map((c) => (
          <Card key={c.id} className="p-5">
            <p className="font-bold text-lg text-[#1a3a52] leading-snug">{c.titulo}</p>
            <p className="text-sm text-gray-600 mt-2 flex items-center gap-1">
              <MapPin className="w-4 h-4 shrink-0" /> {c.local}
            </p>
            <p className="text-sm text-gray-600 mt-1">{c.horario || formatarData(c.data)}</p>
            {c.vagas && (
              <p className="text-sm text-[#1B5E3B] font-medium mt-2 flex items-center gap-1">
                <Users className="w-4 h-4" />
                {c.inscritos?.length || 0}/{c.vagas} inscritos
              </p>
            )}
            {c.meta && (
              <p className="text-sm text-[#c8a951] font-medium mt-2">
                Arrecadado: R$ {c.arrecadado?.toLocaleString('pt-BR')} / R$ {c.meta.toLocaleString('pt-BR')}
              </p>
            )}
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{c.descricao}</p>
            {c.tipo === 'voluntario' && c.status === 'ativa' && (
              <Button
                className="!w-full mt-4"
                disabled={c.inscritos?.includes(usuario?.id)}
                onClick={() => participar(c.id)}
              >
                {c.inscritos?.includes(usuario?.id) ? 'Inscrito ✓' : 'Participar'}
              </Button>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CampanhasPage;
