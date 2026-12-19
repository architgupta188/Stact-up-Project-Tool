import { motion } from 'framer-motion';
import { Wallet, Users, Rocket, Building2, Landmark, Star } from 'lucide-react';

const FUNDING_CONFIG = [
  { key: 'bootstrapScore', label: 'Bootstrap', icon: Wallet, color: 'bg-emerald-500', iconBg: 'bg-emerald-50 border-emerald-200', iconText: 'text-emerald-600', desc: 'Self-funded growth' },
  { key: 'angelScore', label: 'Angel Investor', icon: Users, color: 'bg-blue-500', iconBg: 'bg-blue-50 border-blue-200', iconText: 'text-blue-600', desc: 'Early-stage angels' },
  { key: 'acceleratorScore', label: 'Accelerator', icon: Rocket, color: 'bg-violet-500', iconBg: 'bg-violet-50 border-violet-200', iconText: 'text-violet-600', desc: 'YC, Techstars, etc.' },
  { key: 'vcScore', label: 'Venture Capital', icon: Building2, color: 'bg-amber-500', iconBg: 'bg-amber-50 border-amber-200', iconText: 'text-amber-600', desc: 'Institutional VC' },
  { key: 'grantScore', label: 'Government Grant', icon: Landmark, color: 'bg-teal-500', iconBg: 'bg-teal-50 border-teal-200', iconText: 'text-teal-600', desc: 'Non-dilutive funding' },
];

export default function FundingReadiness({ data }) {
  const sorted = [...FUNDING_CONFIG].sort((a, b) => {
    const aVal = data[a.key] || 0;
    const bVal = data[b.key] || 0;
    return bVal - aVal;
  });
  const bestKey = sorted[0]?.key;

  return (
    <div className="space-y-4 mt-4">
      {/* Score Bars */}
      <div className="space-y-3">
        {FUNDING_CONFIG.map(({ key, label, icon: Icon, color, iconBg, iconText, desc }, i) => {
          const score = data[key] || 0;
          const isBest = key === bestKey;

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`rounded-xl p-4 border shadow-sm ${
                isBest
                  ? 'bg-gradient-to-br from-white to-emerald-50/50 border-emerald-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${iconBg}`}>
                    <Icon className={`w-4 h-4 ${iconText}`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">{label}</span>
                      {isBest && (
                        <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                          <Star className="w-2.5 h-2.5 text-emerald-600" />
                          <span className="text-[10px] font-bold text-emerald-700">BEST FIT</span>
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-slate-500">{desc}</span>
                  </div>
                </div>
                <span className={`font-syne text-xl font-bold tabular-nums ${score >= 70 ? 'text-emerald-700' : score >= 40 ? 'text-amber-700' : 'text-red-700'}`}>
                  {score}
                </span>
              </div>
              <div className="score-bar">
                <motion.div
                  className={`score-bar-fill ${color}`}
                  initial={{ width: '0%' }}
                  animate={{ width: `${score}%` }}
                  transition={{ delay: 0.25 + i * 0.08, duration: 0.8 }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Recommendation */}
      {data.recommendation && (
        <div className="bg-emerald-50/60 border border-emerald-200 border-l-4 border-l-emerald-500 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Star className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800">
              Best Path: {data.bestPath}
            </span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{data.recommendation}</p>
        </div>
      )}
    </div>
  );
}
