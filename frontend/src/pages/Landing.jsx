import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Rocket, TrendingUp, GraduationCap, Zap, BarChart3, FileText, ArrowRight,
  Sparkles, Target, Swords, Activity, Landmark, DollarSign, AlertTriangle,
  Cpu, Calendar, Check, Database, Key, CheckCircle2, ShieldCheck, FlaskConical
} from 'lucide-react';

const ROLES = [
  {
    icon: Rocket,
    title: 'Startup / Company',
    subtitle: 'Stress-test your idea, pricing, and go-to-market before writing months of code.',
    points: [
      'Validate startup ideas',
      'Analyze competitors',
      'Discover funding opportunities',
      'Generate action plans',
    ],
    cta: 'Validate Startup',
    iconBox: 'bg-emerald-50 border-emerald-200 text-emerald-600',
    checkColor: 'text-emerald-600',
    ctaColor: 'text-emerald-700',
    hoverBorder: 'hover:border-emerald-300',
    path: '/startup',
    isUpcoming: false,
    badgeLabel: 'Live',
  },
  {
    icon: TrendingUp,
    title: 'Investor',
    subtitle: 'Screen sectors, quantify market tailwinds, and surface execution risks faster.',
    points: [
      'Explore market opportunities',
      'Compare startup sectors',
      'Track industry trends',
      'Identify potential risks',
    ],
    cta: 'Try Beta Preview',
    iconBox: 'bg-blue-50 border-blue-200 text-blue-600',
    checkColor: 'text-blue-600',
    ctaColor: 'text-blue-700',
    hoverBorder: 'hover:border-blue-300',
    path: '/investor',
    isUpcoming: true,
    badgeLabel: 'Coming Soon · Beta',
  },
  {
    icon: GraduationCap,
    title: 'Student / Explorer',
    subtitle: 'Find high-signal venture ideas, skill gaps, and structured learning roadmaps.',
    points: [
      'Discover startup ideas',
      'Find learning paths',
      'Explore startup opportunities',
      'Build practical skills',
    ],
    cta: 'Try Beta Preview',
    iconBox: 'bg-indigo-50 border-indigo-200 text-indigo-600',
    checkColor: 'text-indigo-600',
    ctaColor: 'text-indigo-700',
    hoverBorder: 'hover:border-indigo-300',
    path: '/student',
    isUpcoming: true,
    badgeLabel: 'Coming Soon · Beta',
  },
];

const ANALYSES = [
  { icon: Target, title: 'Problem Validation', desc: 'Scrutinizes target user pain points, willingness to pay, and product urgency.' },
  { icon: BarChart3, title: 'Market Opportunity', desc: 'Calculates TAM/SAM/SOM estimates and CAGR growth narratives.' },
  { icon: Swords, title: 'Competitor Analysis', desc: 'Maps direct competitor threats, differentiators, and positioning gaps.' },
  { icon: Activity, title: 'Industry Trends', desc: 'Tracks real-time macroeconomic updates and category growth signals.' },
  { icon: Landmark, title: 'Government Schemes', desc: 'Discovers matching government benefits, grants, and incubators.' },
  { icon: DollarSign, title: 'Funding Fit', desc: 'Assesses viability of Bootstrapping, VC funding, Angels, and Accelerators.' },
  { icon: AlertTriangle, title: 'Risk Assessment', desc: 'Evaluates critical execution risks and categorizes severity and impact.' },
  { icon: Cpu, title: 'MVP Suggestions', desc: 'Recommends core tech stacks, development scope, and architecture paths.' },
  { icon: Calendar, title: '30-Day Action Plan', desc: 'Provides weekly checklist milestones for building, research, and customer talks.' },
];

const STEPS = [
  {
    step: '01',
    icon: FileText,
    title: 'Enter Your Details',
    description: 'Provide your startup idea, investor preferences, or learning interests.',
  },
  {
    step: '02',
    icon: Sparkles,
    title: 'AI Generates Intelligence',
    description: 'Analyze markets, competitors, risks, funding options, and opportunities.',
  },
  {
    step: '03',
    icon: BarChart3,
    title: 'Review Actionable Insights',
    description: 'Receive structured reports with recommendations and next steps.',
  },
];

const HERO_DIMENSIONS = [
  { label: 'Problem Urgency', score: 88, color: 'bg-emerald-500' },
  { label: 'Market Timing', score: 84, color: 'bg-emerald-500' },
  { label: 'Unit Economics', score: 86, color: 'bg-blue-500' },
  { label: 'Defensibility', score: 78, color: 'bg-blue-500' },
];

const CAPABILITIES = [
  'Market Analysis',
  'Competitor Research',
  'Industry Trends',
  'Government Scheme Discovery',
  'Funding Guidance',
  'Risk Assessment',
  'MVP Planning',
  'Learning Recommendations',
];

