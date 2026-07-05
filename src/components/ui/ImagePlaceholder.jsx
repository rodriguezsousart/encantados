import { ImageIcon } from 'lucide-react';

const ImagePlaceholder = ({
  label = 'Imagem em breve',
  className = '',
  aspectRatio,
}) => (
  <div
    className={`flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#2D6A4F]/20 via-[#1B4332]/12 to-[#2D6A4F]/25 border border-[#2D6A4F]/20 w-full ${className}`}
    style={aspectRatio ? { aspectRatio } : undefined}
    role="img"
    aria-label={label}
  >
    <div className="w-14 h-14 rounded-full bg-[#2D6A4F]/15 flex items-center justify-center mb-3 shrink-0">
      <ImageIcon className="w-7 h-7 text-[#2D6A4F]" strokeWidth={1.5} aria-hidden />
    </div>
    <p className="text-[#2D6A4F] font-semibold text-sm text-center px-4 leading-snug">{label}</p>
    <p className="text-[#6B7280] text-xs mt-1">Imagem em breve</p>
  </div>
);

export default ImagePlaceholder;
