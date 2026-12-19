import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Rocket, Loader2, AlertCircle, Check, Info } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useReportStore } from '../store/reportStore';
import { submitReportGeneration } from '../lib/sse';
import { INDUSTRIES, BUSINESS_MODELS, STARTUP_STAGES, BUDGETS, MVP_STATUSES } from '../types/report';

const DRAFT_KEY = 'ventureiq_startup_draft';

const EMPTY_FORM = {
  ideaName: '',
  problemStatement: '',
  targetUsers: '',
  industry: '',
  businessModel: '',
  countryRegion: '',
  stage: '',
  budget: '',
  mvpStatus: '',
  knownCompetitors: '',
};

const STEPS = [
  { id: 1, label: 'The Idea' },
  { id: 2, label: 'Context' },
  { id: 3, label: 'Review' },
];

function loadDraft() {
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    return saved ? { ...EMPTY_FORM, ...JSON.parse(saved) } : EMPTY_FORM;
  } catch {
    return EMPTY_FORM;
  }
}

export default function StartupForm() {
  const navigate = useNavigate();
  const reportStore = useReportStore();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const [form, setForm] = useState(loadDraft);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(form));
    } catch { /* ignore quota errors */ }
  }, [form]);

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
    setSubmitError('');
  };

  const validatePage1 = () => {
    const errs = {};
    if (!form.ideaName || form.ideaName.trim().length < 3) errs.ideaName = 'Idea name must be at least 3 characters';
    if (!form.problemStatement || form.problemStatement.trim().length < 50) errs.problemStatement = 'Problem statement must be at least 50 characters';
    if (!form.targetUsers || form.targetUsers.trim().length < 10) errs.targetUsers = 'Please describe your target users (at least 10 characters)';
    if (!form.industry) errs.industry = 'Please select an industry';
    if (!form.businessModel) errs.businessModel = 'Please select a business model';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validatePage2 = () => {
    const errs = {};
    if (!form.countryRegion || form.countryRegion.trim().length < 2) errs.countryRegion = 'Please enter your country or region';
    if (!form.stage) errs.stage = 'Please select your startup stage';
    if (!form.budget) errs.budget = 'Please select your budget range';
    if (!form.mvpStatus) errs.mvpStatus = 'Please select your MVP status';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validatePage1()) setStep(2);
    if (step === 2 && validatePage2()) setStep(3);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      await submitReportGeneration({
        payload: { role: 'startup', ...form },
        navigate,
        reportStore,
        onSuccessComplete: () => {
          localStorage.removeItem(DRAFT_KEY);
        },
        onValidationError: (fields) => {
          const mapped = {};
          for (const [k, msgs] of Object.entries(fields)) {
            if (Array.isArray(msgs) && msgs.length) mapped[k] = msgs[0];
          }
          setErrors(mapped);
        },
      });
    } catch (err) {
      setSubmitError(err.message || 'Failed to generate report.');
      setIsSubmitting(false);
    }
  };

  const inputClass = (field) =>
    `w-full h-11 px-3.5 py-2.5 rounded-xl bg-white border text-sm ${
      errors[field]
        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
        : 'border-slate-200 focus:ring-emerald-500/20 focus:border-emerald-500'
    } text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all`;

  const textareaClass = (field) =>
    `w-full px-3.5 py-2.5 rounded-xl bg-white border text-sm ${
      errors[field]
        ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
        : 'border-slate-200 focus:ring-emerald-500/20 focus:border-emerald-500'
    } text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all resize-none`;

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
                        ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/15'
                        : isDone
                          ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                          : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : s.id}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:inline ${
                      isActive ? 'text-slate-900 font-semibold' : isDone ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`w-10 sm:w-14 h-0.5 mx-3 rounded-full transition-colors ${isDone ? 'bg-emerald-500' : 'bg-slate-200'}`} />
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
            {/* Page 1: The Idea */}
            {step === 1 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                      <Rocket className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">
                        The Idea
                      </h2>
                      <p className="text-sm text-slate-500">Tell us about your startup concept and target audience.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      Idea Name <span className="text-red-500">*</span>
                    </label>
                    <span className="text-xs text-slate-400 tabular-nums">{form.ideaName.length}/80</span>
                  </div>
                  <input
                    className={inputClass('ideaName')}
                    placeholder="e.g. QuickDeliver — hyperlocal 15-min delivery"
                    maxLength={80}
                    value={form.ideaName}
                    onChange={e => updateField('ideaName', e.target.value)}
                  />
                  {errors.ideaName && <p className="text-xs text-red-600 font-medium">{errors.ideaName}</p>}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">
                      Problem Statement <span className="text-red-500">*</span>
                    </label>
                    <span className={`text-xs tabular-nums ${form.problemStatement.length < 50 ? 'text-amber-600 font-medium' : 'text-slate-400'}`}>
                      {form.problemStatement.length}/500 (min 50)
                    </span>
                  </div>
                  <textarea
                    className={`${textareaClass('problemStatement')} min-h-[120px]`}
                    placeholder="What problem does your idea solve? Be specific about who has this problem and why it matters. The more detail, the sharper the analysis."
                    maxLength={500}
                    value={form.problemStatement}
                    onChange={e => updateField('problemStatement', e.target.value)}
                  />
                  {errors.problemStatement && <p className="text-xs text-red-600 font-medium">{errors.problemStatement}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Target Users <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={inputClass('targetUsers')}
                    placeholder="e.g. College students in Tier-2 Indian cities aged 18–24"
                    maxLength={200}
                    value={form.targetUsers}
                    onChange={e => updateField('targetUsers', e.target.value)}
                  />
                  {errors.targetUsers && <p className="text-xs text-red-600 font-medium">{errors.targetUsers}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Industry <span className="text-red-500">*</span>
                    </label>
                    <Select value={form.industry || undefined} onValueChange={v => updateField('industry', v)}>
                      <SelectTrigger className={selectTriggerClass('industry')}>
                        <SelectValue placeholder="Select industry..." />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map(ind => (
                          <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.industry && <p className="text-xs text-red-600 font-medium">{errors.industry}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Business Model <span className="text-red-500">*</span>
                    </label>
                    <Select value={form.businessModel || undefined} onValueChange={v => updateField('businessModel', v)}>
                      <SelectTrigger className={selectTriggerClass('businessModel')}>
                        <SelectValue placeholder="Select model..." />
                      </SelectTrigger>
                      <SelectContent>
                        {BUSINESS_MODELS.map(m => (
                          <SelectItem key={m} value={m}>{m}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.businessModel && <p className="text-xs text-red-600 font-medium">{errors.businessModel}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Page 2: Context */}
            {step === 2 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">Your Context</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Help us calibrate schemes, benchmarks, and go-to-market advice.</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Country / Region <span className="text-red-500">*</span>
                  </label>
                  <input
                    className={inputClass('countryRegion')}
                    placeholder="e.g. India, Rajasthan"
                    value={form.countryRegion}
                    onChange={e => updateField('countryRegion', e.target.value)}
                  />
                  {errors.countryRegion && <p className="text-xs text-red-600 font-medium">{errors.countryRegion}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Startup Stage <span className="text-red-500">*</span>
                    </label>
                    <Select value={form.stage || undefined} onValueChange={v => updateField('stage', v)}>
                      <SelectTrigger className={selectTriggerClass('stage')}>
                        <SelectValue placeholder="Select stage..." />
                      </SelectTrigger>
                      <SelectContent>
                        {STARTUP_STAGES.map(s => (
                          <SelectItem key={s} value={s}>{s}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.stage && <p className="text-xs text-red-600 font-medium">{errors.stage}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Monthly Budget <span className="text-red-500">*</span>
                    </label>
                    <Select value={form.budget || undefined} onValueChange={v => updateField('budget', v)}>
                      <SelectTrigger className={selectTriggerClass('budget')}>
                        <SelectValue placeholder="Select budget..." />
                      </SelectTrigger>
                      <SelectContent>
                        {BUDGETS.map(b => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.budget && <p className="text-xs text-red-600 font-medium">{errors.budget}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    MVP Status <span className="text-red-500">*</span>
                  </label>
                  <Select value={form.mvpStatus || undefined} onValueChange={v => updateField('mvpStatus', v)}>
                    <SelectTrigger className={selectTriggerClass('mvpStatus')}>
                      <SelectValue placeholder="Select MVP status..." />
                    </SelectTrigger>
                    <SelectContent>
                      {MVP_STATUSES.map(m => (
                        <SelectItem key={m} value={m}>{m}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.mvpStatus && <p className="text-xs text-red-600 font-medium">{errors.mvpStatus}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-medium text-slate-700">
                    Known Competitors <span className="text-slate-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    className={`${textareaClass('knownCompetitors')} min-h-[88px]`}
                    placeholder="List any competitors or alternatives you know about..."
                    maxLength={300}
                    value={form.knownCompetitors}
                    onChange={e => updateField('knownCompetitors', e.target.value)}
                  />
                </div>
              </div>
            )}

            {/* Page 3: Review */}
            {step === 3 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">Review &amp; Submit</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Verify your details before running the AI validation pipeline.</p>
                </div>

                <div className="rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 bg-slate-50/50">
                  {[
                    { label: 'Idea Name', value: form.ideaName },
                    { label: 'Problem', value: form.problemStatement },
                    { label: 'Target Users', value: form.targetUsers },
                    { label: 'Industry', value: form.industry },
                    { label: 'Business Model', value: form.businessModel },
                    { label: 'Region', value: form.countryRegion },
                    { label: 'Stage', value: form.stage },
                    { label: 'Budget', value: form.budget },
                    { label: 'MVP Status', value: form.mvpStatus },
                    { label: 'Competitors', value: form.knownCompetitors || '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 px-4 py-3 text-sm">
                      <span className="text-slate-500 font-medium">{label}</span>
                      <span className="sm:col-span-2 text-slate-900 break-words">{value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-start gap-2.5 text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-xl p-3.5">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    Analysis takes ~60 seconds. Government scheme eligibility details should be verified on official portals.
                  </span>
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

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => step > 1 ? setStep(step - 1) : navigate('/onboard')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {step < 3 ? (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm transition-all"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Analysing...</>
              ) : (
                <><Rocket className="w-4 h-4" /> Analyse My Idea</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
