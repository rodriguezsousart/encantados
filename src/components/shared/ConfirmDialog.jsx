import Button from '../ui/Button';

const ConfirmDialog = ({ aberto, titulo, mensagem, onConfirmar, onCancelar, confirmarTexto = 'Confirmar', perigo = false }) => {
  if (!aberto) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 animate-in">
        <h3 className="text-lg font-bold text-gray-900 mb-2">{titulo}</h3>
        <p className="text-gray-600 mb-6">{mensagem}</p>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={onCancelar} className="flex-1">Cancelar</Button>
          <Button variant={perigo ? 'primary' : 'success'} onClick={onConfirmar} className="flex-1">
            {confirmarTexto}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
