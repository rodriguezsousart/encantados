const Badge = ({ children, variant = 'default', className = '' }) => {
  const estilos = {
    default: 'bg-gray-100 text-gray-800',
    saude: 'bg-red-100 text-red-800',
    educacao: 'bg-amber-100 text-amber-800',
    esporte: 'bg-blue-100 text-blue-800',
    violet: 'bg-violet-100 text-violet-800',
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-orange-100 text-orange-800',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${estilos[variant] || estilos.default} ${className}`}>
      {children}
    </span>
  );
};

export const badgeVariantArea = (area) => {
  const mapa = { 'Saúde': 'saude', 'Educação': 'educacao', 'Esporte': 'esporte' };
  return mapa[area] || 'default';
};

export default Badge;
