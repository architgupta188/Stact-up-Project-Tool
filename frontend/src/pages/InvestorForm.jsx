import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, TrendingUp, Loader2, AlertCircle, Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useReportStore } from '../store/reportStore';
import { submitReportGeneration } from '../lib/sse';
import { INDUSTRIES, INVESTMENT_STAGES, BUDGETS } from '../types/report';

const STEPS = [
  { id: 1, label: 'Thesis & Sectors' },
  { id: 2, label: 'Review' },
];

export default function InvestorForm() {
  const navigate = useNavigate();
  const reportStore = useReportStore();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const [form, setForm] = useState({
    preferredSectors: [],
    investmentStage: '',
    riskAppetite: '',
    budgetRange: '',
    geography: '',
    interestKeywords: '',
  });

  const toggleSector = (sector) => {
    setErrors(prev => ({ ...prev, preferredSectors: '' }));
    setForm(prev => ({
      ...prev,
      preferredSectors: prev.preferredSectors.includes(sector)
        ? prev.preferredSectors.filter(s => s !== sector)
        : prev.preferredSectors.length < 3
          ? [...prev.preferredSectors, sector]
          : prev.preferredSectors,
    }));
  };

  const validateStep1 = () => {
    const errs = {};
    if (form.preferredSectors.length === 0) errs.preferredSectors = 'Select at least 1 sector (up to 3)';
    if (!form.investmentStage) errs.investmentStage = 'Select an investment stage';
    if (!form.budgetRange) errs.budgetRange = 'Select a budget range';
    if (!form.riskAppetite) errs.riskAppetite = 'Select your risk appetite';
    if (!form.geography || form.geography.trim().length < 2) errs.geography = 'Enter a geography (at least 2 characters)';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const body = {
        role: 'investor',
        preferredSectors: form.preferredSectors,
        investmentStage: form.investmentStage,
        riskAppetite: form.riskAppetite,
        budgetRange: form.budgetRange,
        geography: form.geography.trim(),
        interestKeywords: form.interestKeywords
          ? form.interestKeywords.split(',').map(k => k.trim()).filter(Boolean).slice(0, 5)
          : [],
      };

      await submitReportGeneration({
        payload: body,
        navigate,
        reportStore,
      });
    } catch (err) {
      setSubmitError(err.message || 'Failed to generate investor report.');
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full h-11 px-3.5 py-2.5 rounded-xl bg-white border text-sm ${
      errors[field]
        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
        : 'border-slate-200 focus:ring-emerald-500/20 focus:border-emerald-500'
    } text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all`;

  const selectTriggerClass = (field) =>
    errors[field]
      ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
      : '';

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Step Progress Indicator */}
        <div className="flex items-center justify-center mb-8">
          {STEPS.map((s, idx) => {
            const isActive = s.id === step;
            const isDone = s.id < step;
            return (
              <div key={s.id} className="flex items-center">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white ring-4 ring-blue-500/15'
                        : isDone
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : s.id}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:inline ${
                      isActive ? 'text-slate-900 font-semibold' : isDone ? 'text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`w-12 sm:w-16 h-0.5 mx-3 rounded-full transition-colors ${isDone ? 'bg-blue-600' : 'bg-slate-200'}`} />
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.25 }}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            {step === 1 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                    Upcoming Feature · Beta Testing
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                      <TrendingUp className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">
                        Investment Profile
                      </h2>
                      <p className="text-sm text-slate-500">Define your sector thesis, ticket size, and risk mandate.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      Preferred Sectors (up to 3) <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-slate-400 tabular-nums">{form.preferredSectors.length}/3 selected</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {INDUSTRIES.map(ind => {
                      const active = form.preferredSectors.includes(ind);
                      return (
                        <button
                          type="button"
                          key={ind}
                          onClick={() => toggleSector(ind)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                            active
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-slate-900'
                          }`}
                        >
                          {ind}
                        </button>
                      );
                    })}
                  </div>
                  {errors.preferredSectors && <p className="text-xs text-red-600 font-medium">{errors.preferredSectors}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Investment Stage <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={form.investmentStage || undefined}
                      onValueChange={v => {
                        setForm(p => ({ ...p, investmentStage: v }));
                        setErrors(p => ({ ...p, investmentStage: '' }));
                      }}
                    >
                      <SelectTrigger className={selectTriggerClass('investmentStage')}>
                        <SelectValue placeholder="Select stage..." />
                      </SelectTrigger>
                      <SelectContent>
                        {INVESTMENT_STAGES.map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.investmentStage && <p className="text-xs text-red-600 font-medium">{errors.investmentStage}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Budget Range <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={form.budgetRange || undefined}
                      onValueChange={v => {
                        setForm(p => ({ ...p, budgetRange: v }));
                        setErrors(p => ({ ...p, budgetRange: '' }));
                      }}
                    >
                      <SelectTrigger className={selectTriggerClass('budgetRange')}>
                        <SelectValue placeholder="Select range..." />
                      </SelectTrigger>
                      <SelectContent>
                        {BUDGETS.map(b => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.budgetRange && <p className="text-xs text-red-600 font-medium">{errors.budgetRange}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Risk Appetite <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['low', 'medium', 'high'].map(r => {
                      const active = form.riskAppetite === r;
                      return (
                        <button
                          type="button"
                          key={r}
                          onClick={() => {
                            setForm(p => ({ ...p, riskAppetite: r }));
                            setErrors(p => ({ ...p, riskAppetite: '' }));
                          }}
                          className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all ${
                            active
                              ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-slate-900'
                          }`}
                        >
                          {r === 'low' ? '🛡️ Conservative' : r === 'medium' ? '⚖️ Moderate' : '🚀 Aggressive'}
                        </button>
                      );
                    })}
                  </div>
                  {errors.riskAppetite && <p className="text-xs text-red-600 font-medium">{errors.riskAppetite}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Geography <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={inputClass('geography')}
                    placeholder="e.g. India, Southeast Asia"
                    value={form.geography}
                    onChange={e => {
                      setForm(p => ({ ...p, geography: e.target.value }));
                      setErrors(p => ({ ...p, geography: '' }));
                    }}
                  />
                  {errors.geography && <p className="text-xs text-red-600 font-medium">{errors.geography}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Interest Keywords <span className="text-slate-400 font-normal">(optional, comma-separated)</span>
                  </label>
                  <input
                    className={inputClass('interestKeywords')}
                    placeholder="e.g. AI, sustainability, B2B"
                    value={form.interestKeywords}
                    onChange={e => setForm(p => ({ ...p, interestKeywords: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">Review &amp; Submit</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Confirm your thesis parameters to generate market intelligence.</p>
                </div>

                <div className="rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 bg-slate-50/50">
                  {[
                    { label: 'Sectors', value: form.preferredSectors.join(', ') || '—' },
                    { label: 'Stage', value: form.investmentStage || '—' },
                    { label: 'Risk Appetite', value: form.riskAppetite || '—', capitalize: true },
                    { label: 'Budget Range', value: form.budgetRange || '—' },
                    { label: 'Geography', value: form.geography || '—' },
                    { label: 'Keywords', value: form.interestKeywords || '—' },
                  ].map(({ label, value, capitalize }) => (
                    <div key={label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 text-sm">
                      <span className="text-slate-500 font-medium">{label}</span>
                      <span className={`sm:col-span-2 text-slate-900 break-words ${capitalize ? 'capitalize' : ''}`}>{value}</span>
                    </div>
                  ))}
                </div>

                {submitError && (
                  <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => step > 1 ? setStep(1) : navigate('/onboard')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {step < 2 ? (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-sm transition-all"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Analysing...</>
              ) : (
                <><TrendingUp className="w-4 h-4" /> Discover Opportunities</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
