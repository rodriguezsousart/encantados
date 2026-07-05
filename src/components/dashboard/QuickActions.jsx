import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const acoes = [
  { label: 'Novo Morador', icone: '➕', rota: '/moradores/novo', cor: 'from-red-500 to-red-600' },
  { label: 'Novo Voluntário', icone: '🤝', rota: '/voluntarios/novo', cor: 'from-blue-500 to-blue-600' },
  { label: 'Novo Evento', icone: '📅', rota: '/agenda', cor: 'from-emerald-500 to-emerald-600' },
  { label: 'Publicar no Mural', icone: '📝', rota: '/comunidade', cor: 'from-violet-500 to-violet-600' },
];

const QuickActions = () => {
  const navigate = useNavigate();
  return (
    <div className="grid grid-cols-2 gap-3">
      {acoes.map((a, i) => (
        <motion.button
          key={a.rota}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate(a.rota)}
          className={`bg-gradient-to-br ${a.cor} text-white rounded-2xl p-4 text-left shadow-md hover:shadow-lg transition-shadow`}
        >
          <span className="text-2xl">{a.icone}</span>
          <p className="font-bold text-sm mt-2">{a.label}</p>
        </motion.button>
      ))}
    </div>
  );
};

export default QuickActions;
