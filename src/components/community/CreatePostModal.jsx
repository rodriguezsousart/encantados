import { useState } from 'react';
import { TIPOS_POST } from '../../utils/constants';
import Button from '../ui/Button';

const CreatePostModal = ({ aberto, onFechar, onPublicar }) => {
  const [tipo, setTipo] = useState('anuncio');
  const [conteudo, setConteudo] = useState('');
  const [autor, setAutor] = useState('Instituto Encantados');

  if (!aberto) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (conteudo.trim().length < 10) return;
    onPublicar({ tipo, conteudo, autor });
    setConteudo('');
    onFechar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-xl font-bold mb-4">Nova Publicação</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Tipo</label>
            <div className="flex flex-wrap gap-2">
              {Object.values(TIPOS_POST).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTipo(t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium ${tipo === t.id ? 'bg-red-600 text-white' : 'bg-gray-100'}`}
                >
                  {t.icone} {t.label}
                </button>
              ))}
            </div>
          </div>
          <input
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Seu nome"
            className="w-full border rounded-xl px-3 py-2 mb-3 text-sm"
          />
          <textarea
            value={conteudo}
            onChange={(e) => setConteudo(e.target.value)}
            placeholder="O que você quer compartilhar com a comunidade?"
            rows={4}
            className="w-full border rounded-xl px-3 py-2 mb-4 text-sm resize-none"
            required
          />
          {conteudo && (
            <div className="bg-gray-50 rounded-xl p-3 mb-4 text-sm">
              <p className="text-xs text-gray-400 mb-1">Preview:</p>
              <p>{conteudo}</p>
            </div>
          )}
          <div className="flex gap-3">
            <Button variant="ghost" type="button" onClick={onFechar} className="flex-1">Cancelar</Button>
            <Button type="submit" className="flex-1">Publicar</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostModal;
