import { useEffect, useState } from 'react';
import { Clock, HandHeart, HelpCircle } from 'lucide-react';
import { useBancoHorasStore } from '../../store/useBancoHorasStore';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AppImage from '../../components/ui/AppImage';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const BancoHorasPage = () => {
  const { carregar, saldoHoras, ofertas, pedidos, adicionarOferta, adicionarPedido } = useBancoHorasStore();
  const [modo, setModo] = useState(null);
  const [servico, setServico] = useState('');
  const [tempo, setTempo] = useState('');

  useEffect(() => { carregar(); }, [carregar]);

  const enviar = () => {
    if (!servico.trim() || !tempo.trim()) {
      toast.error('Preencha serviço e tempo.');
      return;
    }
    if (modo === 'oferta') adicionarOferta(servico, tempo);
    else adicionarPedido(servico, tempo);
    toast.success('Publicado na comunidade!');
    setServico('');
    setTempo('');
    setModo(null);
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Banco de Horas" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.bancoHoras}
          alt="Mutirão comunitário"
          label="Banco de Horas"
          className="w-full"
          imgClassName="w-full h-36 object-cover rounded-xl"
          placeholderClassName="w-full h-36 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />

        <Card className="text-center p-6 bg-[#0D3B66]/5 border-[#0D3B66]/20">
          <Clock className="w-10 h-10 text-[#0D3B66] mx-auto mb-2" />
          <p className="text-sm text-[#4A4A4A]">Seu saldo de horas</p>
          <p className="text-4xl font-bold text-[#0D3B66] mt-1">{saldoHoras}h</p>
        </Card>

        <div className="grid grid-cols-2 gap-3">
          <Button onClick={() => setModo('oferta')} className="!min-h-[56px]">
            <HandHeart className="w-5 h-5" /> Oferecer Ajuda
          </Button>
          <Button variant="secondary" onClick={() => setModo('pedido')} className="!min-h-[56px]">
            <HelpCircle className="w-5 h-5" /> Pedir Ajuda
          </Button>
        </div>

        {modo && (
          <Card className="space-y-3 p-5">
            <p className="font-bold">{modo === 'oferta' ? 'Nova oferta' : 'Novo pedido'}</p>
            <Input label="Serviço" value={servico} onChange={(e) => setServico(e.target.value)} placeholder="Ex: Levar ao posto" />
            <Input label="Tempo" value={tempo} onChange={(e) => setTempo(e.target.value)} placeholder="Ex: 2 horas" />
            <div className="flex gap-2">
              <Button onClick={enviar} className="flex-1">Publicar</Button>
              <Button variant="ghost" onClick={() => setModo(null)} className="flex-1">Cancelar</Button>
            </div>
          </Card>
        )}

        <div>
          <h2 className="text-lg font-bold mb-3">Ofertas na comunidade</h2>
          <div className="space-y-3">
            {ofertas.map((o) => (
              <Card key={o.id} className="p-4">
                <p className="font-semibold">Ofereço: {o.servico}</p>
                <p className="text-sm text-[#1B5E3B] font-medium mt-1">{o.tempo}</p>
          <p className="text-sm text-gray-600 mt-2">{o.autor}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-3">Pedidos de ajuda</h2>
          <div className="space-y-3">
            {pedidos.map((p) => (
              <Card key={p.id} className="p-4">
                <p className="font-semibold">Preciso: {p.servico}</p>
                <p className="text-sm text-[#0D3B66] font-medium mt-1">{p.tempo}</p>
                <p className="text-sm text-gray-600 mt-2">{p.autor}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BancoHorasPage;
