import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, TrendingUp, GraduationCap, ArrowRight, Check, History, FlaskConical } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

const ROLES = [
  {
    id: 'startup',
    icon: Rocket,
    title: 'Startup / Company',
    subtitle: 'Validate your idea',
    points: [
      'AI-powered market analysis',
      'Competitive landscape mapping',
      'Validation score (0–100)',
      'Government scheme discovery',
      '30-day action plan',
    ],
    badgeClass: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    checkClass: 'text-emerald-600',
    ctaClass: 'text-emerald-600',
    borderHover: 'hover:border-emerald-300',
    selectedRing: 'border-emerald-500 ring-2 ring-emerald-500/20',
    isUpcoming: false,
    statusLabel: 'Live',
  },
  {
    id: 'investor',
    icon: TrendingUp,
    title: 'Investor',
    subtitle: 'Discover opportunities',
    points: [
      'Sector momentum analysis',
      'Trending startup categories',
      'Red flags & market risks',
      'Policy impact assessment',
      'Due diligence angles',
    ],
    badgeClass: 'bg-blue-50 text-blue-600 border-blue-200',
    checkClass: 'text-blue-600',
    ctaClass: 'text-blue-600',
    borderHover: 'hover:border-blue-300',
    selectedRing: 'border-blue-500 ring-2 ring-blue-500/20',
    isUpcoming: true,
    statusLabel: 'Coming Soon · Beta',
  },
  {
    id: 'student',
    icon: GraduationCap,
    title: 'Student / Explorer',
    subtitle: 'Find your path',
    points: [
      'Matching startup ideas',
      'Skills roadmap',
      '90-day MVP blueprint',
      'Free resources & tools',
      'Incubator programs',
    ],
    badgeClass: 'bg-purple-50 text-purple-600 border-purple-200',
    checkClass: 'text-purple-600',
    ctaClass: 'text-purple-600',
    borderHover: 'hover:border-purple-300',
    selectedRing: 'border-purple-500 ring-2 ring-purple-500/20',
    isUpcoming: true,
    statusLabel: 'Coming Soon · Beta',
  },
];

export default function Onboard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated } = useAuthStore();
  const preselected = searchParams.get('role');

  const handleSelect = (roleId) => {
    if (!isAuthenticated) {
      navigate(`/login?redirect=/${roleId}`);
      return;
    }
    navigate(`/${roleId}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white border border-slate-200 text-slate-600 shadow-sm mb-4">
            Step 1 of 2 · Choose Perspective
          </span>
          <h1 className="font-syne text-3xl sm:text-5xl font-bold text-slate-900 mb-3 tracking-tight">
            Who are you?
          </h1>
          <p className="text-base sm:text-lg text-slate-500 max-w-xl mx-auto">
            Select your path to generate a tailored VentureIQ intelligence report.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {ROLES.map((role, i) => (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex"
            >
              <button
                onClick={() => handleSelect(role.id)}
                className={`w-full h-full flex flex-col text-left p-6 rounded-2xl border shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group ${
                  role.isUpcoming
                    ? 'bg-white/75 border-dashed hover:bg-white hover:border-solid'
                    : 'bg-white'
                } ${preselected === role.id
                  ? role.selectedRing
                  : `border-slate-200 ${role.borderHover}`
                  }`}
              >
                <div className="w-full flex items-start justify-between gap-3 mb-5">
                  <div
                    className={`w-12 h-12 rounded-xl border ${role.badgeClass} flex items-center justify-center group-hover:scale-105 transition-transform duration-200`}
                  >
                    <role.icon className="w-6 h-6" />
                  </div>
                  {role.isUpcoming ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                      <FlaskConical className="w-3 h-3" />
                      {role.statusLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {role.statusLabel}
                    </span>
                  )}
                </div>

                <h2 className="font-syne text-xl font-bold text-slate-900 mb-1">
                  {role.title}
                </h2>
                <p className="text-sm text-slate-500 mb-5">{role.subtitle}</p>

                <ul className="space-y-2.5 mb-7 flex-1">
                  {role.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check className={`w-4 h-4 ${role.checkClass} mt-0.5 shrink-0`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-4 border-t border-slate-100 w-full space-y-1.5">
                  {role.isUpcoming && (
                    <p className="text-[11px] font-medium text-amber-700/90">
                      Upcoming feature · Open for beta testing
                    </p>
                  )}
                  <div className={`w-full flex items-center justify-between ${role.ctaClass} font-semibold text-sm`}>
                    <span>{role.isUpcoming ? `Try ${role.title.split(' /')[0]} Beta` : `Select ${role.title.split(' /')[0]}`}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
            className="text-center mt-10"
          >
            <button
              onClick={() => navigate('/history')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-sm transition-all"
            >
              <History className="w-4 h-4 text-slate-400" />
              Already have reports? View your history
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
