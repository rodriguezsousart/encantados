const LoadingSpinner = ({ texto = 'Carregando...' }) => (
  <div className="flex flex-col items-center justify-center py-12">
    <div className="w-10 h-10 border-4 border-red-200 border-t-red-600 rounded-full animate-spin" />
    <p className="text-gray-500 mt-3 text-sm">{texto}</p>
  </div>
);

export default LoadingSpinner;
