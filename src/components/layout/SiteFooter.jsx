import { useLocation, Link } from 'react-router-dom';
import { Phone, MapPin, AtSign } from 'lucide-react';
import { IMAGENS } from '../../data/siteImages';
import {
  TELEFONE_EXIBICAO, WHATSAPP_URL, PAGE_WRAP,
  ENDERECO_INSTITUTO, INSTAGRAM_URL, INSTAGRAM_USER, CNPJ_INSTITUTO,
} from '../../utils/theme';

const SiteFooter = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className={`${PAGE_WRAP} pt-12 pb-32 mb-16 border-t border-[#E5E0D8] bg-[#F4F2ED]`}>
      <div className="text-center">
        <img
          src={IMAGENS.logoEncantadosBrand}
          alt="Instituto Encantados — Transformando vidas, conectando futuros"
          className="h-16 w-auto max-w-[min(100%,300px)] mx-auto mb-4 object-contain"
        />
        <p className="text-gray-600 text-sm mb-3">CNPJ {CNPJ_INSTITUTO}</p>

        <p className="text-gray-700 text-base flex items-center justify-center gap-1.5 px-2">
          <MapPin className="w-5 h-5 shrink-0 text-[#1B5E3B]" aria-hidden />
          {ENDERECO_INSTITUTO}
        </p>

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 mt-4 text-[#1B5E3B] font-semibold text-base touch-target hover:underline"
        >
          <Phone className="w-5 h-5" aria-hidden />
          <span>{TELEFONE_EXIBICAO}</span>
        </a>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 mt-3 text-[#0D3B66] font-semibold text-base touch-target hover:underline"
        >
          <AtSign className="w-5 h-5" aria-hidden />
          <span>@{INSTAGRAM_USER}</span>
        </a>

        <nav className="flex justify-center gap-6 mt-6 text-sm font-medium">
          <Link to="/" className="text-[#0D3B66] hover:underline">Sobre</Link>
          <Link to="/contatos" className="text-[#0D3B66] hover:underline">Contato</Link>
          <Link to="/perfil" className="text-[#0D3B66] hover:underline">Privacidade</Link>
        </nav>

        <p className="text-gray-600 text-sm mt-6 leading-relaxed">
          O Instituto Encantados acredita na magia da solidariedade
        </p>
      </div>
    </footer>
  );
};

export default SiteFooter;
