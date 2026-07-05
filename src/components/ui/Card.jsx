const Card = ({ children, className = '', onClick, hover = false, destaque = false }) => (
  <div
    onClick={onClick}
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick(e) : undefined}
    className={`bg-white rounded-xl border border-[#E5E0D8] p-5 shadow-sm card-conteudo ${
      hover ? 'hover:shadow-md hover:border-[#1B5E3B]/25 transition-all cursor-pointer active:scale-[0.99]' : ''
    } ${destaque ? 'border-[#1B5E3B] ring-2 ring-[#1B5E3B]/15' : ''} ${className}`}
  >
    {children}
  </div>
);

export default Card;
