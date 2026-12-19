import { motion } from 'framer-motion';
import { AlertTriangle, Shield } from 'lucide-react';

const SEVERITY_CONFIG = {
  high: { bg: 'bg-red-50 border-red-200', borderLeft: 'border-l-red-500', text: 'text-red-700' },
  medium: { bg: 'bg-amber-50 border-amber-200', borderLeft: 'border-l-amber-500', text: 'text-amber-700' },
  low: { bg: 'bg-emerald-50 border-emerald-200', borderLeft: 'border-l-emerald-500', text: 'text-emerald-700' },
};

const LEVEL_LABELS = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export default function RisksMitigation({ risks }) {
  return (
    <div className="space-y-3 mt-4">
      {risks.map((risk, i) => {
        const config = SEVERITY_CONFIG[risk.severity] || SEVERITY_CONFIG.medium;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`bg-white border border-slate-200 border-l-4 ${config.borderLeft} rounded-xl p-4 shadow-sm`}
          >
            <div className="flex flex-col sm:flex-row sm:items-start gap-3">
              {/* Risk Info */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${config.bg} ${config.text}`}>
                    {(risk.severity || 'medium').toUpperCase()}
                  </span>
                  <h4 className="text-sm font-semibold text-slate-900">{risk.risk}</h4>
                </div>

                {/* Probability & Impact badges */}
                <div className="flex flex-wrap gap-4 mb-3">
                  {risk.probability && (
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-[11px] text-slate-500">Probability:</span>
                      <span className={`text-[11px] font-semibold ${SEVERITY_CONFIG[risk.probability]?.text || 'text-slate-600'}`}>
                        {LEVEL_LABELS[risk.probability] || risk.probability}
                      </span>
                    </div>
                  )}
                  {risk.impact && (
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-slate-400" />
                      <span className="text-[11px] text-slate-500">Impact:</span>
                      <span className={`text-[11px] font-semibold ${SEVERITY_CONFIG[risk.impact]?.text || 'text-slate-600'}`}>
                        {LEVEL_LABELS[risk.impact] || risk.impact}
                      </span>
                    </div>
                  )}
                </div>

                {/* Mitigation */}
                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <span className="text-xs mt-0.5">💡</span>
                  <div>
                    <span className="text-[11px] font-semibold text-emerald-700">Mitigation Plan</span>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{risk.mitigation}</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
