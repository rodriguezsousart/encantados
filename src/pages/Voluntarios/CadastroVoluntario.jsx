import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import InputMask from 'react-input-mask';
import { voluntarioSchema } from '../../utils/validators';
import { useVoluntariosStore } from '../../store/useVoluntariosStore';
import { AREAS_LISTA, DIAS_SEMANA, HABILIDADES_VOLUNTARIO } from '../../utils/constants';
import PageContainer from '../../components/layout/PageContainer';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const CadastroVoluntario = ({ editarId }) => {
  const navigate = useNavigate();
  const { adicionar, atualizar, obter } = useVoluntariosStore();
  const existente = editarId ? obter(editarId) : null;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm({
    resolver: zodResolver(voluntarioSchema),
    defaultValues: existente || {
      nome: '', cpf: '', telefone: '', email: '', profissao: '', area: '',
      disponibilidade: [], habilidades: [], regiao: '', observacoes: '',
    },
  });

  const area = watch('area');
  const disponibilidade = watch('disponibilidade') || [];
  const habilidades = watch('habilidades') || [];

  const toggleDia = (dia) => {
    const nova = disponibilidade.includes(dia)
      ? disponibilidade.filter((d) => d !== dia)
      : [...disponibilidade, dia];
    setValue('disponibilidade', nova);
  };

  const toggleHabilidade = (h) => {
    const nova = habilidades.includes(h)
      ? habilidades.filter((x) => x !== h)
      : [...habilidades, h];
    setValue('habilidades', nova);
  };

  const onSubmit = (dados) => {
    if (editarId) {
      atualizar(editarId, dados);
      toast.success('Voluntário atualizado!');
    } else {
      adicionar(dados);
      toast.success('Voluntário cadastrado! Bem-vindo ao time do bem! 🤝');
    }
    navigate('/voluntarios');
  };

  return (
    <PageContainer>
      <h1 className="text-2xl font-extrabold mb-4">{editarId ? 'Editar Voluntário' : 'Cadastro de Voluntário'}</h1>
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
          <label className="block text-sm font-medium mb-1">Telefone</label>
          <InputMask mask="(99) 99999-9999" {...register('telefone')}>
            {(props) => <input {...props} className="w-full px-4 py-2.5 border rounded-xl" />}
          </InputMask>
          {errors.telefone && <p className="text-red-600 text-sm">{errors.telefone.message}</p>}
        </div>
        <Input label="Email" type="email" {...register('email')} />
        <Input label="Profissão / Especialidade" {...register('profissao')} error={errors.profissao?.message} />
        <Input label="Região que atende" {...register('regiao')} />

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Área de Atuação</label>
          <div className="flex gap-2 flex-wrap">
            {AREAS_LISTA.map((a) => (
              <button key={a.id} type="button" onClick={() => setValue('area', a.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold ${area === a.id ? `${a.bg} text-white` : 'bg-gray-100'}`}>
                {a.label}
              </button>
            ))}
          </div>
          {errors.area && <p className="text-red-600 text-sm mt-1">{errors.area.message}</p>}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Disponibilidade</label>
          <div className="grid grid-cols-2 gap-2">
            {DIAS_SEMANA.map((dia) => (
              <button key={dia} type="button" onClick={() => toggleDia(dia)}
                className={`px-3 py-2 rounded-lg text-sm ${disponibilidade.includes(dia) ? 'bg-red-600 text-white' : 'bg-gray-100'}`}>
                {dia}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Habilidades</label>
          <div className="flex flex-wrap gap-2">
            {HABILIDADES_VOLUNTARIO.map((h) => (
              <button key={h} type="button" onClick={() => toggleHabilidade(h)}
                className={`px-3 py-1 rounded-full text-xs ${habilidades.includes(h) ? 'bg-violet-600 text-white' : 'bg-gray-100'}`}>
                {h}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Observações</label>
          <textarea {...register('observacoes')} rows={3} className="w-full border rounded-xl px-4 py-2.5" />
        </div>

        <div className="flex gap-3">
          <Button type="button" variant="ghost" onClick={() => navigate('/voluntarios')} className="flex-1">Cancelar</Button>
          <Button type="submit" className="flex-1">Salvar</Button>
        </div>
      </form>
    </PageContainer>
  );
};

export default CadastroVoluntario;
