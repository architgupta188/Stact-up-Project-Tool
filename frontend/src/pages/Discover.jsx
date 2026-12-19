import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap, Search, Briefcase, Bookmark, BookmarkCheck, Send,
  CheckCircle, TrendingUp, Sparkles, MapPin, Users, DollarSign,
  Building, Award, Zap, Filter, ArrowLeft,
  Check, Loader2, X, AlertCircle
} from 'lucide-react';
import { fetchWithAuth } from '../lib/sse';

export default function Discover() {
  const { reportId } = useParams();
  const navigate = useNavigate();

  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // States for filters
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedRole, setSelectedRole] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Saved/Applied states (using localStorage)
  const [savedStartups, setSavedStartups] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);

  // Apply Modal state
  const [applyModal, setApplyModal] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [isApplying, setIsApplying] = useState(false);
  const [showToast, setShowToast] = useState(null);

  // Fetch report on load
  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await fetchWithAuth(`/api/report/${reportId}`);
        if (!res.ok) throw new Error('Failed to load matching profile');
        const data = await res.json();

        // Ensure it's a student discovery report
        if (data.role !== 'student') {
          navigate(`/report/${reportId}`, { replace: true });
          return;
        }

        setReport(data);
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [reportId, navigate]);

  // Load saved & applied items from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`saved_startups_${reportId}`);
    const applied = localStorage.getItem(`applied_jobs_${reportId}`);
    if (saved) setSavedStartups(JSON.parse(saved));
    if (applied) setAppliedJobs(JSON.parse(applied));
  }, [reportId]);

  const toggleSaveStartup = (startupId) => {
    const newSaved = savedStartups.includes(startupId)
      ? savedStartups.filter(id => id !== startupId)
      : [...savedStartups, startupId];

    setSavedStartups(newSaved);
    localStorage.setItem(`saved_startups_${reportId}`, JSON.stringify(newSaved));

    triggerToast(
      savedStartups.includes(startupId) ? 'Removed from saved startups' : 'Startup saved successfully!'
    );
  };

  const triggerToast = (msg) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleOpenApply = (startupName, roleTitle, jobId) => {
    setApplyModal({ isOpen: true, startupName, roleTitle, jobId });
    setCoverLetter('');
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    if (!applyModal) return;

    setIsApplying(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newApplied = [...appliedJobs, applyModal.jobId];
    setAppliedJobs(newApplied);
    localStorage.setItem(`applied_jobs_${reportId}`, JSON.stringify(newApplied));

    setIsApplying(false);
    setApplyModal(null);
    triggerToast(`Application for ${applyModal.roleTitle} sent successfully!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center pt-16">
        <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mb-4" />
        <p className="text-slate-500 font-medium">Loading matches &amp; startups...</p>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center pt-16 px-4">
        <div className="bg-white border border-red-200 rounded-2xl max-w-md w-full p-7 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-red-600" />
          </div>
          <h2 className="text-xl font-bold font-syne text-slate-900 mb-2">Error Loading Dashboard</h2>
          <p className="text-sm text-slate-500 mb-6">{error || 'Could not fetch report data.'}</p>
          <button
            onClick={() => navigate('/history')}
            className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 inline-flex items-center justify-center gap-2 text-sm font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to History
          </button>
        </div>
      </div>
    );
  }

  const discoveryData = report.outputData?.discoveryData;

  if (!discoveryData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center pt-16 px-4">
        <div className="bg-white border border-amber-200 rounded-2xl max-w-md w-full p-7 text-center shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="w-6 h-6 text-amber-600" />
          </div>
          <h2 className="text-xl font-bold font-syne text-slate-900 mb-2">Discovery Report Empty</h2>
          <p className="text-sm text-slate-500 mb-6">
            This report does not contain startup discovery data. You may need to generate a new matching profile.
          </p>
          <button
            onClick={() => navigate('/student')}
            className="px-5 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-semibold hover:bg-purple-700 inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <GraduationCap className="w-4 h-4" /> Create Discovery Profile
          </button>
        </div>
      </div>
    );
  }

  const {
    aiMatchSummary,
    recommendedStartups,
    trendingStartups,
    recentlyFundedStartups,
    openPositions,
    founderSpotlights
  } = discoveryData;

  // Domain & Role filter definitions
  const domains = ['All', 'AI', 'FinTech', 'EdTech', 'HealthTech', 'ClimateTech', 'SaaS'];
  const roles = ['All', 'Developer', 'Designer', 'Marketing', 'Product', 'Data Science'];

  // Filtering Logic
  const filteredRecommended = (recommendedStartups || []).filter(startup => {
    const matchesDomain = selectedDomain === 'All' || startup.domain.toLowerCase().includes(selectedDomain.toLowerCase());
    const matchesRole = selectedRole === 'All' || startup.openRoles.some(r => r.type.toLowerCase() === selectedRole.toLowerCase());
    const matchesSearch = startup.name.toLowerCase().includes(searchQuery.toLowerCase()) || startup.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesRole && matchesSearch;
  });

  const filteredPositions = (openPositions || []).filter(pos => {
    const matchesDomain = selectedDomain === 'All' || pos.domain.toLowerCase().includes(selectedDomain.toLowerCase());
    const matchesRole = selectedRole === 'All' || pos.type.toLowerCase() === selectedRole.toLowerCase();
    const matchesSearch = pos.role.toLowerCase().includes(searchQuery.toLowerCase()) || pos.startup.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesRole && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pt-24 pb-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Subtle light background accents */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[8%] left-[5%] w-[38%] h-[38%] rounded-full bg-purple-500/[0.04] blur-[130px]" />
        <div className="absolute bottom-[15%] right-[8%] w-[35%] h-[35%] rounded-full bg-emerald-500/[0.04] blur-[130px]" />
      </div>

      <div className="max-w-6xl mx-auto space-y-10 relative z-10">
        {/* Navigation & Actions */}
        <div className="flex flex-wrap justify-between items-center gap-3">
          <Link
            to="/history"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:border-slate-300 shadow-xs transition-all"
          >
            <ArrowLeft className="w-4 h-4" /> Back to History
          </Link>
          <span className="text-xs px-3 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-purple-700 font-semibold font-mono capitalize">
            Student Profile Matching
          </span>
        </div>

        {/* 1. Hero Section */}
        <div className="text-center md:text-left md:flex md:items-center md:justify-between gap-6 pb-8 border-b border-slate-200">
          <div className="space-y-3 max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-syne text-slate-900 leading-[1.15]">
              Find Startups{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600">
                That Need You.
              </span>
            </h1>
            <p className="text-slate-500 text-base sm:text-lg">
              Tailored startup matching engine based on your student profile, core skillsets, and domain interests.
            </p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4 justify-center shrink-0">
            <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm flex flex-col items-center min-w-[140px]">
              <span className="text-[11px] text-slate-500 uppercase font-mono tracking-wider font-medium">Matching Startups</span>
              <span className="text-3xl font-bold font-syne text-purple-700 mt-1 tabular-nums">
                {recommendedStartups?.length || 0}
              </span>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl px-5 py-4 shadow-sm flex flex-col items-center min-w-[140px]">
              <span className="text-[11px] text-slate-500 uppercase font-mono tracking-wider font-medium">Active Roles</span>
              <span className="text-3xl font-bold font-syne text-emerald-700 mt-1 tabular-nums">
                {openPositions?.length || 0}
              </span>
            </div>
          </div>
        </div>

        {/* 2. AI Match Summary */}
        <div className="bg-white border border-purple-200 rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="flex flex-col md:flex-row gap-6 items-center">
            {/* Score Ring Gauge */}
            <div className="relative w-28 h-28 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="56" cy="56" r="46" stroke="#E2E8F0" strokeWidth="8" fill="transparent" />
                <circle
                  cx="56"
                  cy="56"
                  r="46"
                  stroke="url(#purpleGlowLight)"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 46}
                  strokeDashoffset={2 * Math.PI * 46 * (1 - (aiMatchSummary?.profileStrength || 75) / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="purpleGlowLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7C3AED" />
                    <stop offset="100%" stopColor="#3B82F6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-bold font-syne text-slate-900 tabular-nums">
                  {aiMatchSummary?.profileStrength || 75}%
                </span>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-medium">Strength</span>
              </div>
            </div>

            {/* Info details */}
            <div className="flex-1 space-y-3 text-center md:text-left">
              <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5" />
                  Match Level: {aiMatchSummary?.matchStrength || 'Strong'}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-50 border border-slate-200 text-slate-600">
                  Best Domain: <strong className="text-slate-900">{aiMatchSummary?.topDomain || 'SaaS'}</strong>
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-50 border border-slate-200 text-slate-600">
                  Role fit: <strong className="text-slate-900">{aiMatchSummary?.topRole || 'Developer'}</strong>
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                {aiMatchSummary?.recommendation || 'Your skillset matches fast-paced startups looking for high execution. Focus on building MVP demonstrations to highlight your practical skills.'}
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filters Controls */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search startups, keywords, open positions..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
              />
            </div>

            {/* Filter tags (Domain) */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0 scrollbar-none">
              <span className="text-xs font-mono text-slate-500 uppercase flex items-center gap-1 shrink-0 mr-1">
                <Filter className="w-3 h-3" /> Domain:
              </span>
              {domains.map(dom => (
                <button
                  key={dom}
                  onClick={() => setSelectedDomain(dom)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                    selectedDomain === dom
                      ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-purple-300 hover:text-slate-900'
                  }`}
                >
                  {dom}
                </button>
              ))}
            </div>
          </div>

          {/* Filter tags (Role Type) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 pt-3">
            <span className="text-xs font-mono text-slate-500 uppercase flex items-center gap-1 shrink-0 mr-3">
              <Briefcase className="w-3 h-3" /> Role Fit:
            </span>
            {roles.map(role => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border ${
                  selectedRole === role
                    ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:text-slate-900'
                }`}
              >
                {role}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Recommended Startups Section */}
        <div className="space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-syne text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" /> Recommended Startups
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Showing {filteredRecommended.length} match{filteredRecommended.length !== 1 ? 'es' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredRecommended.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center text-slate-500 text-sm"
                >
                  No startups match your current search or filter options.
                </motion.div>
              ) : (
                filteredRecommended.map((startup, i) => {
                  const isSaved = savedStartups.includes(startup.id);
                  return (
                    <motion.div
                      key={startup.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25, delay: i * 0.04 }}
                      className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:border-slate-300 hover:shadow-md transition-all duration-200 flex flex-col lg:flex-row gap-6 relative group"
                    >
                      {/* Match Score Tag */}
                      <div className="lg:absolute lg:top-6 lg:right-6 flex items-center justify-between lg:justify-end gap-2.5">
                        <div className="flex flex-col items-start lg:items-end">
                          <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">Match Score</span>
                          <span className="text-lg font-extrabold font-syne text-purple-700 tabular-nums">
                            {startup.matchScore}%
                          </span>
                        </div>
                        <button
                          onClick={() => toggleSaveStartup(startup.id)}
                          className={`p-2 rounded-xl border transition-all ${
                            isSaved
                              ? 'bg-purple-50 border-purple-200 text-purple-700'
                              : 'bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300'
                          }`}
                          title={isSaved ? 'Saved' : 'Save Startup'}
                        >
                          {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Left: Startup Metadata */}
                      <div className="flex-1 space-y-4 lg:pr-32">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl font-bold font-syne text-slate-900">{startup.name}</h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-purple-50 border border-purple-200 text-[11px] font-semibold text-purple-700 uppercase tracking-wide">
                              {startup.stage}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500 mt-2">
                            <span className="flex items-center gap-1">
                              <Building className="w-3.5 h-3.5 text-slate-400" /> {startup.domain}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" /> {startup.location}
                            </span>
                            <span className="flex items-center gap-1">
                              <DollarSign className="w-3.5 h-3.5 text-slate-400" /> {startup.fundingStage}
                            </span>
                            {startup.remote && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-medium border border-emerald-200">
                                Remote Available
                              </span>
                            )}
                          </div>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">{startup.description}</p>

                        {/* AI Match Why Tag */}
                        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-purple-50/70 border border-purple-200/80 text-xs">
                          <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                          <span className="text-slate-700 leading-relaxed">
                            <strong className="text-purple-800">Why matched:</strong> {startup.whyMatch}
                          </span>
                        </div>

                        {/* Highlights list */}
                        {startup.highlights && startup.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {startup.highlights.map((h, k) => (
                              <span
                                key={k}
                                className="text-xs px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex items-center gap-1.5"
                              >
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Right: Open Roles Box */}
                      <div className="w-full lg:w-80 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-8 lg:pl-6 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 font-medium">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" /> Open Roles ({startup.openRoles?.length || 0})
                          </span>
                        </div>
                        <div className="space-y-2 max-h-56 overflow-y-auto scrollbar-none pr-1">
                          {startup.openRoles?.map((role, idx) => {
                            const isJobApplied = appliedJobs.includes(`${startup.id}-${idx}`);
                            return (
                              <div
                                key={idx}
                                className="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-purple-300 transition-all flex justify-between items-center gap-3"
                              >
                                <div className="space-y-0.5 min-w-0">
                                  <h4 className="text-xs font-semibold truncate text-slate-900">{role.title}</h4>
                                  <p className="text-[11px] text-slate-500 truncate">
                                    {role.experience} · {role.compensation}
                                  </p>
                                </div>
                                <button
                                  onClick={() => isJobApplied ? null : handleOpenApply(startup.name, role.title, `${startup.id}-${idx}`)}
                                  disabled={isJobApplied}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-colors ${
                                    isJobApplied
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                                      : 'bg-purple-600 hover:bg-purple-700 text-white shadow-xs'
                                  }`}
                                >
                                  {isJobApplied ? (
                                    <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Applied</span>
                                  ) : (
                                    'Apply'
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>

                        {/* Founder Quick Profile */}
                        {startup.founderName && (
                          <div className="border-t border-slate-100 pt-3 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-purple-50 border border-purple-200 flex items-center justify-center text-xs font-bold font-syne text-purple-700">
                              {startup.founderName.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-slate-900 truncate">{startup.founderName}</p>
                              <p className="text-[11px] text-slate-500 truncate">
                                {startup.founderTitle || 'Founder'} · {startup.founderBackground}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 4 & 5. Side-by-side lists for Trending & Recently Funded */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Trending Startups */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-syne text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" /> Trending Startups
            </h3>
            <div className="grid grid-cols-1 gap-3.5">
              {trendingStartups?.map((startup, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-blue-300 hover:shadow-sm transition-all flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-slate-900 truncate">{startup.name}</h4>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 uppercase font-mono font-semibold tracking-wider shrink-0">
                        {startup.domain}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{startup.description}</p>
                    <div className="flex items-center gap-1.5 text-[11px] text-blue-700 font-medium pt-0.5">
                      <Sparkles className="w-3 h-3 text-blue-600 shrink-0" />
                      <span>{startup.trendReason || 'Trending in sector'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recently Funded Startups */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-syne text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" /> Recently Funded Startups
            </h3>
            <div className="grid grid-cols-1 gap-3.5">
              {recentlyFundedStartups?.map((startup, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 hover:shadow-sm transition-all flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                    <DollarSign className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-sm text-slate-900 truncate">{startup.name}</h4>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-semibold truncate shrink-0">
                        {startup.fundingDetail || 'Funded'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{startup.description}</p>
                    <div className="flex flex-wrap gap-3 text-[11px] text-slate-500 font-mono pt-0.5">
                      <span>📍 {startup.location}</span>
                      <span>👥 {startup.teamSize ? `${startup.teamSize} employees` : 'Early Team'}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6. Open Positions Job Board */}
        <div className="space-y-5 pt-6 border-t border-slate-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-syne text-slate-900 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-emerald-600" /> Open Positions
            </h2>
            <span className="text-xs font-medium text-slate-500 tabular-nums">
              Showing {filteredPositions.length} job{filteredPositions.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredPositions.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white md:col-span-2 p-8 text-center text-slate-500 text-sm border border-dashed border-slate-300 rounded-2xl"
                >
                  No roles match your filter combinations. Try adjusting search queries.
                </motion.div>
              ) : (
                filteredPositions.map((pos) => {
                  const isJobApplied = appliedJobs.includes(pos.id);
                  return (
                    <motion.div
                      key={pos.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:border-emerald-300 hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h4 className="font-bold text-base text-slate-900 font-syne leading-tight">{pos.role}</h4>
                            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                              <Building className="w-3.5 h-3.5 text-slate-400" />{' '}
                              <strong className="text-slate-700">{pos.startup}</strong> · {pos.domain}
                            </p>
                          </div>
                          <div className="flex flex-col items-end shrink-0">
                            <span className="text-[10px] text-slate-500 font-mono uppercase">Match</span>
                            <span className="text-sm font-extrabold text-emerald-700 font-mono tabular-nums">
                              {pos.matchScore}%
                            </span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{pos.description}</p>

                        {/* Skills required */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {pos.skills?.map((skill, k) => (
                            <span
                              key={k}
                              className="text-[11px] px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200 text-slate-600 font-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 mt-1">
                        <span className="text-[11px] text-slate-500 font-mono">
                          {pos.experience} · {pos.compensation} {pos.remote ? '(Remote)' : ''}
                        </span>
                        <button
                          onClick={() => isJobApplied ? null : handleOpenApply(pos.startup, pos.role, pos.id)}
                          disabled={isJobApplied}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-all shrink-0 ${
                            isJobApplied
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                              : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                          }`}
                        >
                          {isJobApplied ? (
                            <><Check className="w-3.5 h-3.5" /> Applied</>
                          ) : (
                            <><Send className="w-3.5 h-3.5" /> Quick Apply</>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* 7. Founder Spotlights */}
        <div className="space-y-5 pt-6 border-t border-slate-200">
          <h2 className="text-2xl font-bold font-syne text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-600" /> Founder Spotlights
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {founderSpotlights?.map((founder, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-purple-600 flex items-center justify-center font-bold text-white font-syne text-sm shrink-0">
                      {founder.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">{founder.name}</h4>
                      <p className="text-xs text-slate-500 truncate">
                        {founder.startup} ({founder.domain})
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed italic">
                    &ldquo;{founder.background}&rdquo;
                  </p>
                </div>
                <div className="bg-purple-50/70 border border-purple-200/80 p-3.5 rounded-xl mt-1">
                  <p className="text-[10px] text-purple-700 font-semibold uppercase font-mono tracking-wider mb-1">
                    Founder&apos;s Advice
                  </p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {founder.advice}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Application Modal Overlay */}
      <AnimatePresence>
        {applyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
              onClick={() => setApplyModal(null)}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              className="relative w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 shadow-xl z-10 space-y-5"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h3 className="font-syne text-xl font-bold text-slate-900">Apply to Startup</h3>
                  <p className="text-xs text-slate-500 mt-1">
                    {applyModal.roleTitle} at <strong className="text-slate-800">{applyModal.startupName}</strong>
                  </p>
                </div>
                <button
                  onClick={() => setApplyModal(null)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Quick Introduction / Pitch
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly state why you're a great fit for this role. What relevant projects have you built?"
                    value={coverLetter}
                    onChange={e => setCoverLetter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm leading-relaxed"
                  />
                </div>

                <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-slate-700 leading-relaxed flex gap-2.5">
                  <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <span>
                    Your VentureIQ student matching profile will be submitted to the founders automatically along with this pitch.
                  </span>
                </div>

                <div className="flex gap-2.5 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setApplyModal(null)}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isApplying}
                    className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 shadow-sm"
                  >
                    {isApplying ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                    ) : (
                      <><Send className="w-4 h-4" /> Submit Application</>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating success toast notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-slate-900 text-white font-medium text-sm shadow-lg flex items-center gap-2.5 border border-slate-800"
          >
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
