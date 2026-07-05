import { useEffect, useState } from 'react';
import { useComercioStore } from '../../store/useComercioStore';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const AdminComercio = () => {
  const { carregar, comercios, adicionar, aprovar, remover } = useComercioStore();
  const [form, setForm] = useState({ nome: '', categoria: 'Mercearia', telefone: '', endereco: '' });

  useEffect(() => { carregar(); }, [carregar]);

  const pendentes = comercios.filter((c) => !c.aprovado);
  const aprovados = comercios.filter((c) => c.aprovado);

  const salvar = () => {
    if (!form.nome || !form.telefone) {
      toast.error('Nome e telefone são obrigatórios.');
      return;
    }
    adicionar({ ...form, whatsapp: true });
    toast.success('Comércio cadastrado! Aprove para aparecer na Feirinha.');
    setForm({ nome: '', categoria: 'Mercearia', telefone: '', endereco: '' });
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Feirinha Digital</h1>
      <p className="text-[#6B7280] mb-6">Cadastre e aprove negócios do bairro.</p>

      {pendentes.length > 0 && (
        <Card className="mb-6 border-[#CA6702]">
          <h2 className="font-bold mb-3">Aguardando aprovação</h2>
          {pendentes.map((c) => (
            <div key={c.id} className="flex justify-between items-center py-2 border-b">
              <span className="font-semibold texto-quebra">{c.nome}</span>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => { aprovar(c.id); toast.success('Aprovado!'); }}>Aprovar</Button>
                <Button size="sm" variant="ghost" onClick={() => remover(c.id)}>Excluir</Button>
              </div>
            </div>
          ))}
        </Card>
      )}

      <Card className="mb-6 space-y-3">
        <h2 className="font-bold">Novo comércio</h2>
        <Input label="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
        <Input label="Categoria" value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })} />
        <Input label="WhatsApp" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} />
        <Input label="Endereço" value={form.endereco} onChange={(e) => setForm({ ...form, endereco: e.target.value })} />
        <Button onClick={salvar}>Cadastrar</Button>
      </Card>

      <Card>
        <h2 className="font-bold mb-2">Publicados ({aprovados.length})</h2>
        {aprovados.map((c) => (
          <p key={c.id} className="text-sm py-1 border-b texto-quebra">{c.nome} — {c.categoria}</p>
        ))}
      </Card>
    </div>
  );
};

export default AdminComercio;
