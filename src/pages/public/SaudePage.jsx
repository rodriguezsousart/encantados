import { useEffect, useState } from 'react';
import { Pill, Calendar, Plus, Heart } from 'lucide-react';
import { CHAVES_STORAGE, PAGE_WRAP } from '../../utils/theme';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import AppImage from '../../components/ui/AppImage';
import { IMAGENS, UNSPLASH } from '../../data/siteImages';
import toast from 'react-hot-toast';

const CONSULTAS_PADRAO = [
  { id: 1, medico: 'Dr. Silva', local: 'UBS Conjunto Ceará', data: '15/07/2026 09:00' },
  { id: 2, medico: 'Enf. Maria', local: 'Posto de Saúde', data: '22/07/2026 14:30' },
];

const SaudePage = () => {
  const [remedios, setRemedios] = useState([]);
  const [novoNome, setNovoNome] = useState('');
  const [novoHorario, setNovoHorario] = useState('');

  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(CHAVES_STORAGE.SAUDE_REMEDIOS) || '[]');
      setRemedios(d);
    } catch {
      setRemedios([]);
    }
  }, []);

  const salvarRemedios = (lista) => {
    localStorage.setItem(CHAVES_STORAGE.SAUDE_REMEDIOS, JSON.stringify(lista));
    setRemedios(lista);
  };

  const adicionarRemedio = () => {
    if (!novoNome.trim()) {
      toast.error('Informe o nome do remédio.');
      return;
    }
    salvarRemedios([
      ...remedios,
      { id: Date.now(), nome: novoNome, horario: novoHorario || '08:00', imagem: UNSPLASH.remedio },
    ]);
    setNovoNome('');
    setNovoHorario('');
    toast.success('Remédio adicionado!');
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Saúde" />
      <div className={`${PAGE_WRAP} py-10 space-y-6`}>
        <AppImage
          src={IMAGENS.paginas.saude}
          alt="Atendimento de saúde"
          label="Saúde"
          className="w-full"
          imgClassName="w-full h-36 object-cover rounded-xl"
          placeholderClassName="w-full h-36 rounded-xl bg-gradient-to-br from-[#1B5E3B] to-[#0D3B66]"
        />

        <div>
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
            <Pill className="w-6 h-6 text-[#1B5E3B]" /> Meus Remédios
          </h2>
          {remedios.length === 0 ? (
            <Card className="p-5 text-center text-[#4A4A4A]">
              Nenhum remédio cadastrado. Adicione abaixo para lembrar os horários.
            </Card>
          ) : (
            <div className="space-y-3">
              {remedios.map((r) => (
                <Card key={r.id} className="flex gap-4 p-4">
                  <img src={r.imagem} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                  <div>
                    <p className="font-bold">{r.nome}</p>
                    <p className="text-sm text-[#0D3B66] font-medium mt-1">Tomar às {r.horario}</p>
                  </div>
                </Card>
              ))}
            </div>
          )}

          <Card className="mt-4 space-y-3 p-5">
            <p className="font-semibold flex items-center gap-2">
              <Plus className="w-5 h-5" /> Adicionar Remédio
            </p>
            <Input label="Nome do medicamento" value={novoNome} onChange={(e) => setNovoNome(e.target.value)} placeholder="Ex: Losartana 50mg" />
            <Input label="Horário" value={novoHorario} onChange={(e) => setNovoHorario(e.target.value)} placeholder="08:00" />
            <Button onClick={adicionarRemedio}>Salvar</Button>
          </Card>
        </div>

        <div>
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
            <Calendar className="w-6 h-6 text-[#0D3B66]" /> Consultas
          </h2>
          <div className="space-y-3">
            {CONSULTAS_PADRAO.map((c) => (
              <Card key={c.id} className="p-4">
                <p className="font-bold">{c.medico}</p>
                <p className="text-sm text-[#4A4A4A] mt-1">{c.local}</p>
                <p className="text-sm text-[#1B5E3B] font-semibold mt-2">{c.data}</p>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-bold flex items-center gap-2 mb-3">
            <Heart className="w-6 h-6 text-[#1B5E3B]" /> Campanhas
          </h2>
          <Card className="overflow-hidden p-0">
            <img src={IMAGENS.campanhas.setembroAmarelo} alt="Setembro Amarelo" className="w-full h-40 object-cover" />
            <div className="p-5">
              <p className="font-bold text-lg">Setembro Amarelo</p>
              <p className="text-sm text-[#4A4A4A] mt-2 leading-relaxed">
                Cuidar da saúde mental é cuidar da comunidade. Procure o CRAS ou ligue 188 (CVV).
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SaudePage;
