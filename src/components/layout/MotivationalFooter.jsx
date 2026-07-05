import { useState, useEffect } from 'react';
import { FRASES_FOOTER } from '../../utils/constants';

const MotivationalFooter = () => {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIdx((p) => (p + 1) % FRASES_FOOTER.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="bg-gray-900 text-white px-4 py-6 relative mt-4">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-amber-500 via-blue-600 via-emerald-500 to-orange-500" />
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex justify-center gap-1.5 mb-3">
          {FRASES_FOOTER.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === idx ? 'bg-red-500 w-4' : 'bg-gray-600'}`}
              aria-label={`Frase ${i + 1}`}
            />
          ))}
        </div>
        <p className="text-sm italic text-gray-300 leading-relaxed min-h-[3rem] flex items-center justify-center">
          "{FRASES_FOOTER[idx]}"
        </p>
        <p className="text-xs text-gray-500 mt-3">Instituto Encantados — Fortaleza/CE 💚</p>
      </div>
    </footer>
  );
};

export default MotivationalFooter;
