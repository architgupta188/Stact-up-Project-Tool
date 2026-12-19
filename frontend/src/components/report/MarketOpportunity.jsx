import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

function getScoreColor(score) {
  if (score >= 75) return 'text-emerald-700';
  if (score >= 50) return 'text-blue-700';
  if (score >= 25) return 'text-amber-700';
  return 'text-red-700';
}

export default function MarketOpportunity({ data }) {
  const metrics = [
    {
      label: 'TAM',
      sublabel: 'Total Addressable Market',
      value: data.tamEstimate,
      cagr: data.tamCagr,
      color: 'from-white to-emerald-50/70 border-emerald-200',
      badge: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    },
    {
      label: 'SAM',
      sublabel: 'Serviceable Addressable Market',
      value: data.samEstimate,
      cagr: data.samCagr,
      color: 'from-white to-blue-50/70 border-blue-200',
      badge: 'bg-blue-50 text-blue-700 border border-blue-200',
    },
    {
      label: 'SOM',
      sublabel: 'Serviceable Obtainable Market',
      value: data.somEstimate,
      cagr: data.somCagr,
      color: 'from-white to-violet-50/70 border-violet-200',
      badge: 'bg-violet-50 text-violet-700 border border-violet-200',
    },
  ];

  return (
    <div className="space-y-4 mt-4">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {metrics.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-5 rounded-xl bg-gradient-to-br ${metric.color} border shadow-sm`}
          >
            <div className="text-[11px] font-mono font-medium text-slate-500 mb-1">{metric.sublabel}</div>
            <div className="font-syne text-2xl font-bold text-slate-900 tabular-nums mb-2">{metric.value || '—'}</div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${metric.badge}`}>
                {metric.label}
              </span>
              {metric.cagr && (
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-xs text-emerald-700 font-semibold tabular-nums">{metric.cagr} CAGR</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Opportunity Score */}
      {data.opportunityScore !== undefined && data.opportunityScore !== null && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono font-semibold text-slate-500 tracking-wider">OPPORTUNITY SCORE</div>
            <div className="text-sm text-slate-600 mt-0.5">Overall market attractiveness assessment</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="score-bar w-36">
              <motion.div
                className={`score-bar-fill ${data.opportunityScore >= 70 ? 'bg-emerald-500' : data.opportunityScore >= 40 ? 'bg-amber-500' : 'bg-red-500'}`}
                initial={{ width: '0%' }}
                animate={{ width: `${data.opportunityScore}%` }}
                transition={{ delay: 0.5, duration: 0.8 }}
              />
            </div>
            <span className={`font-syne text-2xl font-bold tabular-nums ${getScoreColor(data.opportunityScore)}`}>
              {data.opportunityScore}
            </span>
          </div>
        </div>
      )}

      {/* Narrative */}
      {data.narrative && (
        <p className="text-sm leading-7 whitespace-pre-line text-slate-600">{data.narrative}</p>
      )}
    </div>
  );
}
