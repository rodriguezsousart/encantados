import { TIPOS_POST } from '../../utils/constants';
import { tempoRelativo } from '../../utils/formatters';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const PostCard = ({ post, onCurtir, onComentar }) => {
  const tipo = Object.values(TIPOS_POST).find((t) => t.id === post.tipo) || { icone: '📌', label: post.tipo, cor: 'bg-gray-100 text-gray-800' };

  return (
    <Card className="mb-3">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{tipo.icone}</span>
        <Badge className={tipo.cor}>{tipo.label}</Badge>
        <span className="text-xs text-gray-400 ml-auto">{tempoRelativo(post.data)}</span>
      </div>
      <p className="font-semibold text-sm text-gray-800 mb-1 texto-quebra">{post.autor}</p>
      <p className="text-gray-700 text-sm leading-relaxed mb-3 texto-quebra">{post.conteudo}</p>
      <div className="flex items-center gap-4 border-t pt-3">
        <button onClick={() => onCurtir(post.id)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-500 transition">
          ❤️ {post.curtidas || 0}
        </button>
        <span className="text-sm text-gray-400">💬 {post.comentarios?.length || 0}</span>
      </div>
      {post.comentarios?.length > 0 && (
        <div className="mt-3 space-y-2 border-t pt-3">
          {post.comentarios.map((c) => (
            <div key={c.id} className="bg-gray-50 rounded-lg p-2 text-sm">
              <span className="font-semibold">{c.autor}: </span>{c.texto}
            </div>
          ))}
        </div>
      )}
      <form
        className="mt-2 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const input = e.target.comentario;
          if (input.value.trim()) {
            onComentar(post.id, 'Usuário', input.value.trim());
            input.value = '';
          }
        }}
      >
        <input name="comentario" placeholder="Comentar..." className="flex-1 text-sm border rounded-lg px-3 py-1.5" />
        <button type="submit" className="text-red-600 text-sm font-semibold">Enviar</button>
      </form>
    </Card>
  );
};

export default PostCard;
