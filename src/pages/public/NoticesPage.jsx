import { useEffect } from 'react';
import { useCommunityStore } from '../../store/useCommunityStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { tempoRelativo } from '../../utils/formatters';
import { TIPOS_AVISO } from '../../utils/theme';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import AppImage from '../../components/ui/AppImage';

const NoticesPage = () => {
  const { posts, carregar } = useCommunityStore();
  const isAdmin = useAuthStore((s) => s.isAdmin);
  const navigate = useNavigate();

  useEffect(() => { carregar(); }, [carregar]);

  const avisos = posts.filter((p) => ['anuncio', 'informacao', 'urgente', 'manutencao', 'evento'].includes(p.tipo) || true);

  return (
    <div className="pb-28">
      <BrandHeader titulo="Mural de Avisos" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.avisos}
          alt="Mural de avisos da comunidade"
          label="Avisos"
          className="w-full mb-4"
          imgClassName="w-full h-36 object-cover rounded-2xl"
          placeholderClassName="w-full h-36"
        />
        {isAdmin && (
          <Button className="mb-4" variant="secondary" onClick={() => navigate('/admin/avisos')}>
            Publicar aviso (Admin)
          </Button>
        )}

        {avisos.length === 0 ? (
          <EmptyState titulo="Nenhum aviso no momento" descricao="Novidades aparecerão aqui." />
        ) : (
          <div className="space-y-4">
            {avisos.map((a) => {
              const tipo = TIPOS_AVISO[a.tipo] || TIPOS_AVISO.informacao;
              const urgente = a.tipo === 'pedido' || a.tipo === 'urgente';
              return (
                <Card key={a.id} className={urgente ? 'border-[#0D3B66]' : ''}>
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <span className={`text-sm font-bold px-2 py-1 rounded-full ${tipo.cor}`}>
                      {tipo.label}
                    </span>
                    <span className="text-sm text-gray-600">{tempoRelativo(a.data)}</span>
                  </div>
                  <p className="font-bold text-lg texto-quebra">{a.autor}</p>
                  <p className="text-[#1A1A1A] mt-2 leading-relaxed texto-quebra">{a.conteudo}</p>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NoticesPage;
