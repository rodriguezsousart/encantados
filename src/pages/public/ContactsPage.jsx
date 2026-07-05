import { Phone, Building, Stethoscope, Shield, Ambulance, Flame, Users, Heart, Landmark, Scale, Zap, Droplets, AtSign } from 'lucide-react';
import { CONTATOS_UTEIS } from '../../data/emergencyContacts';
import { WHATSAPP_URL, TELEFONE_EXIBICAO, PAGE_WRAP, ENDERECO_INSTITUTO, INSTAGRAM_URL, INSTAGRAM_USER, CNPJ_INSTITUTO } from '../../utils/theme';
import { IMAGENS } from '../../data/siteImages';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import AppImage from '../../components/ui/AppImage';

const icones = {
  building: Building, stethoscope: Stethoscope, shield: Shield, ambulance: Ambulance,
  flame: Flame, users: Users, heart: Heart, landmark: Landmark, scale: Scale, zap: Zap, droplets: Droplets,
};

const formatarTel = (tel) => tel.replace(/\D/g, '');

const ContactsPage = () => (
  <div className="pb-28 mb-16">
    <BrandHeader titulo="Contatos Úteis" />
    <div className={`${PAGE_WRAP} py-10 space-y-5`}>
      <AppImage
        src={IMAGENS.paginas.contatos}
        alt="Saúde e atendimento comunitário"
        label="Contatos úteis"
        className="w-full"
        imgClassName="w-full h-40 object-cover rounded-xl"
        placeholderClassName="w-full h-40 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
      />
      <p className="text-gray-700 text-base">
        Toque no telefone para ligar ou abrir o WhatsApp.
      </p>

      <Card className="p-6 border-[#1B5E3B]/20 bg-white">
        <h3 className="font-semibold text-base text-[#1A1A1A]">Instituto Encantados</h3>
        <p className="text-gray-600 text-sm mt-1">CNPJ {CNPJ_INSTITUTO}</p>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1B5E3B] font-semibold text-lg block mt-3"
        >
          {TELEFONE_EXIBICAO}
        </a>
        <p className="text-gray-600 text-sm mt-1">WhatsApp oficial — Seg a Sáb, 8h às 18h</p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-3 text-[#0D3B66] font-semibold text-base"
        >
          <AtSign className="w-5 h-5" />
          @{INSTAGRAM_USER}
        </a>
        <p className="text-gray-600 text-sm mt-2 flex items-start gap-1.5">
          <span>{ENDERECO_INSTITUTO}</span>
        </p>
      </Card>

      {CONTATOS_UTEIS.map((c) => {
        const Icone = icones[c.icone] || Phone;
        const tel = formatarTel(c.telefone);
        const waUrl = tel.length >= 10 ? `https://wa.me/55${tel}` : `tel:${c.telefone}`;
        return (
          <Card key={c.id} className="p-5">
            <div className="flex gap-4 items-start">
              <div className="w-14 h-14 rounded-xl bg-[#1B5E3B]/10 flex items-center justify-center shrink-0">
                <Icone className="w-7 h-7 text-[#1B5E3B]" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-base text-[#1A1A1A]">{c.nome}</h3>
                <a href={waUrl} className="text-[#1B5E3B] font-semibold text-base block mt-1">
                  {c.telefone}
                </a>
                <p className="text-gray-600 text-sm mt-1">{c.horario}</p>
              </div>
            </div>
          </Card>
        );
      })}

      <Button
        variant="primary"
        className="mt-2"
        onClick={() => window.open(WHATSAPP_URL, '_blank')}
      >
        Falar pelo WhatsApp
      </Button>
    </div>
  </div>
);

export default ContactsPage;
