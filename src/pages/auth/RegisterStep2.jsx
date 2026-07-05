import { useState, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Camera } from 'lucide-react';
import BrandHeader from '../../components/layout/BrandHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { HABILIDADES } from '../../data/usersSeedData';
import { useUserStore } from '../../store/useUserStore';
import { PAGE_WRAP } from '../../utils/theme';
import { formatarTelefone } from '../../utils/formatters';
import toast from 'react-hot-toast';

const DIAS = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
const TURNOS = ['Manhã', 'Tarde', 'Noite'];

const RegisterStep2 = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const tipo = params.get('tipo') || 'voluntario';
  const registrar = useUserStore((s) => s.registrar);
  const fileRef = useRef(null);

  const [form, setForm] = useState({
    nome: '', email: '', senha: '', confirmarSenha: '', telefone: '', sobre: '',
    habilidades: [], disponibilidade: [], turno: 'Manhã',
    membrosFamilia: '', endereco: '', avatar: null,
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const toggleTag = (lista, item) =>
    lista.includes(item) ? lista.filter((x) => x !== item) : [...lista, item];

  const onFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => set('avatar', reader.result);
    reader.readAsDataURL(file);
  };

  const enviar = (e) => {
    e.preventDefault();
    if (form.senha.length < 6) return toast.error('Senha mínimo 6 caracteres.');
    if (form.senha !== form.confirmarSenha) return toast.error('Senhas não conferem.');
    if (form.sobre.trim().length < 30) return toast.error('Conte um pouco mais sobre você (mín. 30 caracteres).');

    const res = registrar({
      tipo,
      nome: form.nome,
      email: form.email,
      senha: form.senha,
      telefone: form.telefone,
      sobre: form.sobre,
      avatar: form.avatar || `https://i.pravatar.cc/150?u=${Date.now()}`,
      ...(tipo === 'voluntario' && {
        habilidades: form.habilidades,
        disponibilidade: form.disponibilidade,
        turno: form.turno,
      }),
      ...(tipo === 'beneficiario' && {
        membrosFamilia: Number(form.membrosFamilia) || 1,
        endereco: form.endereco,
        responsavel: form.nome,
      }),
    });

    if (!res.ok) return toast.error(res.erro);
    navigate('/cadastro/sucesso');
  };

  return (
    <div className="pb-28">
      <BrandHeader titulo="Seu cadastro" />
      <div className={`${PAGE_WRAP} py-8`}>
        <form onSubmit={enviar} className="max-w-lg mx-auto space-y-4">
          <Card className="p-6 text-center">
            <button type="button" onClick={() => fileRef.current?.click()} className="mx-auto block">
              {form.avatar ? (
                <img src={form.avatar} alt="" className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-[#c8a951]/50" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-[#F4F2ED] flex items-center justify-center mx-auto border-2 border-dashed border-[#c8a951]">
                  <Camera className="w-8 h-8 text-[#1a3a52]" />
                </div>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/*" capture="user" className="hidden" onChange={onFoto} />
            <p className="text-sm text-gray-600 mt-2">Foto de perfil (câmera ou galeria)</p>
          </Card>

          <Input label="Nome completo" value={form.nome} onChange={(e) => set('nome', e.target.value)} required />
          <Input label="Email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} required />
          <Input label="Senha" type="password" value={form.senha} onChange={(e) => set('senha', e.target.value)} required />
          <Input label="Confirmar senha" type="password" value={form.confirmarSenha} onChange={(e) => set('confirmarSenha', e.target.value)} required />
          <Input label="Telefone (WhatsApp)" value={form.telefone} onChange={(e) => set('telefone', formatarTelefone(e.target.value))} placeholder="(85) 98888-7777" required />

          <div>
            <label className="block text-sm font-medium text-[#1A1A1A] mb-1">Sobre você</label>
            <textarea
              value={form.sobre}
              onChange={(e) => set('sobre', e.target.value)}
              required
              minLength={30}
              rows={4}
              className="w-full rounded-lg border border-[#E5E0D8] px-4 py-3 text-base focus:outline-none focus:border-[#1a3a52]"
              placeholder="Por que quer participar? (mínimo 30 caracteres)"
            />
          </div>

          {tipo === 'voluntario' && (
            <Card className="p-5 space-y-4">
              <p className="font-semibold text-[#1a3a52]">Habilidades</p>
              <div className="flex flex-wrap gap-2">
                {HABILIDADES.slice(0, 13).map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => set('habilidades', toggleTag(form.habilidades, h))}
                    className={`px-3 py-2 rounded-lg text-sm font-medium min-h-[40px] ${
                      form.habilidades.includes(h) ? 'bg-[#1a3a52] text-white' : 'bg-[#F4F2ED] text-gray-700 border border-[#E5E0D8]'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
              <p className="font-semibold text-[#1a3a52]">Disponibilidade</p>
              <div className="flex flex-wrap gap-2">
                {DIAS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => set('disponibilidade', toggleTag(form.disponibilidade, d))}
                    className={`px-3 py-2 rounded-lg text-sm font-medium ${
                      form.disponibilidade.includes(d) ? 'bg-[#c8a951] text-white' : 'bg-[#F4F2ED] text-gray-700'
                    }`}
                  >
                    {d.slice(0, 3)}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                {TURNOS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => set('turno', t)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium ${
                      form.turno === t ? 'bg-[#1B5E3B] text-white' : 'bg-[#F4F2ED] text-gray-700'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Card>
          )}

          {tipo === 'beneficiario' && (
            <>
              <Input label="Membros da família" type="number" min={1} value={form.membrosFamilia} onChange={(e) => set('membrosFamilia', e.target.value)} required />
              <Input label="Endereço completo" value={form.endereco} onChange={(e) => set('endereco', e.target.value)} required />
            </>
          )}

          <Button type="submit" size="lg" className="!w-full">Enviar cadastro</Button>
        </form>
      </div>
    </div>
  );
};

export default RegisterStep2;
