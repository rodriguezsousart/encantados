const variantes = {
  primary: 'bg-[#1B5E3B] text-white hover:bg-[#14522F] shadow-sm',
  secondary: 'bg-white text-[#1B5E3B] border-2 border-[#1B5E3B] hover:bg-[#1B5E3B]/5',
  ghost: 'bg-transparent text-[#1A1A1A] hover:bg-black/5',
  accent: 'bg-[#0D3B66] text-white hover:bg-[#0a2f52]',
  outline: 'bg-white text-[#0D3B66] border border-[#E5E0D8] hover:border-[#1B5E3B]',
};

const tamanhos = {
  sm: 'px-4 py-2.5 text-base min-h-[48px] rounded-lg',
  md: 'px-5 py-3 text-base min-h-[52px] rounded-lg',
  lg: 'px-6 py-4 text-lg min-h-[56px] rounded-lg',
};

const Button = ({
  children, onClick, type = 'button', variant = 'primary',
  size = 'md', className = '', disabled = false, ...props
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto ${variantes[variant]} ${tamanhos[size]} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
