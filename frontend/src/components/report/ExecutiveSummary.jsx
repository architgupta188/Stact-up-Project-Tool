import { motion } from 'framer-motion';
import { TrendingUp, Zap, Shield, Target, AlertTriangle, ArrowRight, Lightbulb } from 'lucide-react';

function getGradeStyle(grade) {
  const g = grade?.replace(/[+-]/g, '').toUpperCase();
  if (g === 'A') return { text: 'text-emerald-700', card: 'bg-emerald-50/60 border-emerald-200' };
  if (g === 'B') return { text: 'text-blue-700', card: 'bg-blue-50/60 border-blue-200' };
  if (g === 'C') return { text: 'text-amber-700', card: 'bg-amber-50/60 border-amber-200' };
  if (g === 'D') return { text: 'text-orange-700', card: 'bg-orange-50/60 border-orange-200' };
  return { text: 'text-red-700', card: 'bg-red-50/60 border-red-200' };
}

function getScoreColor(score) {
  if (score >= 75) return 'bg-emerald-500';
  if (score >= 50) return 'bg-blue-500';
  if (score >= 25) return 'bg-amber-500';
  return 'bg-red-500';
}

function getScoreBadge(score) {
  if (score >= 80) return { text: 'Excellent', color: 'text-emerald-700' };
  if (score >= 60) return { text: 'Good', color: 'text-blue-700' };
  if (score >= 40) return { text: 'Fair', color: 'text-amber-700' };
  if (score >= 20) return { text: 'Weak', color: 'text-orange-700' };
  return { text: 'Critical', color: 'text-red-700' };
}

const METRIC_CONFIG = [
  { key: 'investmentReadiness', label: 'Investment Readiness', icon: Shield },
  { key: 'marketPotential', label: 'Market Potential', icon: TrendingUp },
  { key: 'executionFeasibility', label: 'Execution Feasibility', icon: Zap },
  { key: 'fundingPotential', label: 'Funding Potential', icon: Target },
  { key: 'competitionRisk', label: 'Competition Risk', icon: AlertTriangle },
];

export default function ExecutiveSummary({ summary }) {
  const gradeStyle = getGradeStyle(summary.overallGrade);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-4 print-avoid-break"
    >
      {/* Overall Grade + Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Large Grade Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={`rounded-xl p-4 flex flex-col items-center justify-center border shadow-sm ${gradeStyle.card}`}
        >
          <div className="text-[11px] font-mono font-semibold text-slate-500 mb-1">OVERALL</div>
          <div className={`font-syne text-3xl font-bold ${gradeStyle.text}`}>
            {summary.overallGrade}
          </div>
          <div className="text-xs text-slate-500 mt-1">Grade</div>
        </motion.div>

        {/* Metric Cards */}
        {METRIC_CONFIG.map(({ key, label, icon: Icon }, i) => {
          const value = summary[key];
          const badge = getScoreBadge(value);
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.08 }}
              className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm"
            >
              <div className="flex items-center gap-1.5 mb-2">
                <Icon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider leading-tight">{label}</span>
              </div>
              <div className="font-syne text-2xl font-bold text-slate-900 tabular-nums">{value}</div>
              <div className="score-bar mt-2">
                <motion.div
                  className={`score-bar-fill ${getScoreColor(value)}`}
                  initial={{ width: '0%' }}
                  animate={{ width: `${value}%` }}
                  transition={{ delay: 0.45 + i * 0.08, duration: 0.8 }}
                />
              </div>
              <div className={`text-[11px] mt-1.5 font-semibold ${badge.color}`}>{badge.text}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Insight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {summary.biggestOpportunity && (
          <div className="glass-card-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <span className="text-xs font-semibold text-emerald-700">Biggest Opportunity</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{summary.biggestOpportunity}</p>
          </div>
        )}
        {summary.biggestRisk && (
          <div className="glass-card-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-red-50 border border-red-200 flex items-center justify-center">
                <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              </div>
              <span className="text-xs font-semibold text-red-700">Biggest Risk</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{summary.biggestRisk}</p>
          </div>
        )}
        {summary.recommendedNextStep && (
          <div className="glass-card-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-blue-50 border border-blue-200 flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
              </div>
              <span className="text-xs font-semibold text-blue-700">Next Step</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{summary.recommendedNextStep}</p>
          </div>
        )}
        {summary.suggestedPivot && summary.suggestedPivot !== 'N/A' && (
          <div className="glass-card-hover p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-md bg-violet-50 border border-violet-200 flex items-center justify-center">
                <Lightbulb className="w-3.5 h-3.5 text-violet-600" />
              </div>
              <span className="text-xs font-semibold text-violet-700">Suggested Pivot</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{summary.suggestedPivot}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
