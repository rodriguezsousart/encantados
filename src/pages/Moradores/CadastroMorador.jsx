import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import InputMask from 'react-input-mask';
import { moradorSchema } from '../../utils/validators';
import { useMoradoresStore } from '../../store/useMoradoresStore';
import { useGamificacaoStore } from '../../store/useGamificacaoStore';
import { AREAS_LISTA } from '../../utils/constants';
import PageContainer from '../../components/layout/PageContainer';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const CadastroMorador = ({ editarId }) => {
  const navigate = useNavigate();
  const { adicionar, atualizar, obter } = useMoradoresStore();
  const verificarConquistas = useGamificacaoStore((s) => s.verificarConquistas);
  const existente = editarId ? obter(editarId) : null;

  const { register, handleSubmit, setValue, watch, control, formState: { errors } } = useForm({
    resolver: zodResolver(moradorSchema),
    defaultValues: existente || {
      nome: '', cpf: '', telefone: '', email: '', endereco: '',
      dataNascimento: '', principalNecessidade: '', observacoes: '', membrosFamilia: [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'membrosFamilia' });
  const necessidade = watch('principalNecessidade');

  const onSubmit = (dados) => {
    if (editarId) {
      atualizar(editarId, dados);
      toast.success('Morador atualizado com sucesso!');
    } else {
      adicionar(dados);
      toast.success('Morador cadastrado! Cada cadastro transforma uma vida. 💚');
    }
    verificarConquistas({ totalMoradores: useMoradoresStore.getState().moradores.length });
    navigate('/moradores');
  };

  return (
    <PageContainer>
      <h1 className="text-2xl font-extrabold mb-4">{editarId ? 'Editar Morador' : 'Cadastro de Morador'}</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Input label="Nome Completo" {...register('nome')} error={errors.nome?.message} />
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">CPF</label>
          <InputMask mask="999.999.999-99" {...register('cpf')}>
            {(props) => <input {...props} className="w-full px-4 py-2.5 border rounded-xl" />}
          </InputMask>
          {errors.cpf && <p className="text-red-600 text-sm">{errors.cpf.message}</p>}
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Telefone / WhatsApp</label>
          <InputMask mask="(99) 99999-9999" {...register('telefone')}>
            {(props) => <input {...props} className="w-full px-4 py-2.5 border rounded-xl" />}
          </InputMask>
          {errors.telefone && <p className="text-red-600 text-sm">{errors.telefone.message}</p>}
        </div>
        <Input label="Email (opcional)" type="email" {...register('email')} error={errors.email?.message} />
        <Input label="Endereço" {...register('endereco')} error={errors.endereco?.message} />
        <Input label="Data de Nascimento" type="date" {...register('dataNascimento')} />

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Principal Necessidade</label>
          <div className="flex gap-2 flex-wrap">
            {AREAS_LISTA.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setValue('principalNecessidade', a.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${necessidade === a.id ? `${a.bg} text-white` : 'bg-gray-100'}`}
              >
                {a.label}
              </button>
            ))}
          </div>
          {errors.principalNecessidade && <p className="text-red-600 text-sm mt-1">{errors.principalNecessidade.message}</p>}
        </div>

        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium">Membros da Família</label>
            <Button type="button" size="sm" variant="secondary" onClick={() => append({ nome: '', parentesco: '', idade: 0, necessidade: '' })}>
              + Adicionar membro
            </Button>
          </div>
          {fields.map((field, i) => (
            <div key={field.id} className="bg-gray-50 rounded-xl p-3 mb-2 space-y-2">
              <input {...register(`membrosFamilia.${i}.nome`)} placeholder="Nome" className="w-full border rounded-lg px-3 py-2 text-sm" />
              <input {...register(`membrosFamilia.${i}.parentesco`)} placeholder="Parentesco" className="w-full border rounded-lg px-3 py-2 text-sm" />
              <input {...register(`membrosFamilia.${i}.idade`)} type="number" placeholder="Idade" className="w-full border rounded-lg px-3 py-2 text-sm" />
              <Button type="button" size="sm" variant="danger" onClick={() => remove(i)}>Remover</Button>
            </div>
          ))}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Observações</label>
          <textarea {...register('observacoes')} rows={3} className="w-full border rounded-xl px-4 py-2.5" />
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate('/moradores')} className="flex-1">Cancelar</Button>
          <Button type="submit" className="flex-1">Salvar</Button>
        </div>
      </form>
    </PageContainer>
  );
};

export default CadastroMorador;
