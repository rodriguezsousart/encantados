import { useEffect, useState } from 'react';
import { useBeneficiosStore } from '../../store/useBeneficiosStore';
import { formatarData } from '../../utils/formatters';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const AdminBeneficios = () => {
  const { beneficios, atualizadoEm, carregar, atualizar } = useBeneficiosStore();
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({});

  useEffect(() => { carregar(); }, [carregar]);

  const abrirEdicao = (b) => {
    setEditando(b.id);
    setForm({ ...b });
  };

  const salvar = () => {
    atualizar(editando, form);
    toast.success('Benefício atualizado! A comunidade já pode ver a nova data.');
    setEditando(null);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Calendário de Benefícios</h1>
      <p className="text-[#6B7280] mb-1 text-base">
        Atualize as datas quando o governo divulgar o calendário oficial.
      </p>
      {atualizadoEm && (
        <p className="text-sm text-[#2D6A4F] font-medium mb-6">
          Última atualização: {formatarData(atualizadoEm)}
        </p>
      )}

      <Card className="mb-6 bg-[#CA6702]/5 border-[#CA6702]/30">
        <p className="font-semibold text-[#CA6702]">Sem atualização automática</p>
        <p className="text-sm text-[#6B7280] mt-1">
          Este app não pede atualização mensal sozinho. Você controla quando mudar as datas — simples e sem complicação.
        </p>
      </Card>

      <div className="space-y-4">
        {beneficios.map((b) => (
          <Card key={b.id}>
            {editando === b.id ? (
              <div className="space-y-3">
                <Input label="Nome" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
                <Input label="Próxima data" type="date" value={form.proximaData} onChange={(e) => setForm({ ...form, proximaData: e.target.value })} />
                <Input label="Valor estimado" value={form.valorEstimado} onChange={(e) => setForm({ ...form, valorEstimado: e.target.value })} />
                <Input label="Final do NIS (se aplicável)" value={form.finalNis || ''} onChange={(e) => setForm({ ...form, finalNis: e.target.value })} />
                <div>
                  <label className="block text-sm font-medium mb-1">Descrição</label>
                  <textarea
                    value={form.descricao}
                    onChange={(e) => setForm({ ...form, descricao: e.target.value })}
                    rows={3}
                    className="w-full border border-[#E5E7EB] rounded-xl p-3 text-base"
                  />
                </div>
                <div className="flex gap-2">
                  <Button className="flex-1" onClick={salvar}>Salvar</Button>
                  <Button variant="ghost" className="flex-1" onClick={() => setEditando(null)}>Cancelar</Button>
                </div>
              </div>
            ) : (
              <>
                <h3 className="font-bold text-lg">{b.nome}</h3>
                <p className="text-[#2D6A4F] font-semibold mt-1">Data: {formatarData(b.proximaData)}</p>
                <p className="text-[#6B7280] text-sm mt-1">{b.valorEstimado}</p>
                <Button variant="secondary" size="sm" className="mt-3" onClick={() => abrirEdicao(b)}>
                  Editar data e informações
                </Button>
              </>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AdminBeneficios;
