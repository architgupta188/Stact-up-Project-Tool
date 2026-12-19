import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

function getGradeColor(grade) {
  const g = grade?.replace(/[+-]/g, '').toUpperCase();
  if (g === 'A') return 'text-emerald-700 bg-emerald-50 border border-emerald-200';
  if (g === 'B') return 'text-blue-700 bg-blue-50 border border-blue-200';
  if (g === 'C') return 'text-amber-700 bg-amber-50 border border-amber-200';
  if (g === 'D') return 'text-orange-700 bg-orange-50 border border-orange-200';
  return 'text-red-700 bg-red-50 border border-red-200';
}

const GRADE_ITEMS = [
  { key: 'marketGrade', label: 'Market' },
  { key: 'timingGrade', label: 'Timing' },
  { key: 'moatGrade', label: 'Moat' },
  { key: 'scalabilityGrade', label: 'Scalability' },
  { key: 'founderMarketFitGrade', label: 'Founder-Market Fit' },
];

export default function YCAssessment({ data }) {
  const overallColor = getGradeColor(data.overallGrade);

  return (
    <div className="mt-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-white via-white to-amber-50/40 border border-slate-200 rounded-2xl p-6 shadow-sm"
      >
        {/* Header with Overall Grade */}
        <div className="flex items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="font-syne font-bold text-lg text-slate-900">YC-Style Investor Review</h4>
              <p className="text-xs text-slate-500">Assessment from the perspective of a YC partner</p>
            </div>
          </div>
          <div className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${overallColor}`}>
            <span className="font-syne text-2xl font-bold">{data.overallGrade}</span>
          </div>
        </div>

        {/* Grade Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {GRADE_ITEMS.map(({ key, label }, i) => {
            const grade = data[key];
            const color = getGradeColor(grade);
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.08 }}
                className="text-center"
              >
                <div className={`w-full aspect-square rounded-xl flex items-center justify-center ${color} mb-2`}>
                  <span className="font-syne text-xl font-bold">{grade}</span>
                </div>
                <span className="text-[11px] text-slate-600 font-medium">{label}</span>
              </motion.div>
            );
          })}
        </div>

        {/* Assessment Paragraph */}
        {data.assessmentParagraph && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-amber-700">💬 Investor Assessment</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed italic">
              "{data.assessmentParagraph}"
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
