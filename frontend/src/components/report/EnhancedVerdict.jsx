import { motion } from 'framer-motion';
import { Shield, Zap, TrendingUp } from 'lucide-react';

const verdictConfig = {
  go: {
    bg: 'from-white via-white to-emerald-50/70',
    border: 'border-emerald-200',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    label: 'GO',
    emoji: '🚀',
    color: '#10B981',
  },
  revise: {
    bg: 'from-white via-white to-amber-50/70',
    border: 'border-amber-200',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    label: 'CONDITIONAL GO',
    emoji: '🔄',
    color: '#F59E0B',
  },
  'no-go': {
    bg: 'from-white via-white to-red-50/70',
    border: 'border-red-200',
    badge: 'bg-red-50 text-red-700 border-red-200',
    label: 'NO-GO',
    emoji: '⛔',
    color: '#EF4444',
  },
};

export default function EnhancedVerdict({ verdict, score, rationale, confidence, topReasons, pivotStrategy, keySuccessFactor }) {
  const c = verdictConfig[verdict] || verdictConfig['revise'];
  const circumference = 2 * Math.PI * 58;
  const dashOffset = circumference - (score / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`relative p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${c.bg} border ${c.border} shadow-sm overflow-hidden print-avoid-break`}
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="relative z-10">
        {/* Top row: Score gauge + Verdict */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          {/* Large Score Gauge */}
          <div className="relative w-40 h-40 shrink-0">
            <svg className="w-40 h-40 -rotate-90" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="58" fill="none" stroke="#E2E8F0" strokeWidth="7" />
              <motion.circle
                cx="64" cy="64" r="58" fill="none"
                stroke={c.color}
                strokeWidth="7" strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
              {/* Subtle soft halo */}
              <motion.circle
                cx="64" cy="64" r="58" fill="none"
                stroke={c.color}
                strokeWidth="12" strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
                opacity={0.12}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span
                className="font-syne text-4xl font-bold text-slate-900 tabular-nums"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                {score}
              </motion.span>
              <span className="text-xs font-medium text-slate-500 tabular-nums">/100</span>
            </div>
          </div>

          {/* Verdict Info */}
          <div className="text-center md:text-left flex-1">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="text-[11px] font-mono font-semibold text-slate-500 tracking-widest uppercase">VERDICT</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full border font-semibold ${c.badge}`}>
                {c.label}
              </span>
            </div>
            <div className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 flex items-center gap-3 justify-center md:justify-start">
              <span>{c.emoji}</span>
              <span>{c.label}</span>
            </div>
            {confidence !== undefined && (
              <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
                <Shield className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-xs text-slate-600">
                  Confidence: <span className="text-slate-900 font-semibold tabular-nums">{confidence}%</span>
                </span>
              </div>
            )}
            <p className="text-sm text-slate-600 leading-relaxed mt-3 max-w-2xl">{rationale}</p>
          </div>
        </div>

        {/* Top 3 Reasons */}
        {topReasons && topReasons.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
            {topReasons.slice(0, 3).map((reason, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/95 border border-slate-200 shadow-sm"
              >
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center text-xs font-bold tabular-nums shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{reason}</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Key Success Factor + Pivot Strategy */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {keySuccessFactor && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200">
              <Zap className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-emerald-800 mb-0.5">Key Success Factor</div>
                <p className="text-xs text-slate-700 leading-relaxed">{keySuccessFactor}</p>
              </div>
            </div>
          )}
          {pivotStrategy && pivotStrategy !== 'N/A' && pivotStrategy !== 'No pivot needed — execute as planned.' && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
              <TrendingUp className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-amber-800 mb-0.5">Recommended Pivot</div>
                <p className="text-xs text-slate-700 leading-relaxed">{pivotStrategy}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
