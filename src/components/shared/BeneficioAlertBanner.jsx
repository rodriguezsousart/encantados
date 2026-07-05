import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mensagemAlerta } from '../../utils/beneficiosHelpers';

const BeneficioAlertBanner = ({ alertas }) => {
  if (!alertas?.length) return null;

  return (
    <div className="space-y-2 mb-4">
      {alertas.map((b) => (
        <Link
          key={b.id}
          to="/beneficios"
          className="flex items-start gap-3 bg-[#0D3B66]/8 border border-[#0D3B66]/25 rounded-xl p-4 block shadow-sm"
        >
          <Bell className="w-6 h-6 text-[#0D3B66] shrink-0 mt-0.5" aria-hidden />
          <div>
            <p className="font-bold text-[#1A1A1A] texto-quebra">{mensagemAlerta(b)}</p>
            <p className="text-sm text-[#4A4A4A] mt-0.5">Toque para ver detalhes</p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default BeneficioAlertBanner;
