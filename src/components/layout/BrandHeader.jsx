import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import { useUIStore } from '../../store/useUIStore';

const BrandHeader = ({ titulo }) => {
  const abrirMenu = useUIStore((s) => s.abrirModal);

  return (
    <header className="sticky top-7 z-40 bg-white border-b border-[#E5E0D8] shadow-sm">
      <div className={`${PAGE_WRAP} py-3 flex items-center justify-between gap-3`}>
        <button
          type="button"
          onClick={() => abrirMenu('sideMenu')}
          className="touch-target flex items-center justify-center shrink-0 -ml-1"
          aria-label="Abrir menu"
        >
          <Menu className="w-7 h-7 text-[#1A1A1A]" />
        </button>

        <Link to="/" className="flex-1 flex justify-center min-w-0 px-2">
          <img
            src={IMAGENS.logoEncantadosBrand}
            alt="Instituto Encantados"
            className="h-12 w-auto max-w-[min(100%,240px)] object-contain"
          />
        </Link>

        <div className="w-10 shrink-0" aria-hidden />
      </div>
      {titulo && (
        <div className={`${PAGE_WRAP} pb-3 -mt-1`}>
          <p className="text-center text-gray-600 text-sm font-medium">{titulo}</p>
        </div>
      )}
    </header>
  );
};

export default BrandHeader;
