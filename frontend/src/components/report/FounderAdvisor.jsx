import { useNavigate } from 'react-router-dom';
import { MessageSquare, Sparkles } from 'lucide-react';

const QUESTIONS_BY_ROLE = {
  startup: [
    'How can I pivot this startup?',
    'What should I build first?',
    'Who should I interview?',
    'How do I monetize this?',
    'What would investors dislike?',
    'Create a lean MVP plan',
    'Generate a GTM strategy',
  ],
  investor: [
    'Which sub-sector has the best risk/reward?',
    'What are the top diligence questions to ask founders?',
    'Which red flags could derail this thesis?',
    'How does policy impact near-term exits?',
    'What stage offers the strongest entry multiple?',
  ],
  student: [
    'Which of these ideas can I build in 30 days?',
    'How do I validate this on campus with zero budget?',
    'Which skill should I prioritize first?',
    'How do I find a technical or business co-founder?',
    'What student grants should I apply to first?',
  ],
};

export default function FounderAdvisor({ reportId, role = 'startup' }) {
  const navigate = useNavigate();
  const suggestedQuestions = QUESTIONS_BY_ROLE[role] || QUESTIONS_BY_ROLE.startup;
  const title = role === 'investor' ? 'AI Investment Analyst' : role === 'student' ? 'AI Startup Mentor' : 'AI Founder Advisor';

  const handleQuestion = (question) => {
    navigate(`/report/${reportId}/chat`, { state: { prefill: question } });
  };

  return (
    <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-white via-white to-emerald-50/50 p-6 shadow-sm no-print">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h3 className="font-syne font-bold text-lg text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">Ask follow-up questions about your report</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {suggestedQuestions.map(q => (
          <button
            key={q}
            onClick={() => handleQuestion(q)}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/70 shadow-sm transition-all duration-200 text-left"
          >
            {q}
          </button>
        ))}
      </div>

      <button
        onClick={() => navigate(`/report/${reportId}/chat`)}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 shadow-sm transition-colors"
      >
        <MessageSquare className="w-4 h-4" />
        Open Deep Dive Chat
      </button>
    </div>
  );
}
