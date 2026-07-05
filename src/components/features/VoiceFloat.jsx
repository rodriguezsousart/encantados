import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mic, X } from 'lucide-react';
import VoiceAssistant from './VoiceAssistant';

const VoiceFloat = () => {
  const location = useLocation();
  const [aberto, setAberto] = useState(false);

  if (location.pathname.startsWith('/admin')) return null;

  return (
    <>
      {!aberto && (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="fixed bottom-[76px] right-4 z-30 flex items-center justify-center w-12 h-12 bg-[#0D3B66] text-white rounded-full shadow-lg hover:bg-[#0a2f52] transition-colors md:bottom-6 md:w-auto md:h-auto md:rounded-lg md:px-4 md:py-3 md:gap-2 md:min-h-[48px]"
          aria-label="Falar com Encantados"
        >
          <Mic className="w-5 h-5 shrink-0" />
          <span className="font-semibold text-sm hidden md:inline">Falar com Encantados</span>
        </button>
      )}

      {aberto && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40">
          <div className="w-full max-w-lg bg-white rounded-xl shadow-xl p-4 max-h-[85vh] overflow-y-auto animate-in">
            <div className="flex justify-between items-center mb-2">
              <p className="font-bold text-lg">Assistente por voz</p>
              <button type="button" onClick={() => setAberto(false)} className="touch-target p-1" aria-label="Fechar">
                <X className="w-6 h-6" />
              </button>
            </div>
            <VoiceAssistant onFechar={() => setAberto(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceFloat;
