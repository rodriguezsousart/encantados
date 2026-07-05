const EmptyState = ({ icone = '🌱', titulo, descricao, acao }) => (
  <div className="text-center py-12 px-4">
    <div className="text-5xl mb-4">{icone}</div>
    <h3 className="text-xl font-bold text-gray-800 mb-2">{titulo}</h3>
    <p className="text-gray-500 mb-6 max-w-sm mx-auto">{descricao}</p>
    {acao}
  </div>
);

export default EmptyState;
