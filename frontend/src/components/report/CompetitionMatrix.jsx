import { motion } from 'framer-motion';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, Label
} from 'recharts';

const COLORS = {
  startup: '#10B981',
  high: '#EF4444',
  medium: '#F59E0B',
  low: '#3B82F6',
};

function CompetitionTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-lg text-xs">
        <p className="font-semibold text-slate-900 mb-1">{data.name}</p>
        <p className="text-slate-600 tabular-nums">Market Integration: {data.x}/10</p>
        <p className="text-slate-600 tabular-nums">Differentiation: {data.y}/10</p>
        {!data.isStartup && (
          <p className={`mt-1 font-semibold capitalize ${data.threat === 'high' ? 'text-red-700' : data.threat === 'medium' ? 'text-amber-700' : 'text-blue-700'}`}>
            {data.threat} threat
          </p>
        )}
      </div>
    );
  }
  return null;
}

export default function CompetitionMatrix({ competitors, startupName }) {
  // Filter competitors that have positioning data
  const positioned = competitors.filter(c => c.marketIntegration && c.productDifferentiation);

  if (positioned.length === 0) return null;

  // Create scatter data: competitors + startup idea
  const scatterData = [
    ...positioned.map(c => ({
      x: c.marketIntegration,
      y: c.productDifferentiation,
      name: c.name,
      threat: c.threat,
      isStartup: false,
    })),
    {
      x: 3, // Startup is typically low market integration (new entrant)
      y: 7, // But aims for high differentiation
      name: startupName,
      threat: 'startup',
      isStartup: true,
    },
  ];

  const getColor = (entry) => {
    if (entry.isStartup) return COLORS.startup;
    return COLORS[entry.threat] || COLORS.medium;
  };

  return (
    <div className="mt-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="h-[380px] bg-white border border-slate-200 rounded-xl p-4"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 30, bottom: 30, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              type="number"
              dataKey="x"
              domain={[0, 10]}
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={{ stroke: '#CBD5E1' }}
              tickLine={{ stroke: '#CBD5E1' }}
              tickCount={6}
            >
              <Label value="Market Integration →" position="bottom" offset={10} style={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
            </XAxis>
            <YAxis
              type="number"
              dataKey="y"
              domain={[0, 10]}
              tick={{ fontSize: 11, fill: '#64748B' }}
              axisLine={{ stroke: '#CBD5E1' }}
              tickLine={{ stroke: '#CBD5E1' }}
              tickCount={6}
            >
              <Label value="Product Differentiation →" angle={-90} position="left" offset={0} style={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
            </YAxis>
            <Tooltip content={<CompetitionTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#CBD5E1' }} />
            <Scatter data={scatterData} nameKey="name">
              {scatterData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={getColor(entry)}
                  r={entry.isStartup ? 10 : 7}
                  stroke="#FFFFFF"
                  strokeWidth={entry.isStartup ? 2.5 : 1.5}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-5 mt-3">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-emerald-500 border-2 border-white ring-1 ring-emerald-500" />
          <span className="text-xs font-medium text-slate-700">{startupName} (You)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="text-xs text-slate-600">High Threat</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-xs text-slate-600">Medium Threat</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span className="text-xs text-slate-600">Low Threat</span>
        </div>
      </div>

      {/* Gap identification */}
      <div className="mt-4 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
        <div className="text-xs font-semibold text-emerald-800 mb-1">💡 Market Gap</div>
        <p className="text-xs text-slate-700 leading-relaxed">
          The upper-left quadrant (high differentiation, low market integration) represents your opportunity zone —
          unique products that haven't yet been deeply integrated into the market ecosystem.
        </p>
      </div>
    </div>
  );
}
