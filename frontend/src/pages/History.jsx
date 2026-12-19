import { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileText, Trash2, Loader2, Clock, TrendingUp, Rocket,
  GraduationCap, Plus, Search, ArrowUpRight, X, Check
} from 'lucide-react';
import { fetchWithAuth } from '../lib/sse';

const VERDICT_STYLES = {
  go: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  revise: 'bg-amber-50 text-amber-700 border-amber-200',
  'no-go': 'bg-red-50 text-red-700 border-red-200',
  na: 'bg-slate-100 text-slate-600 border-slate-200',
};

const ROLE_ICONS = {
  startup: Rocket,
  investor: TrendingUp,
  student: GraduationCap,
};

const ROLE_BADGE_STYLES = {
  startup: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  investor: 'bg-blue-50 text-blue-700 border-blue-200',
  student: 'bg-purple-50 text-purple-700 border-purple-200',
};

const ROLE_ICON_STYLES = {
  startup: 'bg-emerald-50 text-emerald-600 border-emerald-200',
  investor: 'bg-blue-50 text-blue-600 border-blue-200',
  student: 'bg-purple-50 text-purple-600 border-purple-200',
};

const ROLE_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'startup', label: 'Startup' },
  { id: 'investor', label: 'Investor' },
  { id: 'student', label: 'Student' },
];

export default function History() {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetchWithAuth('/api/reports');
        if (res.ok) {
          const data = await res.json();
          setReports(data.reports || []);
        }
      } catch (err) {
        console.error('Failed to fetch history:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res = await fetchWithAuth(`/api/report/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReports(prev => prev.filter(r => r.id !== id));
        setConfirmDeleteId(null);
      }
    } catch (err) {
      console.error('Delete failed:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((report) => {
      const matchesRole = roleFilter === 'all' || report.role === roleFilter;
      const title = (
        report.ideaName ||
        `${report.role.charAt(0).toUpperCase() + report.role.slice(1)} Report`
      ).toLowerCase();
      const matchesSearch = !q || title.includes(q) || report.role.toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [reports, searchQuery, roleFilter]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center pt-16">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="font-syne text-3xl font-bold text-slate-900">Your Reports</h1>
            <p className="text-sm text-slate-500 mt-1 tabular-nums">
              {reports.length} report{reports.length !== 1 ? 's' : ''} generated
            </p>
          </div>
          <Link
            to="/onboard"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" /> New Report
          </Link>
        </div>

        {reports.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-2xl p-3.5 shadow-sm mb-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search reports by idea or title..."
                className="w-full h-10 pl-9 pr-8 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:pb-0">
              {ROLE_FILTERS.map((filter) => {
                const active = roleFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setRoleFilter(filter.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {reports.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm"
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-7 h-7 text-slate-400" />
            </div>
            <h2 className="font-syne font-bold text-xl text-slate-900 mb-2">No reports yet</h2>
            <p className="text-sm text-slate-500 max-w-sm mx-auto mb-6">
              Create your first validation or discovery report to unlock deep market intelligence.
            </p>
            <Link
              to="/onboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 shadow-sm transition-colors"
            >
              <Rocket className="w-4 h-4" /> Create Report
            </Link>
          </motion.div>
        ) : filteredReports.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center">
            <p className="text-sm font-medium text-slate-700 mb-1">No matching reports</p>
            <p className="text-xs text-slate-500 mb-4">Try adjusting your search term or role filter.</p>
            <button
              type="button"
              onClick={() => { setSearchQuery(''); setRoleFilter('all'); }}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredReports.map((report, i) => {
              const RoleIcon = ROLE_ICONS[report.role] || FileText;
              const iconStyle = ROLE_ICON_STYLES[report.role] || 'bg-slate-100 text-slate-600 border-slate-200';
              const badgeStyle = ROLE_BADGE_STYLES[report.role] || 'bg-slate-100 text-slate-700 border-slate-200';
              const isConfirming = confirmDeleteId === report.id;
              const isDeleting = deletingId === report.id;
              const reportTitle =
                report.ideaName || `${report.role.charAt(0).toUpperCase() + report.role.slice(1)} Report`;

              return (
                <motion.div
                  key={report.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => navigate(`/report/${report.id}`)}
                  className="group bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 hover:border-slate-300 hover:shadow-md transition-all cursor-pointer shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl border ${iconStyle} flex items-center justify-center shrink-0`}>
                        <RoleIcon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-syne font-bold text-sm sm:text-base text-slate-900 truncate group-hover:text-emerald-700 transition-colors">
                            {reportTitle}
                          </h3>
                          {report.status === 'generating' && (
                            <Loader2 className="w-3.5 h-3.5 text-emerald-600 animate-spin shrink-0" />
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2.5 mt-1">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border capitalize ${badgeStyle}`}>
                            {report.role}
                          </span>
                          <span className="text-xs text-slate-500 flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3 text-slate-400" />
                            {new Date(report.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div
                      className="flex items-center justify-between sm:justify-end gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex items-center gap-2.5">
                        {report.score !== null && report.score !== undefined && (
                          <div className="flex items-baseline gap-0.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200">
                            <span className="text-base font-syne font-bold text-slate-900 tabular-nums">
                              {report.score}
                            </span>
                            <span className="text-[10px] text-slate-400 font-medium">/100</span>
                          </div>
                        )}
                        {report.verdict && report.verdict !== 'na' && (
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full font-semibold border uppercase tracking-wide ${
                              VERDICT_STYLES[report.verdict] || VERDICT_STYLES.na
                            }`}
                          >
                            {report.verdict}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => navigate(`/report/${report.id}`)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                          title="Open report"
                        >
                          Open <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {isConfirming ? (
                          <div className="inline-flex items-center gap-1 bg-red-50 border border-red-200 rounded-lg p-0.5">
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDelete(report.id)}
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700 disabled:opacity-50 transition-colors"
                            >
                              {isDeleting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Check className="w-3 h-3" />}
                              Delete
                            </button>
                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2 py-1 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(report.id)}
                            aria-label="Delete report"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
