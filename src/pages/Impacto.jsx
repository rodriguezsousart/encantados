import { useMemo } from 'react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useMoradoresStore } from '../store/useMoradoresStore';
import { useVoluntariosStore } from '../store/useVoluntariosStore';
import { useEventosStore } from '../store/useEventosStore';
import PageContainer from '../components/layout/PageContainer';
import Card from '../components/ui/Card';
import { iniciais } from '../utils/formatters';

const CORES = ['#DC2626', '#F59E0B', '#2563EB', '#7C3AED', '#10B981'];

const DEPOIMENTOS = [
  { autor: 'Maria da Silva', texto: 'O Instituto mudou a vida da minha família. Meu filho agora estuda com alegria.' },
  { autor: 'Prof. Ricardo', texto: 'Ser voluntário aqui é a coisa mais gratificante que já fiz.' },
  { autor: 'Ana Clara', texto: 'Nunca me senti tão acolhida. A comunidade é nossa família.' },
];

const Impacto = () => {
  const moradores = useMoradoresStore((s) => s.moradores);
  const voluntarios = useVoluntariosStore((s) => s.voluntarios);
  const ranking = useVoluntariosStore((s) => s.ranking);
  const eventos = useEventosStore((s) => s.eventos);

  const porArea = useMemo(() => {
    const contagem = { 'Saúde': 0, 'Educação': 0, 'Esporte': 0 };
    moradores.forEach((m) => { if (contagem[m.principalNecessidade] !== undefined) contagem[m.principalNecessidade]++; });
    return Object.entries(contagem).map(([name, value]) => ({ name, value }));
  }, [moradores]);

  const evolucaoVoluntarios = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    return meses.map((mes, i) => ({ mes, total: Math.max(1, Math.floor(voluntarios.length * (0.2 + i * 0.15))) }));
  }, [voluntarios]);

  const apadrinhamentosMes = useMemo(() => {
    const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    const apadrinhados = moradores.filter((m) => m.apadrinhadoPor).length;
    return meses.map((mes, i) => ({ mes, familias: Math.max(0, Math.floor(apadrinhados * (0.1 + i * 0.18))) }));
  }, [moradores]);

  const marcadores = moradores.filter((m) => m.latitude && m.longitude).slice(0, 12);

  return (
    <PageContainer>
      <h1 className="text-2xl font-extrabold mb-1">Impacto Real</h1>
      <p className="text-gray-500 text-sm mb-6">Transparência e orgulho comunitário</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="text-center bg-gradient-to-br from-red-500 to-red-700 text-white">
          <p className="text-3xl font-black">{moradores.length}</p>
          <p className="text-xs opacity-90">Famílias</p>
        </Card>
        <Card className="text-center bg-gradient-to-br from-blue-500 to-blue-700 text-white">
          <p className="text-3xl font-black">{voluntarios.length}</p>
          <p className="text-xs opacity-90">Voluntários</p>
        </Card>
        <Card className="text-center bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
          <p className="text-3xl font-black">{eventos.filter((e) => e.concluido).length}</p>
          <p className="text-xs opacity-90">Ações</p>
        </Card>
        <Card className="text-center bg-gradient-to-br from-violet-500 to-violet-700 text-white">
          <p className="text-3xl font-black">{moradores.filter((m) => m.apadrinhadoPor).length}</p>
          <p className="text-xs opacity-90">Apadrinhados</p>
        </Card>
      </div>

      <Card className="mb-6">
        <h2 className="font-bold mb-4">🗺️ Mapa da Transformação</h2>
        <div className="relative bg-gradient-to-br from-blue-100 to-emerald-100 rounded-2xl h-48 overflow-hidden">
          {marcadores.map((m, i) => (
            <div
              key={m.id}
              className="absolute w-4 h-4 rounded-full bg-red-500 border-2 border-white shadow-lg animate-pulse"
              style={{ left: `${10 + (i * 7) % 80}%`, top: `${15 + (i * 11) % 70}%` }}
              title={m.nome}
            />
          ))}
          <p className="absolute bottom-2 left-0 right-0 text-center text-xs text-gray-600">
            {marcadores.length} ações mapeadas em Fortaleza/CE
          </p>
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="font-bold mb-4">Distribuição por Área</h2>
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie data={porArea} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} label>
              {porArea.map((_, i) => <Cell key={i} fill={CORES[i % CORES.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      <Card className="mb-6">
        <h2 className="font-bold mb-4">Famílias Apadrinhadas por Mês</h2>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={apadrinhamentosMes}>
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="familias" fill="#7C3AED" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card className="mb-6">
        <h2 className="font-bold mb-4">Evolução de Voluntários</h2>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={evolucaoVoluntarios}>
            <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#2563EB" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="mb-6">
        <h2 className="font-bold mb-4">🏆 Top Voluntários</h2>
        {ranking().map((v, i) => (
          <div key={v.id} className="flex items-center gap-3 py-3 border-b last:border-0">
            <span className="text-lg font-black text-gray-300 w-6">#{i + 1}</span>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm">
              {iniciais(v.nome)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{v.nome}</p>
              <p className="text-xs text-gray-400">{v.familiasApadrinhadas || 0} famílias · {v.area}</p>
            </div>
            {i === 0 && <span className="text-xl">🥇</span>}
            {i === 1 && <span className="text-xl">🥈</span>}
            {i === 2 && <span className="text-xl">🥉</span>}
          </div>
        ))}
      </Card>

      <Card>
        <h2 className="font-bold mb-4">💬 Depoimentos</h2>
        {DEPOIMENTOS.map((d, i) => (
          <blockquote key={i} className="bg-gray-50 rounded-xl p-4 mb-3 italic text-sm">
            "{d.texto}"
            <footer className="text-xs text-gray-500 mt-2 not-italic font-semibold">— {d.autor}</footer>
          </blockquote>
        ))}
      </Card>
    </PageContainer>
  );
};

export default Impacto;
