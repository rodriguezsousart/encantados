import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEventosStore } from '../../store/useEventosStore';
import { useAuthStore } from '../../store/useAuthStore';
import { formatarData, labelDataEvento } from '../../utils/formatters';
import { imagemEvento, IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import EmptyState from '../../components/ui/EmptyState';
import AppImage from '../../components/ui/AppImage';

const EventsPage = () => {
  const navigate = useNavigate();
  const { carregar, futuros, passados } = useEventosStore();
  const isAdmin = useAuthStore((s) => s.isAdmin);

  useEffect(() => { carregar(); }, [carregar]);

  const proximos = futuros();
  const realizados = passados().slice(0, 5);

  return (
    <div className="pb-28">
      <BrandHeader titulo="Eventos da Comunidade" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.eventos}
          alt="Eventos comunitários"
          label="Eventos"
          className="w-full mb-4"
          imgClassName="w-full h-40 object-cover rounded-xl"
          placeholderClassName="w-full h-40 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />
        {isAdmin && (
          <Button className="mb-4" onClick={() => navigate('/admin/eventos')}>
            Gerenciar eventos (Admin)
          </Button>
        )}

        <h2 className="font-bold text-lg mb-3 text-[#1B5E3B]">Próximos</h2>
        {proximos.length === 0 ? (
          <EmptyState titulo="Nenhum evento agendado" descricao="Fique atento aos avisos da comunidade." />
        ) : (
          <div className="space-y-4 mb-8">
            {proximos.map((e) => {
              const [ano, mes, dia] = e.data.split('-');
              return (
                <Card key={e.id} hover onClick={() => navigate(`/eventos/${e.id}`)} className="overflow-hidden p-0">
                  <AppImage
                    src={imagemEvento(e)}
                    alt={`Foto: ${e.titulo}`}
                    label={`Foto do evento: ${e.titulo}`}
                    className="w-full"
                    imgClassName="w-full h-44 object-cover"
                    placeholderClassName="w-full h-44 rounded-t-2xl rounded-b-none"
                    aspectRatio="16/9"
                  />
                  <div className="flex gap-4 items-center p-4">
                    <div className="bg-[#1B5E3B] texto-sobre-verde rounded-xl px-3 py-2 text-center min-w-[64px] shrink-0">
                      <p className="text-2xl font-black leading-none">{dia}</p>
                      <p className="text-sm uppercase font-semibold">{mes}</p>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-lg texto-quebra">{e.titulo}</h3>
                      <p className="text-[#4A4A4A]">{labelDataEvento(e.data)} · {e.area}</p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {realizados.length > 0 && (
          <>
            <h2 className="font-bold text-lg mb-3 text-[#4A4A4A]">Realizados</h2>
            <div className="space-y-3 opacity-80">
              {realizados.map((e) => (
                <Card key={e.id} className="overflow-hidden p-0">
                  <AppImage
                    src={imagemEvento(e)}
                    alt={`Foto: ${e.titulo}`}
                    label={`Foto: ${e.titulo}`}
                    className="w-full"
                    imgClassName="w-full h-32 object-cover opacity-90"
                    placeholderClassName="w-full h-32 rounded-t-2xl rounded-b-none"
                  />
                  <div className="p-4 py-3">
                    <p className="font-semibold texto-quebra">{e.titulo}</p>
                    <p className="text-sm text-[#4A4A4A]">{formatarData(e.data)} — Realizado</p>
                  </div>
                </Card>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EventsPage;
