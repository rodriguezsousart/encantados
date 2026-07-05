import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const ImpactChart = ({ dados }) => (
  <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
    <h3 className="font-bold text-gray-800 mb-4">Evolução do Impacto</h3>
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={dados}>
        <defs>
          <linearGradient id="gradImpacto" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#DC2626" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#DC2626" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
        <YAxis tick={{ fontSize: 11 }} />
        <Tooltip />
        <Area type="monotone" dataKey="atendimentos" stroke="#DC2626" fill="url(#gradImpacto)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);

export default ImpactChart;
