import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, GraduationCap, Loader2, AlertCircle, Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useReportStore } from '../store/reportStore';
import { submitReportGeneration } from '../lib/sse';
import { INDUSTRIES, STUDENT_INTERESTS, STUDENT_SKILLS, STUDENT_BUDGETS } from '../types/report';

const STEPS = [
  { id: 1, label: 'Skills & Goals' },
  { id: 2, label: 'Review' },
];

export default function StudentForm() {
  const navigate = useNavigate();
  const reportStore = useReportStore();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const [form, setForm] = useState({
    interests: [],
    skills: [],
    preferredDomain: '',
    budget: '',
    intent: '',
  });

  const toggleItem = (list, item) => {
    setErrors(prev => ({ ...prev, [list]: '' }));
    setForm(prev => ({
      ...prev,
      [list]: prev[list].includes(item)
        ? prev[list].filter(i => i !== item)
        : [...prev[list], item],
    }));
  };

  const validateStep1 = () => {
    const errs = {};
    if (form.interests.length === 0) errs.interests = 'Select at least 1 interest';
    if (form.skills.length === 0) errs.skills = 'Select at least 1 skill';
    if (!form.preferredDomain) errs.preferredDomain = 'Select a preferred domain';
    if (!form.budget) errs.budget = 'Select a budget';
    if (!form.intent) errs.intent = 'Select your intent';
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
      await submitReportGeneration({
        payload: { role: 'student', ...form },
        navigate,
        reportStore,
      });
    } catch (err) {
      setSubmitError(err.message || 'Failed to generate student report.');
      setIsSubmitting(false);
    }
  };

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
                        ? 'bg-purple-600 text-white ring-4 ring-purple-500/15'
                        : isDone
                          ? 'bg-purple-100 text-purple-700 border border-purple-200'
                          : 'bg-white border border-slate-200 text-slate-400'
                    }`}
                  >
                    {isDone ? <Check className="w-4 h-4" /> : s.id}
                  </div>
                  <span
                    className={`text-xs font-medium hidden sm:inline ${
                      isActive ? 'text-slate-900 font-semibold' : isDone ? 'text-purple-700' : 'text-slate-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < STEPS.length - 1 && (
                  <div className={`w-12 sm:w-16 h-0.5 mx-3 rounded-full transition-colors ${isDone ? 'bg-purple-600' : 'bg-slate-200'}`} />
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
                    <div className="w-9 h-9 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600">
                      <GraduationCap className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">
                        Your Profile
                      </h2>
                      <p className="text-sm text-slate-500">Tell us about your interests, strengths, and career goals.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Interests <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {STUDENT_INTERESTS.map(int => {
                      const active = form.interests.includes(int);
                      return (
                        <button
                          type="button"
                          key={int}
                          onClick={() => toggleItem('interests', int)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                            active
                              ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-purple-300 hover:text-slate-900'
                          }`}
                        >
                          {int}
                        </button>
                      );
                    })}
                  </div>
                  {errors.interests && <p className="text-xs text-red-600 font-medium">{errors.interests}</p>}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    Skills <span className="text-red-500">*</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {STUDENT_SKILLS.map(skill => {
                      const active = form.skills.includes(skill);
                      return (
                        <button
                          type="button"
                          key={skill}
                          onClick={() => toggleItem('skills', skill)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                            active
                              ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-purple-300 hover:text-slate-900'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
                  </div>
                  {errors.skills && <p className="text-xs text-red-600 font-medium">{errors.skills}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Preferred Domain <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={form.preferredDomain || undefined}
                      onValueChange={v => {
                        setForm(p => ({ ...p, preferredDomain: v }));
                        setErrors(p => ({ ...p, preferredDomain: '' }));
                      }}
                    >
                      <SelectTrigger className={selectTriggerClass('preferredDomain')}>
                        <SelectValue placeholder="Select domain..." />
                      </SelectTrigger>
                      <SelectContent>
                        {INDUSTRIES.map(ind => (
                          <SelectItem key={ind} value={ind}>{ind}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.preferredDomain && <p className="text-xs text-red-600 font-medium">{errors.preferredDomain}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-sm font-medium text-slate-700">
                      Budget <span className="text-red-500">*</span>
                    </label>
                    <Select
                      value={form.budget || undefined}
                      onValueChange={v => {
                        setForm(p => ({ ...p, budget: v }));
                        setErrors(p => ({ ...p, budget: '' }));
                      }}
                    >
                      <SelectTrigger className={selectTriggerClass('budget')}>
                        <SelectValue placeholder="Select budget..." />
                      </SelectTrigger>
                      <SelectContent>
                        {STUDENT_BUDGETS.map(b => (
                          <SelectItem key={b} value={b}>{b}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {errors.budget && <p className="text-xs text-red-600 font-medium">{errors.budget}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">
                    What&apos;s your intent? <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { id: 'build', emoji: '🛠️', label: 'Build a startup' },
                      { id: 'join', emoji: '🤝', label: 'Join a startup' },
                      { id: 'explore', emoji: '🔍', label: 'Just exploring' },
                    ].map(opt => {
                      const active = form.intent === opt.id;
                      return (
                        <button
                          type="button"
                          key={opt.id}
                          onClick={() => {
                            setForm(p => ({ ...p, intent: opt.id }));
                            setErrors(p => ({ ...p, intent: '' }));
                          }}
                          className={`p-3.5 rounded-xl text-center text-sm font-medium border transition-all ${
                            active
                              ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-purple-300 hover:text-slate-900'
                          }`}
                        >
                          <div className="text-xl mb-1">{opt.emoji}</div>
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                  {errors.intent && <p className="text-xs text-red-600 font-medium">{errors.intent}</p>}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="pb-4 border-b border-slate-100">
                  <h2 className="font-syne text-xl sm:text-2xl font-bold text-slate-900">Review &amp; Submit</h2>
                  <p className="text-sm text-slate-500 mt-0.5">Verify your profile before generating startup matches and roadmaps.</p>
                </div>

                <div className="rounded-xl border border-slate-200 overflow-hidden divide-y divide-slate-100 bg-slate-50/50">
                  {[
                    { label: 'Interests', value: form.interests.join(', ') || '—' },
                    { label: 'Skills', value: form.skills.join(', ') || '—' },
                    { label: 'Domain', value: form.preferredDomain || '—' },
                    { label: 'Budget', value: form.budget || '—' },
                    { label: 'Intent', value: form.intent || '—', capitalize: true },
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
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 shadow-sm transition-all"
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Analysing...</>
              ) : (
                <><GraduationCap className="w-4 h-4" /> Discover Ideas</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
