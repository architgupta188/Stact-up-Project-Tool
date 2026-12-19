import { motion } from 'framer-motion';
import { DollarSign, Star } from 'lucide-react';

function getBarWidth(value) {
  return `${(value / 10) * 100}%`;
}

function getBarColor(value) {
  if (value >= 8) return 'bg-emerald-500';
  if (value >= 6) return 'bg-blue-500';
  if (value >= 4) return 'bg-amber-500';
  return 'bg-red-500';
}

export default function MonetizationAnalysis({ data }) {
  // Sort by recommendation score
  const sortedModels = [...data.models].sort((a, b) => b.recommendationScore - a.recommendationScore);
  const bestModel = sortedModels[0];

  return (
    <div className="space-y-4 mt-4">
      {/* Model Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {sortedModels.map((model, i) => {
          const isBest = model.model === bestModel?.model;
          return (
            <motion.div
              key={model.model}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`rounded-xl p-4 relative border shadow-sm ${
                isBest
                  ? 'bg-gradient-to-br from-white to-emerald-50/50 border-emerald-300'
                  : 'bg-white border-slate-200'
              }`}
            >
              {isBest && (
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200">
                  <Star className="w-3 h-3 text-emerald-600" />
                  <span className="text-[10px] font-semibold text-emerald-700">RECOMMENDED</span>
                </div>
              )}

              <div className="flex items-center gap-2.5 mb-3 pr-24">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                </div>
                <h4 className="font-semibold text-sm text-slate-900">{model.model}</h4>
              </div>

              <div className="space-y-2.5">
                {[
                  { label: 'Revenue Potential', value: model.revenuePotential },
                  { label: 'Ease of Execution', value: model.easeOfExecution },
                  { label: 'Scalability', value: model.scalability },
                ].map(metric => (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] text-slate-500 font-medium">{metric.label}</span>
                      <span className="text-[11px] font-semibold text-slate-800 tabular-nums">{metric.value}/10</span>
                    </div>
                    <div className="score-bar">
                      <motion.div
                        className={`score-bar-fill ${getBarColor(metric.value)}`}
                        initial={{ width: '0%' }}
                        animate={{ width: getBarWidth(metric.value) }}
                        transition={{ delay: 0.4 + i * 0.1, duration: 0.6 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-medium text-slate-500">Recommendation Score</span>
                <span className={`font-syne text-lg font-bold tabular-nums ${model.recommendationScore >= 7 ? 'text-emerald-700' : model.recommendationScore >= 4 ? 'text-amber-700' : 'text-red-700'}`}>
                  {model.recommendationScore}/10
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2 leading-relaxed">{model.notes}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Best Path Recommendation */}
      {data.bestPath && (
        <div className="bg-emerald-50/60 border border-emerald-200 border-l-4 border-l-emerald-500 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <Star className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-semibold text-emerald-800">Recommended Monetization Path</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{data.bestPath}</p>
        </div>
      )}
    </div>
  );
}
