import { motion } from 'framer-motion';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Radar, ResponsiveContainer, Tooltip
} from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

const BENCHMARK = 6; // "Average startup" benchmark line

function RadarTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-lg text-xs">
        <p className="font-semibold text-slate-900 mb-1">{data.dimension}</p>
        <p className="text-emerald-700 font-medium tabular-nums">Score: {data.score}/10</p>
        <p className="text-slate-500 tabular-nums">Benchmark: {data.benchmark}/10</p>
      </div>
    );
  }
  return null;
}

export default function RadarChartSection({ scores }) {
  const entries = Object.entries(scores);

  const radarData = entries.map(([key, val]) => {
    const spaced = key.replace(/([A-Z])/g, ' $1').trim();
    return {
      dimension: spaced.charAt(0).toUpperCase() + spaced.slice(1),
      score: val.score || 0,
      benchmark: BENCHMARK,
      fullMark: 10,
    };
  });

  // Find strongest and weakest
  const sorted = [...entries].sort((a, b) => b[1].score - a[1].score);
  const strongest = sorted[0];
  const weakest = sorted[sorted.length - 1];

  return (
    <div className="mt-4">
      {/* Chart - 2x size */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="h-[460px] bg-slate-50/70 border border-slate-200 rounded-xl p-4"
      >
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="74%">
            <PolarGrid stroke="#E2E8F0" strokeDasharray="3 3" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fontSize: 11, fill: '#475569', fontWeight: 500 }}
            />
            <PolarRadiusAxis
              angle={30}
              domain={[0, 10]}
              tick={{ fontSize: 10, fill: '#64748B' }}
              axisLine={false}
            />
            {/* Benchmark area */}
            <Radar
              name="Benchmark"
              dataKey="benchmark"
              stroke="#94A3B8"
              fill="#94A3B8"
              fillOpacity={0.08}
              strokeWidth={1.5}
              strokeDasharray="4 4"
            />
            {/* Actual scores */}
            <Radar
              name="Score"
              dataKey="score"
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.18}
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#10B981', stroke: '#FFFFFF', strokeWidth: 1.5 }}
            />
            <Tooltip content={<RadarTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Strongest & Weakest Callouts */}
      {strongest && weakest && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div>
              <div className="text-xs font-semibold text-emerald-700 mb-0.5">Strongest Dimension</div>
              <div className="text-sm font-semibold text-slate-900 capitalize">{strongest[0].replace(/([A-Z])/g, ' $1')}</div>
              <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                <span className="font-semibold text-slate-900 tabular-nums">{strongest[1].score}/10</span> — {strongest[1].rationale}
              </div>
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center shrink-0">
              <TrendingDown className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <div className="text-xs font-semibold text-red-700 mb-0.5">Weakest Dimension</div>
              <div className="text-sm font-semibold text-slate-900 capitalize">{weakest[0].replace(/([A-Z])/g, ' $1')}</div>
              <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                <span className="font-semibold text-slate-900 tabular-nums">{weakest[1].score}/10</span> — {weakest[1].rationale}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
