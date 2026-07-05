import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Search, Store } from 'lucide-react';
import { useComercioStore } from '../../store/useComercioStore';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import SearchInput from '../../components/shared/SearchInput';
import EmptyState from '../../components/ui/EmptyState';
import AppImage from '../../components/ui/AppImage';
import { useDebounce } from '../../hooks/useDebounce';

const CATEGORIAS = ['Todos', 'Mercearia', 'Farmácia', 'Salão', 'Alimentação'];

const ComercioPage = () => {
  const { carregar, aprovados } = useComercioStore();
  const [busca, setBusca] = useState('');
  const [cat, setCat] = useState('Todos');
  const buscaDeb = useDebounce(busca, 200);

  useEffect(() => { carregar(); }, [carregar]);

  const lista = aprovados().filter((c) => {
    const matchCat = cat === 'Todos' || c.categoria === cat;
    const matchBusca = !buscaDeb || c.nome.toLowerCase().includes(buscaDeb.toLowerCase()) || c.categoria.toLowerCase().includes(buscaDeb.toLowerCase());
    return matchCat && matchBusca;
  });

  const abrirWhatsApp = (tel, nome) => {
    const msg = encodeURIComponent(`Olá ${nome}! Vi seu negócio no app Instituto Encantados.`);
    window.open(`https://wa.me/${tel.replace(/\D/g, '')}?text=${msg}`, '_blank');
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Feirinha Digital" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <SearchInput value={busca} onChange={setBusca} placeholder="Buscar: bolo, farmácia, salão..." className="mb-4" />

        <div className="flex gap-2 overflow-x-auto pb-2 mb-5 scrollbar-hide">
          {CATEGORIAS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap min-h-[44px] ${
                cat === c ? 'bg-[#1B5E3B] text-white' : 'bg-white border border-[#E5E0D8] text-[#4A4A4A]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {lista.length === 0 ? (
          <EmptyState icone="🏪" titulo="Nenhum comércio encontrado" descricao="Novos parceiros em breve." />
        ) : (
          <div className="grid gap-4">
            {lista.map((c) => (
              <Card key={c.id} className="overflow-hidden p-0">
                <AppImage
                  src={IMAGENS.paginas.comercio}
                  alt={c.nome}
                  label={c.categoria}
                  className="w-full"
                  imgClassName="w-full h-36 object-cover"
                  placeholderClassName="w-full h-36 bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
                />
                <div className="p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[#1B5E3B]/10 flex items-center justify-center shrink-0">
                      <Store className="w-6 h-6 text-[#1B5E3B]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-lg texto-quebra">{c.nome}</p>
                      <p className="text-sm text-[#0D3B66] font-semibold">{c.categoria}</p>
                      {c.endereco && <p className="text-sm text-[#4A4A4A] mt-1 texto-quebra">{c.endereco}</p>}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => abrirWhatsApp(c.telefone, c.nome)}
                    className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-[#1B5E3B] text-white px-4 py-3 rounded-lg font-semibold min-h-[48px] hover:bg-[#14522F]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Pedir no WhatsApp
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComercioPage;
