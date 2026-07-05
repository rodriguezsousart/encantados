import { useState } from 'react';
import { Phone, MapPin, Shield, Heart, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AppImage from '../../components/ui/AppImage';
import { IMAGENS } from '../../data/siteImages';
import { WHATSAPP_URL, CHAVES_STORAGE, PAGE_WRAP } from '../../utils/theme';

const CONTATOS_EMERGENCIA = [
  { nome: 'Central 180', tel: '180', desc: 'Central de Atendimento à Mulher' },
  { nome: 'Polícia Militar', tel: '190', desc: 'Emergência' },
  { nome: 'SAMU', tel: '192', desc: 'Emergência médica' },
  { nome: 'Delegacia da Mulher', tel: '197', desc: 'Polícia Civil' },
];

const MariaPenhaPage = () => {
  const [contatos, setContatos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CHAVES_STORAGE.MARIA_PENHA_CONTATOS) || '[]');
    } catch {
      return [];
    }
  });
  const [novoTel, setNovoTel] = useState('');
  const [novoNome, setNovoNome] = useState('');

  const salvarContatos = (lista) => {
    localStorage.setItem(CHAVES_STORAGE.MARIA_PENHA_CONTATOS, JSON.stringify(lista));
    setContatos(lista);
  };

  const adicionarContato = () => {
    if (!novoTel.trim()) return;
    salvarContatos([...contatos, { id: Date.now(), nome: novoNome || 'Confiança', telefone: novoTel.replace(/\D/g, '') }]);
    setNovoTel('');
    setNovoNome('');
  };

  const enviarAlerta = () => {
    if (navigator.vibrate) navigator.vibrate([300, 100, 300, 100, 300]);
    const msg = encodeURIComponent('Preciso de ajuda. Enviei pelo app Instituto Encantados.');
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const maps = `https://maps.google.com/?q=${pos.coords.latitude},${pos.coords.longitude}`;
          window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(`Preciso de ajuda urgente. Minha localização: ${maps}`)}`, '_blank');
        },
        () => window.open(`${WHATSAPP_URL}?text=${msg}`, '_blank'),
        { timeout: 8000 }
      );
    } else {
      window.open(`${WHATSAPP_URL}?text=${msg}`, '_blank');
    }
    contatos.forEach((c) => {
      const link = `https://wa.me/55${c.telefone}?text=${encodeURIComponent('Preciso de ajuda. Por favor, entre em contato comigo.')}`;
      setTimeout(() => window.open(link, '_blank'), 500);
    });
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Rede de Apoio" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.protecao}
          alt="Rede de apoio comunitário"
          label="Rede de Apoio"
          className="w-full"
          imgClassName="w-full h-36 object-cover rounded-xl"
          placeholderClassName="w-full h-36 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />

        <Card className="border-[#E5E0D8]">
          <div className="flex gap-3">
            <Shield className="w-8 h-8 text-[#0D3B66] shrink-0" />
            <div>
              <p className="font-bold text-lg texto-quebra">Você não está sozinha</p>
              <p className="text-sm text-[#4A4A4A] mt-1 leading-relaxed">
                Esta área é discreta. Seus contatos de confiança podem ajudar em momentos difíceis.
              </p>
            </div>
          </div>
        </Card>

        <Card hover onClick={enviarAlerta} className="p-5 cursor-pointer">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-7 h-7 text-[#0D3B66]" />
            <div>
              <p className="font-bold text-lg">Rede de Apoio</p>
              <p className="text-sm text-[#4A4A4A]">Toque para pedir ajuda agora</p>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
            <Heart className="w-6 h-6 text-[#1B5E3B]" /> Configurar Anjos da Guarda
          </h2>
          <p className="text-sm text-[#4A4A4A] mb-3">Cadastre até 5 pessoas de confiança (vizinha, parente).</p>

          {contatos.map((c) => (
            <Card key={c.id} className="mb-2 py-3 flex justify-between items-center p-4">
              <span className="font-semibold">{c.nome}</span>
              <a href={`tel:+55${c.telefone}`} className="text-[#1B5E3B] font-semibold flex items-center gap-1">
                <Phone className="w-4 h-4" /> Ligar
              </a>
            </Card>
          ))}

          {contatos.length < 5 && (
            <Card className="space-y-3 p-5">
              <Input label="Nome (opcional)" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} placeholder="Maria, vizinha..." />
              <Input label="WhatsApp com DDD" value={novoTel} onChange={(e) => setNovoTel(e.target.value)} placeholder="85999999999" />
              <Button variant="secondary" onClick={adicionarContato}>Adicionar contato</Button>
            </Card>
          )}
        </div>

        <div>
          <h2 className="font-bold text-lg mb-3">Ligações de emergência</h2>
          <div className="space-y-2">
            {CONTATOS_EMERGENCIA.map((c) => (
              <a
                key={c.tel}
                href={`tel:${c.tel}`}
                className="flex items-center gap-3 bg-white border border-[#E5E0D8] rounded-xl p-4 min-h-[56px] shadow-sm"
              >
                <Phone className="w-6 h-6 text-[#1B5E3B]" />
                <div>
                  <p className="font-bold">{c.nome}</p>
                  <p className="text-sm text-[#4A4A4A]">{c.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <Link to="/contatos" className="block text-center text-[#1B5E3B] font-semibold underline">
          <MapPin className="w-4 h-4 inline mr-1" />
          Ver todos os contatos úteis
        </Link>
      </div>
    </div>
  );
};

export default MariaPenhaPage;
