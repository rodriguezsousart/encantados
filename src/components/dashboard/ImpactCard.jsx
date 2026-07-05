import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const ImpactCard = ({ icone, titulo, valor, gradiente, delay = 0 }) => {
  const [contagem, setContagem] = useState(0);

  useEffect(() => {
    let start = 0;
    const duracao = 1200;
    const incremento = valor / (duracao / 16);
    const timer = setInterval(() => {
      start += incremento;
      if (start >= valor) {
        setContagem(valor);
        clearInterval(timer);
      } else {
        setContagem(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [valor]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`rounded-2xl p-4 text-white bg-gradient-to-br ${gradiente} shadow-lg`}
    >
      <div className="text-2xl mb-1">{icone}</div>
      <p className="text-sm font-medium opacity-90">{titulo}</p>
      <p className="text-3xl font-black mt-1">{contagem.toLocaleString('pt-BR')}</p>
    </motion.div>
  );
};

export default ImpactCard;
