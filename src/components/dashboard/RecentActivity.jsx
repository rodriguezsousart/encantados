import { tempoRelativo } from '../../utils/formatters';

const icones = {
  morador: '👥', voluntario: '🤝', evento: '📅', evento_concluido: '✅',
  presenca: '✓', post: '📝', apadrinhamento: '💜', sistema: '⚡',
};

const RecentActivity = ({ atividades }) => (
  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
    <h3 className="font-bold text-gray-800 mb-4">Atividades Recentes</h3>
    <div className="space-y-3">
      {atividades.slice(0, 5).map((a) => (
        <div key={a.id} className="flex items-start gap-3">
          <span className="text-lg">{icones[a.tipo] || '📌'}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-800">{a.descricao}</p>
            <p className="text-xs text-gray-400">{tempoRelativo(a.data)}</p>
          </div>
        </div>
      ))}
      {atividades.length === 0 && (
        <p className="text-gray-400 text-sm text-center py-4">Nenhuma atividade ainda. Comece cadastrando!</p>
      )}
    </div>
  </div>
);

export default RecentActivity;