const TECH_STACK = [
  { category: 'Frontend', name: 'React + TypeScript', icon: Cpu, iconClass: 'text-sky-600 bg-sky-50 border-sky-200' },
  { category: 'Backend', name: 'Node.js + Express', icon: Zap, iconClass: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  { category: 'AI Engine', name: 'Gemini API', icon: Sparkles, iconClass: 'text-violet-600 bg-violet-50 border-violet-200' },
  { category: 'Database', name: 'PostgreSQL + Drizzle ORM', icon: Database, iconClass: 'text-amber-600 bg-amber-50 border-amber-200' },
  { category: 'Authentication', name: 'JWT & Local Session Auth', icon: Key, iconClass: 'text-blue-600 bg-blue-50 border-blue-200' },
];

const STATS = [
  '3 Intelligence Paths',
  'AI-Powered Analysis',
  'Multi-Dimensional Reports',
  'Exportable Reports',
];

export default function Landing() {
  const scrollToHowItWorks = (e) => {
    e.preventDefault();
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden relative">
      {/* Subtle Light Grid & Restrained Emerald/Blue Wash */}
      <div className="absolute inset-x-0 top-0 h-[760px] overflow-hidden pointer-events-none z-0">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 80% 70% at 50% 15%, #000 50%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 15%, #000 50%, transparent 100%)',
          }}
        />
        <div className="absolute -top-32 left-1/4 w-[480px] h-[360px] rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="absolute -top-24 right-1/4 w-[440px] h-[340px] rounded-full bg-blue-200/30 blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-28 sm:pt-32 pb-20 px-4 sm:px-6 z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-medium mb-7 shadow-sm">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              AI-Powered Startup Intelligence
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="font-syne text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-tight leading-[1.08] text-slate-900 mb-6"
          >
            Validate your startup
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-blue-600">
              like a YC partner would.
            </span>
          </motion.h1>

          {/* Analytical checkmarks row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="flex flex-wrap justify-center gap-x-5 gap-y-2.5 max-w-3xl mx-auto mb-6 text-xs sm:text-sm text-slate-600 font-medium"
          >
            {[
              'Market Analysis',
              'Competitor Research',
              'Government Scheme Discovery',
              'Funding Fit Assessment',
              'Risk Analysis',
              'MVP Recommendations',
            ].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </span>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-9 leading-relaxed"
          >
            Generate structured startup intelligence reports in under 60 seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="flex flex-col sm:flex-row gap-3.5 justify-center items-center"
          >
            <Link
              to="/onboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-base transition-all shadow-sm shadow-emerald-600/20 hover:shadow-md hover:shadow-emerald-600/25"
            >
              Start Free — No Credit Card
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#how-it-works"
              onClick={scrollToHowItWorks}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-semibold text-base hover:bg-slate-100/70 hover:border-slate-300 transition-colors shadow-sm"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-7 text-xs font-mono text-slate-500"
          >
            <span>✓ Market Intelligence</span>
            <span>✓ Competitor Analysis</span>
            <span>✓ Funding Insights</span>
            <span>✓ Action Plans</span>
          </motion.div>

          {/* Light-Theme Product Dashboard Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
            className="mt-14 max-w-4xl mx-auto text-left"
          >
            <div className="bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/70 overflow-hidden">
              {/* Preview Top Bar */}
              <div className="px-5 py-3.5 bg-slate-50/90 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white shadow-sm">
                    <BarChart3 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-syne font-bold text-sm text-slate-900">NovaFlow AI</span>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                        B2B FinOps · Pre-Seed
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">VentureIQ Investment Memo · Generated in 42s</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tabular-metric">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    YC VERDICT: STRONG GO · 84/100
                  </span>
                </div>
              </div>

              {/* Preview Body */}
              <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 bg-white">
                {/* Left Column: Validation Score & Dimension Bars */}
                <div className="lg:col-span-5 p-4 rounded-xl bg-slate-50/70 border border-slate-200/90 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Validation Score</p>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="font-syne text-3xl font-extrabold text-slate-900 tabular-metric">84</span>
                        <span className="text-xs font-medium text-slate-500 tabular-metric">/ 100</span>
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-center">
                      <span className="block text-[10px] font-mono uppercase text-emerald-700">Grade</span>
                      <span className="font-syne text-lg font-bold text-emerald-700">A-</span>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    {HERO_DIMENSIONS.map((dim) => (
                      <div key={dim.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-slate-700">{dim.label}</span>
                          <span className="font-mono font-semibold text-slate-900 tabular-metric">{dim.score}%</span>
                        </div>
                        <div className="h-1.5 w-full rounded-full bg-slate-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${dim.color}`}
                            style={{ width: `${dim.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: TAM/SAM/SOM + Partner Assessment */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                  {/* TAM / SAM / SOM Strip */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/90">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">TAM</p>
                      <p className="font-syne text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-metric">$42.0B</p>
                      <span className="inline-block mt-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded tabular-metric">
                        +18.4% CAGR
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/90">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">SAM</p>
                      <p className="font-syne text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-metric">$6.8B</p>
                      <span className="inline-block mt-1 text-[11px] font-medium text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded">
                        Mid-Market
                      </span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50/70 border border-slate-200/90">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">SOM (3Y)</p>
                      <p className="font-syne text-lg sm:text-xl font-bold text-slate-900 mt-1 tabular-metric">$480M</p>
                      <span className="inline-block mt-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                        Initial Wedge
                      </span>
                    </div>
                  </div>

                  {/* Funding Fit + Partner Takeaway */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">Recommended Path</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">Pre-Seed VC / Angel</span>
                        <span className="font-mono font-semibold text-emerald-700 tabular-metric">82/100</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-slate-700">Bootstrapping</span>
                        <span className="font-mono font-semibold text-blue-700 tabular-metric">74/100</span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/50 border border-emerald-200/80 space-y-1.5">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 font-semibold">
                        YC Partner Takeaway
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        High buyer urgency among 50–250 person finance teams. Ship NetSuite sync first to lock in 90-day retention.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Choose Your Intelligence Path */}
      <section className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Choose Your Intelligence Path
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              Start with our flagship Startup validation engine, or preview upcoming Investor and Student tracks in open beta testing.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {ROLES.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="h-full"
              >
                <Link to={role.path} className="block group h-full">
                  <div
                    className={`p-6 rounded-2xl border ${
                      role.isUpcoming
                        ? 'bg-slate-50/75 border-dashed border-slate-300 hover:bg-white hover:border-solid'
                        : 'bg-white border-slate-200'
                    } ${role.hoverBorder} transition-all duration-200 shadow-sm hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between h-full`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className={`w-12 h-12 rounded-xl border ${role.iconBox} flex items-center justify-center group-hover:scale-105 transition-transform`}>
                          <role.icon className="w-6 h-6" />
                        </div>
                        {role.isUpcoming ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                            <FlaskConical className="w-3 h-3" />
                            {role.badgeLabel}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            {role.badgeLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="font-syne text-xl font-bold text-slate-900 mb-2">{role.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-5">{role.subtitle}</p>

                      <ul className="space-y-2.5 mb-6">
                        {role.points.map((point) => (
                          <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
                            <Check className={`w-4 h-4 mt-0.5 shrink-0 ${role.checkColor}`} />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-1.5">
                      {role.isUpcoming && (
                        <p className="text-[11px] font-medium text-amber-700/90">
                          Upcoming feature · Open for beta testing
                        </p>
                      )}
                      <div className={`inline-flex items-center gap-1.5 text-sm font-semibold ${role.ctaColor} group-hover:gap-2.5 transition-all`}>
                        <span>{role.cta}</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What VentureIQ Analyzes */}
      <section id="features" className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              What VentureIQ Analyzes
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              Comprehensive multi-dimensional analysis generated for every project.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ANALYSES.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-emerald-300 hover:shadow-md transition-all flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="font-syne font-bold text-base text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              How It Works
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto">
              From raw idea to structured investment intelligence in three simple steps.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative bg-slate-50/70 border border-slate-200 rounded-2xl p-6 flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-emerald-600">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono text-xs font-semibold tabular-metric">
                    Step {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="font-syne font-bold text-lg text-slate-900 mb-1.5">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* See What You Get — Light-Mode Investment Intelligence Dashboard Showcase */}
      <section className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              See What You Get
            </h2>
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto">
              A closer look at the structured intelligence memo produced for every submission.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white border border-slate-200 rounded-2xl shadow-lg shadow-slate-200/60 overflow-hidden max-w-4xl mx-auto"
          >
            {/* Light SaaS Report Header */}
            <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-syne font-bold text-sm text-slate-900">SmartHire AI — Validation Report</h3>
                  <p className="text-xs text-slate-500">HR Tech · Automated Screening Workflow</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 font-mono text-xs font-semibold border border-amber-200 tabular-metric">
                VERDICT: REVISE · 58/100
              </span>
            </div>

            {/* Light Intelligence Grid */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-left bg-white">
              {/* Verdict */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Verdict
                    </span>
                    <span className="font-mono text-sm font-bold text-amber-700 tabular-metric">58/100</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Revise target pricing and self-serve onboarding to reduce SMB integration friction before scaling build scope.
                  </p>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: '58%' }} />
                </div>
              </div>

              {/* Market Opportunity */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Market Opportunity
                </span>
                <div className="space-y-2 text-xs tabular-metric">
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">TAM</span>
                    <span className="font-semibold text-slate-900">₹15,000 Cr</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-1.5">
                    <span className="text-slate-500">TAM CAGR</span>
                    <span className="font-semibold text-emerald-700">+14.5%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Opportunity Score</span>
                    <span className="font-semibold text-slate-900">65/100</span>
                  </div>
                </div>
              </div>

              {/* Competition */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Competition
                </span>
                <div className="space-y-2 text-xs">
                  <div className="px-2.5 py-2 rounded-lg bg-white border border-slate-200 flex justify-between items-center">
                    <span className="font-semibold text-slate-900">HireVue</span>
                    <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 border border-red-200 text-[10px] font-semibold">
                      HIGH THREAT
                    </span>
                  </div>
                  <div className="px-2.5 py-2 rounded-lg bg-white border border-slate-200 flex justify-between items-center">
                    <span className="font-semibold text-slate-900">Eightfold AI</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-semibold">
                      MED THREAT
                    </span>
                  </div>
                </div>
              </div>

              {/* Funding Fit */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 md:col-span-1">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Funding Fit
                </span>
                <div className="space-y-3 text-xs tabular-metric">
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span className="font-medium">Bootstrapping</span>
                      <span className="font-mono font-semibold text-emerald-700">80/100</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '80%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-700 mb-1">
                      <span className="font-medium">VC Funding</span>
                      <span className="font-mono font-semibold text-blue-700">45/100</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: '45%' }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* 30-Day Plan */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3 md:col-span-2">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  30-Day Plan
                </span>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-white border border-slate-200">
                    <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-semibold text-[11px] shrink-0">
                      W1
                    </span>
                    <span className="text-slate-700">
                      Launch waitlist landing page, instrument funnel events, and benchmark 3 ATS connectors.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 p-2 rounded-lg bg-white border border-slate-200">
                    <span className="px-1.5 py-0.5 rounded bg-blue-50 border border-blue-200 text-blue-700 font-mono font-semibold text-[11px] shrink-0">
                      W2
                    </span>
                    <span className="text-slate-700">
                      Run targeted pilot outreach and complete 10 structured hiring-manager discovery interviews.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platform Capabilities */}
      <section className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Built for Founders, Investors, and Students
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Every capability is built directly into our active platform engines.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="p-4 rounded-xl bg-slate-50/70 border border-slate-200 flex items-center gap-2.5 hover:border-emerald-300 hover:bg-white transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-800 leading-tight">{cap}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Built With Modern Technologies */}
      <section className="relative py-20 px-4 sm:px-6 z-10 border-t border-slate-200 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-syne text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Built With Modern Technologies
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Authentic stack powering VentureIQ core analytics and client dashboards.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            {TECH_STACK.map((tech, i) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col items-center justify-between text-center gap-3 h-full group hover:border-slate-300 hover:shadow-md transition-all"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${tech.iconClass} group-hover:scale-105 transition-transform`}>
                  <tech.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-wider">{tech.category}</p>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1 leading-snug">{tech.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="relative py-14 px-4 sm:px-6 border-t border-slate-200 bg-white z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="flex flex-col items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-slate-900 font-syne">{stat}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="about" className="relative py-12 px-4 sm:px-6 border-t border-slate-200 bg-slate-50 z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 text-left text-sm">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center text-white shadow-sm">
                <Zap className="w-3.5 h-3.5" />
              </div>
              <span className="font-syne font-bold text-base tracking-tight text-slate-900">
                Venture<span className="text-emerald-500">IQ</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              AI-driven multi-dimensional validation dashboards for startup builders, career seekers, and investors.
            </p>
          </div>

          {/* Product */}
          <div className="space-y-3">
            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Product</h5>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><Link to="/startup" className="hover:text-slate-900 transition-colors">Startup Validation</Link></li>
              <li>
                <Link to="/investor" className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors">
                  <span>Investor Intelligence</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Beta</span>
                </Link>
              </li>
              <li>
                <Link to="/student" className="inline-flex items-center gap-1.5 hover:text-slate-900 transition-colors">
                  <span>Student Explorer</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">Beta</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3">
            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Resources</h5>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><a href="#features" className="hover:text-slate-900 transition-colors">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-slate-900 transition-colors">How It Works</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3">
            <h5 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">Company</h5>
            <ul className="space-y-2 text-xs text-slate-600 font-medium">
              <li><a href="#about" className="hover:text-slate-900 transition-colors">About VentureIQ</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-5xl mx-auto text-center border-t border-slate-200 pt-6">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} VentureIQ. Built authentically for founders, investors, and students.
          </p>
        </div>
      </footer>
    </div>
  );
}
