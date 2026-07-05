import { useNavigate } from 'react-router-dom';
import { Play, Clock } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import AppImage from '../../components/ui/AppImage';
import { IMAGENS } from '../../data/siteImages';
import { PAGE_WRAP } from '../../utils/theme';
import toast from 'react-hot-toast';

const CURSOS = [
  { id: 'informatica', titulo: 'Informática Básica', duracao: '8h', modulo: 'Módulo 1 de 4', thumb: IMAGENS.cursos[0].thumb },
  { id: 'costura', titulo: 'Costura e Renda Extra', duracao: '12h', modulo: 'Módulo 2 de 3', thumb: IMAGENS.cursos[1].thumb },
  { id: 'culinaria', titulo: 'Culinária Saudável', duracao: '6h', modulo: 'Módulo 1 de 2', thumb: IMAGENS.cursos[2].thumb },
  { id: 'direitos', titulo: 'Direitos Sociais e Benefícios', duracao: '4h', modulo: 'Aula única', thumb: IMAGENS.cursos[3].thumb },
  { id: 'empreendedorismo', titulo: 'Empreendedorismo Local', duracao: '10h', modulo: 'Módulo 1 de 5', thumb: IMAGENS.paginas.cursos },
  { id: 'saude', titulo: 'Primeiros Socorros', duracao: '5h', modulo: 'Módulo 1 de 2', thumb: IMAGENS.paginas.saude },
];

const CursosPage = () => {
  const navigate = useNavigate();

  const comecar = (titulo) => {
    toast.success(`Abrindo: ${titulo}. Conteúdo disponível offline após o primeiro acesso.`);
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Capacitação" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.cursos}
          alt="Sala de aula"
          label="Cursos"
          className="w-full"
          imgClassName="w-full h-36 object-cover rounded-xl"
          placeholderClassName="w-full h-36 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />

        <p className="text-[#4A4A4A] text-base leading-relaxed">
          Cursos gratuitos do Instituto Encantados. Após assistir uma vez, o vídeo fica salvo no celular para ver offline.
        </p>

        <div className="grid gap-4">
          {CURSOS.map((c) => (
            <Card key={c.id} className="overflow-hidden p-0">
              <img src={c.thumb} alt={c.titulo} className="w-full h-40 object-cover" />
              <div className="p-5">
                <p className="font-bold text-lg texto-quebra">{c.titulo}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-[#4A4A4A]">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" /> {c.duracao}
                  </span>
                  <span>{c.modulo}</span>
                </div>
                <Button className="mt-4" onClick={() => comecar(c.titulo)}>
                  <Play className="w-5 h-5" /> Começar
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Button variant="outline" onClick={() => navigate('/contatos')}>
          Dúvidas? Fale com a equipe
        </Button>
      </div>
    </div>
  );
};

export default CursosPage;
