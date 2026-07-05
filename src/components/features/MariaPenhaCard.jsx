import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import Card from '../ui/Card';

/** Card disfarçado — pressão longa 3s abre rede de proteção */
const MariaPenhaCard = () => {
  const navigate = useNavigate();
  const timerRef = useRef(null);
  const [pressionando, setPressionando] = useState(false);

  const iniciar = () => {
    setPressionando(true);
    timerRef.current = setTimeout(() => {
      if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
      navigate('/protecao');
      setPressionando(false);
    }, 3000);
  };

  const cancelar = () => {
    clearTimeout(timerRef.current);
    setPressionando(false);
  };

  return (
    <Card className={`overflow-hidden ${pressionando ? 'ring-2 ring-[#0D3B66]/40' : ''}`}>
      <div
        className="min-h-[100px] flex items-center gap-4 p-4 select-none cursor-default"
        onTouchStart={iniciar}
        onTouchEnd={cancelar}
        onMouseDown={iniciar}
        onMouseUp={cancelar}
        onMouseLeave={cancelar}
      >
        <div className="w-12 h-12 rounded-xl bg-[#0D3B66]/10 flex items-center justify-center shrink-0">
          <Calendar className="w-7 h-7 text-[#0D3B66]" />
        </div>
        <div>
          <p className="font-bold text-[#1A1A1A]">Rede de Apoio</p>
          <p className="text-sm text-[#4A4A4A]">Reuniões e atividades do bairro</p>
        </div>
      </div>
    </Card>
  );
};

export default MariaPenhaCard;
