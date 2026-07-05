import { useState } from 'react';
import { useEventosStore } from '../../store/useEventosStore';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import SearchInput from '../../components/shared/SearchInput';
import Button from '../../components/ui/Button';
import { useDebounce } from '../../hooks/useDebounce';
import toast from 'react-hot-toast';

const PresencaModal = ({ evento, onFechar }) => {
  const { registrarPresenca, atualizar } = useEventosStore();
  const moradores = useMoradoresStore((s) => s.moradores);
  const [busca, setBusca] = useState('');
  const debounced = useDebounce(busca);

  const participantes = evento.participantes || [];
  const presencas = evento.presencas || {};

  const disponiveis = moradores.filter((m) =>
    !participantes.includes(m.id) &&
    m.nome.toLowerCase().includes(debounced.toLowerCase())
  );

  const inscritos = participantes.map((id) => moradores.find((m) => m.id === id)).filter(Boolean);

  const togglePresenca = (moradorId) => {
    const novo = !presencas[moradorId];
    registrarPresenca(evento.id, moradorId, novo);
    toast.success(novo ? 'Presença confirmada!' : 'Presença removida.');
  };

  const adicionarParticipante = (moradorId) => {
    if (participantes.length >= evento.vagas) {
      toast.error('Vagas esgotadas!');
      return;
    }
    atualizar(evento.id, {
      participantes: [...participantes, moradorId],
      confirmados: participantes.length + 1,
    });
    toast.success('Participante adicionado!');
  };

  const presentes = Object.values(presencas).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] overflow-y-auto p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-1">Gerenciar Presença</h2>
        <p className="text-sm text-gray-500 mb-4">{evento.titulo}</p>
        <p className="text-sm font-semibold text-emerald-600 mb-4">{presentes} presente(s) de {inscritos.length} inscrito(s)</p>

        {inscritos.length > 0 && (
          <div className="mb-4">
            <h3 className="text-sm font-medium mb-2">Inscritos</h3>
            {inscritos.map((m) => (
              <label key={m.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl mb-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!presencas[m.id]}
                  onChange={() => togglePresenca(m.id)}
                  className="w-5 h-5 accent-emerald-600"
                />
                <div>
                  <p className="font-medium text-sm">{m.nome}</p>
                  <p className="text-xs text-gray-400">{presencas[m.id] ? '✅ Presente' : 'Aguardando'}</p>
                </div>
              </label>
            ))}
          </div>
        )}

        <SearchInput value={busca} onChange={setBusca} placeholder="Adicionar morador..." className="mb-3" />
        {debounced && disponiveis.slice(0, 5).map((m) => (
          <button key={m.id} onClick={() => adicionarParticipante(m.id)}
            className="w-full text-left p-3 bg-blue-50 rounded-xl mb-2 text-sm hover:bg-blue-100">
            + {m.nome}
          </button>
        ))}

        <Button className="w-full mt-4" onClick={onFechar}>Fechar</Button>
      </div>
    </div>
  );
};

export default PresencaModal;
