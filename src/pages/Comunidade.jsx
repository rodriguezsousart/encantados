import { useState } from 'react';
import { useCommunityStore } from '../store/useCommunityStore';
import { useGamificacaoStore } from '../store/useGamificacaoStore';
import { TIPOS_POST } from '../utils/constants';
import PageContainer from '../components/layout/PageContainer';
import PostCard from '../components/community/PostCard';
import CreatePostModal from '../components/community/CreatePostModal';
import FilterTabs from '../components/shared/FilterTabs';
import Button from '../components/ui/Button';
import EmptyState from '../components/ui/EmptyState';
import toast from 'react-hot-toast';

const filtros = [
  { id: 'todos', label: 'Todos' },
  { id: 'pedido', label: 'Pedidos' },
  { id: 'oferta', label: 'Ofertas' },
  { id: 'celebracao', label: 'Celebrações' },
];

const Comunidade = () => {
  const { posts, filtro, setFiltro, publicar, curtir, comentar } = useCommunityStore();
  const verificarConquistas = useGamificacaoStore((s) => s.verificarConquistas);
  const [modalAberto, setModalAberto] = useState(false);

  const filtrados = filtro === 'todos' ? posts : posts.filter((p) => p.tipo === filtro);

  const handlePublicar = (dados) => {
    publicar(dados);
    verificarConquistas({ totalPosts: posts.length + 1 });
    toast.success('Publicação feita! A comunidade agradece. 💚');
  };

  return (
    <PageContainer>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Mural Vivo</h1>
          <p className="text-sm text-gray-500">O coração pulsante do bairro</p>
        </div>
        <Button onClick={() => setModalAberto(true)}>+ Publicar</Button>
      </div>

      <FilterTabs opcoes={filtros} ativo={filtro} onChange={setFiltro} />

      {filtrados.length === 0 ? (
        <EmptyState
          icone="🏘️"
          titulo="O mural está quieto..."
          descricao="Seja o primeiro a compartilhar algo com a comunidade!"
          acao={<Button onClick={() => setModalAberto(true)}>Fazer Publicação</Button>}
        />
      ) : (
        <div className="mt-4">
          {filtrados.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onCurtir={curtir}
              onComentar={comentar}
            />
          ))}
        </div>
      )}

      <CreatePostModal
        aberto={modalAberto}
        onFechar={() => setModalAberto(false)}
        onPublicar={handlePublicar}
      />
    </PageContainer>
  );
};

export default Comunidade;
