import { WHATSAPP_URL } from '../../utils/theme';
import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const WhatsAppFloat = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  const url = `${WHATSAPP_URL}?text=${encodeURIComponent('Olá! Vim pelo app do Instituto Encantados.')}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[76px] left-4 z-30 flex items-center justify-center w-12 h-12 bg-[#1B5E3B] text-white rounded-full shadow-lg hover:bg-[#14522F] transition-colors md:bottom-6 md:w-auto md:h-auto md:rounded-lg md:px-4 md:py-3 md:gap-2"
      aria-label="Falar pelo WhatsApp"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span className="font-semibold text-base hidden md:inline">Falar pelo WhatsApp</span>
    </a>
  );
};

export default WhatsAppFloat;
