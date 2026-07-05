import { useCallback, useRef, useState } from 'react';

const suportaVoz = () =>
  typeof window !== 'undefined' &&
  ('speechSynthesis' in window || 'webkitSpeechRecognition' in window);

export const useVoice = () => {
  const [ouvindo, setOuvindo] = useState(false);
  const [falando, setFalando] = useState(false);
  const recognitionRef = useRef(null);

  const falar = useCallback((texto) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(texto);
    utter.lang = 'pt-BR';
    utter.rate = 0.9;
    utter.onstart = () => setFalando(true);
    utter.onend = () => setFalando(false);
    utter.onerror = () => setFalando(false);
    window.speechSynthesis.speak(utter);
  }, []);

  const parar = useCallback(() => {
    window.speechSynthesis?.cancel();
    recognitionRef.current?.stop();
    setFalando(false);
    setOuvindo(false);
  }, []);

  const ouvir = useCallback((onResultado) => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      onResultado(null, 'Seu navegador não suporta reconhecimento de voz. Use Chrome no celular.');
      return;
    }
    if (recognitionRef.current) recognitionRef.current.stop();

    const rec = new SpeechRecognition();
    rec.lang = 'pt-BR';
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    recognitionRef.current = rec;

    rec.onstart = () => setOuvindo(true);
    rec.onend = () => setOuvindo(false);
    rec.onerror = () => setOuvindo(false);
    rec.onresult = (e) => {
      const texto = e.results[0][0].transcript.toLowerCase();
      onResultado(texto);
    };
    rec.start();
  }, []);

  return { suportaVoz: suportaVoz(), falar, ouvir, parar, ouvindo, falando };
};
