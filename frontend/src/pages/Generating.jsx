import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Loader2, Check, Sparkles, AlertTriangle, ArrowLeft } from 'lucide-react';
import { useReportStore } from '../store/reportStore';

const PIPELINE_STEPS = [
  { label: 'Classifying your idea...', emoji: '🏷️' },
  { label: 'Researching market trends...', emoji: '📈' },
  { label: 'Scanning government schemes...', emoji: '🏛️' },
  { label: 'Evaluating competition...', emoji: '🔍' },
  { label: 'Calculating validation score...', emoji: '📊' },
  { label: 'Writing your full report...', emoji: '📝' },
];

export default function Generating() {
  const navigate = useNavigate();
  const { currentReportId, generationStatus, pipelineStep, pipelineLabel, errorMessage, reset } = useReportStore();
  const [simulatedStep, setSimulatedStep] = useState(0);
  const [dots, setDots] = useState('');

  const activeStep = Math.max(simulatedStep, Math.max(0, pipelineStep - 1));

  // Animate dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Advance simulated step smoothly while generating
  useEffect(() => {
    if (generationStatus !== 'generating') return;
    const timer = setTimeout(() => {
      setSimulatedStep(prev => Math.min(Math.max(prev, Math.max(0, pipelineStep - 1)) + 1, PIPELINE_STEPS.length - 1));
    }, 8000);
    return () => clearTimeout(timer);
  }, [pipelineStep, simulatedStep, generationStatus]);

  // Navigate on completion
  useEffect(() => {
    if (generationStatus === 'complete' && currentReportId) {
      const t = setTimeout(() => navigate(`/report/${currentReportId}`, { replace: true }), 600);
      return () => clearTimeout(t);
    }
    if (generationStatus === 'idle') {
      navigate('/onboard', { replace: true });
    }
  }, [generationStatus, currentReportId, navigate]);

  const progressPct = Math.min(((activeStep + 1) / PIPELINE_STEPS.length) * 100, 100);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Subtle light glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-emerald-500/[0.06] blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-lg w-full">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
        >
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl border mb-4 ${
              generationStatus === 'error'
                ? 'bg-red-50 border-red-200 text-red-600'
                : 'bg-emerald-50 border-emerald-200 text-emerald-600'
            }`}>
              {generationStatus === 'error' ? (
                <AlertTriangle className="w-7 h-7" />
              ) : (
                <Sparkles className="w-7 h-7 animate-spin-slow" />
              )}
            </div>
            <h1 className="font-syne text-2xl sm:text-3xl font-bold text-slate-900 mb-1.5">
              {generationStatus === 'error' ? 'Analysis Interrupted' : 'Generating Your Report'}
            </h1>
            <p className="text-sm text-slate-500">
              {generationStatus === 'error'
                ? 'We hit an issue running the AI pipeline.'
                : `${pipelineLabel || 'This usually takes 30–60 seconds'}${dots}`}
            </p>
          </div>

          {generationStatus === 'error' ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl p-5 bg-red-50 border border-red-200 text-center space-y-4"
            >
              <p className="text-sm text-red-700 font-medium">
                {errorMessage || 'Something went wrong while generating your report.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  onClick={() => { reset(); navigate(-1); }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" /> Edit &amp; Retry
                </button>
                <button
                  onClick={() => { reset(); navigate('/onboard'); }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  Role Selection
                </button>
              </div>
            </motion.div>
          ) : (
            <>
              <div className="space-y-2.5">
                {PIPELINE_STEPS.map((step, i) => {
                  const isActive = i === activeStep;
                  const isDone = i < activeStep;
                  const label = isActive && pipelineLabel ? pipelineLabel : step.label;

                  return (
                    <motion.div
                      key={step.label}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: isDone || isActive ? 1 : 0.45, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      className={`flex items-center gap-3.5 px-4 py-3 rounded-xl border transition-all duration-300 ${
                        isActive
                          ? 'bg-emerald-50 border-emerald-200 shadow-xs'
                          : isDone
                            ? 'bg-white border-slate-200'
                            : 'bg-slate-50/70 border-slate-100'
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isDone
                            ? 'bg-emerald-600 text-white'
                            : isActive
                              ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              : 'bg-white border border-slate-200 text-slate-500'
                        }`}
                      >
                        {isDone ? (
                          <Check className="w-4 h-4" />
                        ) : isActive ? (
                          <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
                        ) : (
                          <span className="text-sm">{step.emoji}</span>
                        )}
                      </div>

                      <span
                        className={`text-sm font-medium transition-colors flex-1 ${
                          isActive
                            ? 'text-emerald-900 font-semibold'
                            : isDone
                              ? 'text-slate-700'
                              : 'text-slate-400'
                        }`}
                      >
                        {label}
                      </span>

                      {isDone && (
                        <span className="text-[11px] font-medium text-emerald-600">Done</span>
                      )}
                      {isActive && (
                        <span className="text-[11px] font-medium text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                          Running
                        </span>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Progress bar */}
              <div className="mt-7 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>Pipeline progress</span>
                  <span className="font-mono font-semibold text-slate-700 tabular-nums">
                    {Math.round(progressPct)}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/60">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
