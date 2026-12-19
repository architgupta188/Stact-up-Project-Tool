import { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Target, Shield, Lightbulb, Users, BarChart3, Swords, TrendingUp,
  Landmark, Rocket, AlertTriangle, CheckCircle, Calendar,
  Loader2, ExternalLink, DollarSign, Award, Briefcase, Compass,
  ClipboardCheck, BookOpen, GraduationCap, FileText, Layers, ArrowRight
} from 'lucide-react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Label, Cell
} from 'recharts';
import { useAuthStore } from '../store/authStore';
import { fetchWithAuth } from '../lib/sse';

// Report sub-components
import SectionCard from '../components/report/SectionCard';
import EnhancedVerdict from '../components/report/EnhancedVerdict';
import ExecutiveSummary from '../components/report/ExecutiveSummary';
import DimensionScores from '../components/report/DimensionScores';
import RadarChartSection from '../components/report/RadarChartSection';
import MonetizationAnalysisSection from '../components/report/MonetizationAnalysis';
import CompetitionMatrix from '../components/report/CompetitionMatrix';
import MarketOpportunity from '../components/report/MarketOpportunity';
import RisksMitigation from '../components/report/RisksMitigation';
import FundingReadinessSection from '../components/report/FundingReadiness';
import YCAssessmentSection from '../components/report/YCAssessment';
import FounderAdvisor from '../components/report/FounderAdvisor';
import ExportActions from '../components/report/ExportActions';

const THREAT_BG = {
  low: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  medium: 'bg-amber-50 text-amber-700 border border-amber-200',
  high: 'bg-red-50 text-red-700 border border-red-200',
};

const GROWTH_BADGE = {
  high: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  medium: 'bg-amber-50 text-amber-700 border border-amber-200',
  low: 'bg-red-50 text-red-700 border border-red-200',
};

const ROLE_BADGE = {
  startup: { label: 'Startup Validation', cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  investor: { label: 'Investor Intelligence', cls: 'bg-blue-50 text-blue-700 border border-blue-200' },
  student: { label: 'Student Roadmap', cls: 'bg-violet-50 text-violet-700 border border-violet-200' },
};

function OpportunityMapTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-lg text-xs">
      <p className="font-semibold text-slate-900 mb-1">{item.sector}</p>
      <p className="text-slate-600 tabular-nums">Maturity: {item.maturity}/10</p>
      <p className="text-emerald-700 font-medium tabular-nums">Growth Rate: {item.growthRate}/10</p>
      {item.marketSize && (
        <p className="text-blue-700 font-medium mt-1 tabular-nums">Est. Size: {item.marketSize}</p>
      )}
    </div>
  );
}

const FUNDING_LABELS = [
  { key: 'bootstrapScore', label: 'Bootstrap' },
  { key: 'angelScore', label: 'Angel Investor' },
  { key: 'acceleratorScore', label: 'Accelerator' },
  { key: 'vcScore', label: 'Venture Capital' },
  { key: 'grantScore', label: 'Government Grant' },
];

function DetailedReportCTA({ title, description, sectionCount, onOpen }) {
  return (
    <div className="bg-gradient-to-br from-white via-white to-emerald-50/60 border border-emerald-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
      <div className="space-y-1 max-w-2xl">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
            <Layers className="w-3 h-3" />
            Full Analysis{sectionCount ? ` · ${sectionCount} Sections` : ''}
          </span>
        </div>
        <h3 className="font-syne text-lg font-bold text-slate-900">{title}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        onClick={onOpen}
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors shadow-sm shrink-0"
      >
        <span>Detailed Report</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}

export default function ReportPage({ isShared = false }) {
  const { reportId, shareToken } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [shareLink, setShareLink] = useState('');

  const viewMode = searchParams.get('view') === 'detailed' ? 'detailed' : 'summary';

  const setViewMode = (mode, scrollTop = false) => {
    const next = new URLSearchParams(searchParams);
    if (mode === 'detailed') {
      next.set('view', 'detailed');
    } else {
      next.delete('view');
    }
    setSearchParams(next, { replace: true });
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = isShared && shareToken
          ? await fetch(`/api/report/share/${shareToken}`)
          : await fetchWithAuth(`/api/report/${reportId}`);
        if (res.ok) {
          const data = await res.json();
          setReport(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [reportId, shareToken, isShared]);

  useEffect(() => {
    if (!isShared && report && report.role === 'student' && report.inputData?.intent === 'join') {
      navigate(`/discover/${reportId}`, { replace: true });
    }
  }, [report, reportId, isShared, navigate]);

  const handleShare = async () => {
    try {
      const res = await fetchWithAuth(`/api/report/${reportId}/share`, {
        method: 'POST',
      });
      if (!res.ok) return false;
      const data = await res.json();
      setShareLink(data.shareUrl);
      try {
        await navigator.clipboard.writeText(data.shareUrl);
      } catch {
        // Clipboard permission unavailable; banner still displays shareLink
      }
      return true;
    } catch {
      return false;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
      </div>
    );
  }

  if (!report || !report.outputData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
        <p className="text-slate-600">Report not found or still generating.</p>
        <Link to="/history" className="text-emerald-700 font-medium hover:underline text-sm">← Back to history</Link>
      </div>
    );
  }

  const output = report.outputData;
  const isStartup = output.role === 'startup';
  const sections = output.sections;
  const scores = isStartup ? output.dimensionScores : null;
  const roleBadge = ROLE_BADGE[output.role] || ROLE_BADGE.startup;

  const isDetailed = viewMode === 'detailed';
  const showRoleToggle = !(output.role === 'student' && !sections && output.discoveryData);

  const topFunding = isStartup && output.fundingReadiness
    ? [...FUNDING_LABELS]
        .map(item => ({ ...item, score: output.fundingReadiness[item.key] || 0 }))
        .sort((a, b) => b.score - a.score)[0]
    : null;

  const topMonetization = isStartup && output.monetizationAnalysis?.models?.length
    ? [...output.monetizationAnalysis.models]
        .sort((a, b) => (b.recommendationScore || 0) - (a.recommendationScore || 0))[0]
    : null;

  const sectorOverviewPreview = output.role === 'investor' && sections?.sectorOverview
    ? sections.sectorOverview.split(/\n\s*\n/)[0]
    : '';

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16 px-4 print:pt-4 print:pb-4 print:bg-white">
      <div className="max-w-5xl mx-auto space-y-6 print:space-y-4">
        {/* Header */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5 print-avoid-break">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="text-[11px] font-mono font-semibold text-emerald-700 tracking-widest uppercase">
                  INTELLIGENCE REPORT
                </span>
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold ${roleBadge.cls}`}>
                  {roleBadge.label}
                </span>
                {!isDetailed && showRoleToggle && (
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full font-medium bg-slate-100 text-slate-600 border border-slate-200">
                    Concise Brief
                  </span>
                )}
              </div>
              <h1 className="font-syne text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                {report.ideaName || 'Intelligence Report'}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Generated {new Date(report.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <ExportActions
              reportId={report.id}
              token={token}
              onShare={handleShare}
              shareLink={shareLink}
              reportData={report}
              isShared={isShared}
            />
          </div>

          {showRoleToggle && (
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
              <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200 w-fit">
                <button
                  type="button"
                  onClick={() => setViewMode('summary')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    !isDetailed
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Summary
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('detailed')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isDetailed
                      ? 'bg-white text-emerald-700 shadow-sm border border-emerald-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Detailed Report
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {isDetailed
                  ? 'Showing the full deep-dive report with every chart and section.'
                  : 'Showing the short executive summary first — switch anytime for full analysis.'}
              </p>
            </div>
          )}
        </div>

        {isShared && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 no-print">
            <p className="text-xs font-medium text-emerald-800">
              You are viewing a shared read-only VentureIQ report.
            </p>
            <Link to="/onboard" className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline shrink-0">
              Validate your own idea →
            </Link>
          </div>
        )}

        {shareLink && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-emerald-800 truncate">{shareLink}</p>
            <span className="text-xs text-emerald-700 font-semibold shrink-0">Copied!</span>
          </motion.div>
        )}

        {/* ═══════════════ STARTUP REPORT ═══════════════ */}
        {isStartup && (
          <>
            {/* 1. Enhanced Verdict — Visually Dominant */}
            {output.compositeScore !== undefined && (
              <EnhancedVerdict
                verdict={output.verdict}
                score={output.compositeScore}
                rationale={output.verdictRationale}
                confidence={output.confidencePercentage}
                topReasons={output.topVerdictReasons}
                pivotStrategy={output.pivotStrategy}
                keySuccessFactor={output.keySuccessFactor}
              />
            )}

            {/* 2. Executive Summary */}
            {output.executiveSummary && (
              <ExecutiveSummary summary={output.executiveSummary} />
            )}

            {/* ── CONCISE SUMMARY VIEW (Default) ── */}
            {!isDetailed && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Market Snapshot */}
                  {sections.marketOpportunity && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                            <BarChart3 className="w-4 h-4 text-emerald-600" />
                          </div>
                          <h3 className="font-syne font-bold text-sm text-slate-900">Market Snapshot</h3>
                        </div>
                        {sections.marketOpportunity.opportunityScore != null && (
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border tabular-nums ${
                            sections.marketOpportunity.opportunityScore >= 70
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : sections.marketOpportunity.opportunityScore >= 40
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}>
                            Score {sections.marketOpportunity.opportunityScore}/100
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { label: 'TAM', value: sections.marketOpportunity.tamEstimate, cagr: sections.marketOpportunity.tamCagr },
                          { label: 'SAM', value: sections.marketOpportunity.samEstimate, cagr: sections.marketOpportunity.samCagr },
                          { label: 'SOM', value: sections.marketOpportunity.somEstimate, cagr: sections.marketOpportunity.somCagr },
                        ].map(item => (
                          <div key={item.label} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                            <div className="text-[10px] font-mono font-semibold text-slate-500 uppercase">{item.label}</div>
                            <div className="font-syne text-lg font-bold text-slate-900 mt-0.5 tabular-nums">{item.value || '—'}</div>
                            {item.cagr && <div className="text-[10px] font-medium text-emerald-700 mt-0.5 tabular-nums">{item.cagr} CAGR</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Funding & Monetization Snapshot */}
                  {(topFunding || topMonetization) && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-3 print-avoid-break">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                          <DollarSign className="w-4 h-4 text-blue-600" />
                        </div>
                        <h3 className="font-syne font-bold text-sm text-slate-900">Best Paths</h3>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {topFunding && (
                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                            <div className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Funding Fit</div>
                            <div className="text-sm font-semibold text-slate-900 mt-1">{topFunding.label}</div>
                            <div className="text-xs font-semibold text-emerald-700 mt-0.5 tabular-nums">{topFunding.score}/100 fit</div>
                          </div>
                        )}
                        {topMonetization && (
                          <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                            <div className="text-[10px] font-mono font-semibold text-slate-500 uppercase">Monetization</div>
                            <div className="text-sm font-semibold text-slate-900 mt-1">{topMonetization.model}</div>
                            <div className="text-xs font-semibold text-blue-700 mt-0.5 tabular-nums">{topMonetization.recommendationScore}/10 score</div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Top Risks Snapshot */}
                  {sections.risks?.length > 0 && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-200 flex items-center justify-center">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                          </div>
                          <h3 className="font-syne font-bold text-sm text-slate-900">Top Risks</h3>
                        </div>
                        <span className="text-[11px] font-medium text-slate-500 tabular-nums">
                          Top {Math.min(3, sections.risks.length)} of {sections.risks.length}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {sections.risks.slice(0, 3).map((r, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                            <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${THREAT_BG[r.severity] || THREAT_BG.medium}`}>
                              {r.severity}
                            </span>
                            <span className="line-clamp-2">{r.risk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* YC Partner Take Snapshot */}
                  {output.ycAssessment && (
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
                            <Award className="w-4 h-4 text-amber-600" />
                          </div>
                          <h3 className="font-syne font-bold text-sm text-slate-900">YC-Style Take</h3>
                        </div>
                        {output.ycAssessment.overallGrade && (
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
                            Grade {output.ycAssessment.overallGrade}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed italic line-clamp-4">
                        &ldquo;{output.ycAssessment.assessmentParagraph}&rdquo;
                      </p>
                    </div>
                  )}
                </div>

                {/* Government Schemes Spotlight (Core Differentiator) */}
                {sections.governmentSchemes?.length > 0 && (
                  <div className="bg-gradient-to-br from-white via-white to-blue-50/50 border border-blue-200/90 rounded-2xl p-5 shadow-sm print-avoid-break">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                          <Landmark className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-syne font-bold text-sm text-slate-900">
                              Eligible Government Schemes
                            </h3>
                            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                              Non-Dilutive Support
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            Grants, subsidies &amp; programs matched to your industry, stage, and region.
                          </p>
                        </div>
                      </div>
                      {sections.governmentSchemes.length > 3 && (
                        <button
                          type="button"
                          onClick={() => setViewMode('detailed', true)}
                          className="text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline no-print"
                        >
                          View all {sections.governmentSchemes.length} →
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {sections.governmentSchemes.slice(0, 3).map((s, i) => (
                        <div
                          key={i}
                          className="bg-white border border-slate-200/90 rounded-xl p-3.5 flex flex-col justify-between gap-2 hover:border-blue-300 transition-colors"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-xs text-slate-900 leading-snug">{s.name}</h4>
                              {s.link && (
                                <a
                                  href={s.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-blue-600 hover:text-blue-700 shrink-0 mt-0.5"
                                  title="Open official scheme link"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <p className="text-[11px] font-medium text-emerald-700 leading-snug line-clamp-2">
                              {s.benefit}
                            </p>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-snug line-clamp-2 pt-2 border-t border-slate-100">
                            <span className="font-medium text-slate-700">Eligibility:</span> {s.eligibility}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Final Verdict */}
                {sections.finalVerdict && (
                  <div className="bg-white border border-slate-200 border-l-4 border-l-emerald-500 rounded-2xl p-5 shadow-sm print-avoid-break">
                    <div className="text-[11px] font-mono font-semibold text-emerald-700 uppercase tracking-wider mb-1.5">
                      Bottom Line
                    </div>
                    <p className="text-sm leading-7 font-medium text-slate-800">{sections.finalVerdict}</p>
                  </div>
                )}

                <DetailedReportCTA
                  title="Want the complete deep-dive analysis?"
                  description="Open the full report to inspect all 10 validation dimensions, the interactive Performance Radar, monetization breakdown, Competition Matrix, Problem & Audience analysis, Industry Trends, full Government Scheme details, MVP plan, Risks, Funding Readiness, YC Partner grades, and the 30-Day Action Plan."
                  sectionCount={14}
                  onOpen={() => setViewMode('detailed', true)}
                />

                {!isShared && <FounderAdvisor reportId={report.id} role="startup" />}
              </>
            )}

            {/* ── FULL DETAILED REPORT VIEW ── */}
            {isDetailed && (
              <>
            {/* 3. Dimension Scores — Visual Cards */}
            {scores && Object.keys(scores).length > 0 && (
              <SectionCard title="Validation Dimensions" icon={BarChart3} badge={`${Object.keys(scores).length} metrics`}>
                <DimensionScores scores={scores} />
              </SectionCard>
            )}

            {/* 4. Interactive Radar Chart — 2× Larger */}
            {scores && Object.keys(scores).length > 0 && (
              <SectionCard title="Performance Radar" icon={Target}>
                <RadarChartSection scores={scores} />
              </SectionCard>
            )}

            {/* 5. Monetization Analysis */}
            {output.monetizationAnalysis && (
              <SectionCard title="Monetization Analysis" icon={DollarSign} badge="NEW">
                <MonetizationAnalysisSection data={output.monetizationAnalysis} />
              </SectionCard>
            )}

            {/* 6. Market Opportunity — Premium Cards */}
            {sections.marketOpportunity && (
              <SectionCard title="Market Opportunity" icon={BarChart3} defaultOpen={true}>
                <MarketOpportunity data={sections.marketOpportunity} />
              </SectionCard>
            )}

            {/* 7. Competition Matrix */}
            {sections.competitionAnalysis?.competitors?.length > 0 && (
              <SectionCard title="Competition Landscape" icon={Swords}>
                <CompetitionMatrix
                  competitors={sections.competitionAnalysis.competitors}
                  startupName={report.ideaName || 'Your Startup'}
                />

                {/* Traditional competitor cards */}
                <div className="space-y-3 mt-6">
                  <h4 className="text-[11px] font-mono font-semibold text-slate-500 tracking-widest uppercase">COMPETITOR PROFILES</h4>
                  {sections.competitionAnalysis.competitors.map((c, i) => (
                    <div key={i} className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h4 className="font-semibold text-sm text-slate-900">{c.name}</h4>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${THREAT_BG[c.threat] || THREAT_BG.medium}`}>
                          {c.threat} threat
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{c.description}</p>
                      <p className="text-xs font-medium text-emerald-700 mt-1.5">Gap: {c.differentiator}</p>
                    </div>
                  ))}
                  {sections.competitionAnalysis.positioning && (
                    <p className="text-sm leading-7 mt-2 text-slate-600">{sections.competitionAnalysis.positioning}</p>
                  )}
                </div>
              </SectionCard>
            )}

            {/* 8. Idea Summary */}
            {sections.ideaSummary && (
              <SectionCard title="Idea Summary" icon={Lightbulb} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.ideaSummary}</p>
              </SectionCard>
            )}

            {/* 9. Problem Analysis */}
            {sections.problemAnalysis && (
              <SectionCard title="Problem Analysis" icon={Target} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.problemAnalysis}</p>
              </SectionCard>
            )}

            {/* 10. Target Audience */}
            {sections.targetAudienceAnalysis && (
              <SectionCard title="Target Audience" icon={Users} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.targetAudienceAnalysis}</p>
              </SectionCard>
            )}

            {/* 11. Industry Trends */}
            {sections.industryTrends?.length > 0 && (
              <SectionCard title="Industry Trends" icon={TrendingUp} defaultOpen={false}>
                <div className="space-y-3 mt-3">
                  {sections.industryTrends.map((t, i) => (
                    <div key={i} className="bg-slate-50/70 border border-slate-200 border-l-4 border-l-emerald-500 rounded-xl p-3.5">
                      <h4 className="text-sm font-semibold text-slate-900">{t.title}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{t.summary}</p>
                      {t.source && <p className="text-xs font-medium text-emerald-700 mt-1.5">— {t.source}</p>}
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {/* 12. Government Schemes */}
            {sections.governmentSchemes?.length > 0 && (
              <SectionCard title="Government Schemes" icon={Landmark} defaultOpen={false}>
                <div className="space-y-3 mt-3">
                  {sections.governmentSchemes.map((s, i) => (
                    <div key={i} className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                      <h4 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
                        {s.name}
                        {s.link && (
                          <a href={s.link} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{s.description}</p>
                      <div className="flex flex-wrap gap-4 mt-2.5 text-xs text-slate-700">
                        <span><strong className="text-slate-900">Eligibility:</strong> {s.eligibility}</span>
                        <span><strong className="text-slate-900">Benefit:</strong> {s.benefit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {/* 13. MVP Suggestions */}
            {sections.mvpSuggestions && (
              <SectionCard title="MVP Suggestions" icon={Rocket} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.mvpSuggestions}</p>
              </SectionCard>
            )}

            {/* 14. Risks & Mitigation — Redesigned */}
            {sections.risks?.length > 0 && (
              <SectionCard title="Risks & Mitigations" icon={AlertTriangle} badge={`${sections.risks.length} risks`}>
                <RisksMitigation risks={sections.risks} />
              </SectionCard>
            )}

            {/* 15. Recommendations */}
            {sections.recommendations?.length > 0 && (
              <SectionCard title="Recommendations" icon={CheckCircle} defaultOpen={false}>
                <div className="space-y-2.5 mt-3">
                  {sections.recommendations.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex gap-3 p-3.5 rounded-xl bg-slate-50/70 border border-slate-200"
                    >
                      <div className="w-7 h-7 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
                        {r.priority}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{r.action}</p>
                        <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{r.reason}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </SectionCard>
            )}

            {/* 16. Funding Readiness — New */}
            {output.fundingReadiness && (
              <SectionCard title="Funding Readiness" icon={Briefcase} badge="NEW">
                <FundingReadinessSection data={output.fundingReadiness} />
              </SectionCard>
            )}

            {/* 17. Funding Fit (original text) */}
            {sections.fundingFit && !output.fundingReadiness && (
              <SectionCard title="Funding Fit" icon={Shield} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.fundingFit}</p>
              </SectionCard>
            )}

            {/* 18. YC-Style Assessment — New */}
            {output.ycAssessment && (
              <SectionCard title="Investor Review" icon={Award} badge="YC-STYLE">
                <YCAssessmentSection data={output.ycAssessment} />
              </SectionCard>
            )}

            {/* 19. 30-Day Action Plan */}
            {sections.actionPlan?.length > 0 && (
              <SectionCard title="30-Day Action Plan" icon={Calendar} defaultOpen={false}>
                <div className="relative mt-4">
                  {/* Timeline line */}
                  <div className="absolute left-[15px] top-0 bottom-0 w-px bg-slate-200" />

                  <div className="space-y-4">
                    {sections.actionPlan.map((week) => (
                      <motion.div
                        key={week.week}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: week.week * 0.08 }}
                        className="relative pl-10"
                      >
                        {/* Timeline dot */}
                        <div className="absolute left-[10px] top-1.5 w-[11px] h-[11px] rounded-full bg-emerald-600 border-2 border-white ring-2 ring-emerald-200" />

                        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                          <h4 className="font-semibold text-sm text-slate-900 flex items-center gap-2">
                            <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md tabular-nums">
                              WEEK {week.week}
                            </span>
                            {week.goal}
                          </h4>
                          <ul className="mt-2.5 space-y-1.5">
                            {week.tasks?.map((task, ti) => (
                              <li key={ti} className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                {task}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </SectionCard>
            )}

            {/* 20. Final Verdict */}
            {sections.finalVerdict && (
              <SectionCard title="Final Verdict" icon={Target}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line font-medium text-slate-800">{sections.finalVerdict}</p>
              </SectionCard>
            )}

            {/* 21. AI Founder Advisor */}
            {!isShared && <FounderAdvisor reportId={report.id} role="startup" />}
              </>
            )}
          </>
        )}

        {/* ═══════════════ INVESTOR REPORT ═══════════════ */}
        {output.role === 'investor' && sections && !isDetailed && (
          <>
            {sectorOverviewPreview && (
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm print-avoid-break">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                  <h3 className="font-syne font-bold text-base text-slate-900">Executive Sector Brief</h3>
                </div>
                <p className="text-sm leading-7 text-slate-700">{sectorOverviewPreview}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sections.trendingCategories?.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                      </div>
                      <h3 className="font-syne font-bold text-sm text-slate-900">Top Trends</h3>
                    </div>
                    <span className="text-[11px] text-slate-500 tabular-nums">
                      Top {Math.min(3, sections.trendingCategories.length)} of {sections.trendingCategories.length}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {sections.trendingCategories.slice(0, 3).map((cat, i) => (
                      <div key={i} className="flex items-center justify-between gap-2 text-xs bg-slate-50 border border-slate-200/80 rounded-xl px-3 py-2">
                        <span className="font-semibold text-slate-900 truncate">{cat.name}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold capitalize shrink-0 ${GROWTH_BADGE[cat.growthSignal] || GROWTH_BADGE.low}`}>
                          {cat.growthSignal}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(sections.sectorsToWatch?.length > 0 || sections.redFlags?.length > 0) && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 print-avoid-break">
                  {sections.sectorsToWatch?.length > 0 && (
                    <div>
                      <h3 className="font-syne font-bold text-sm text-slate-900 mb-2">Sectors to Watch</h3>
                      <div className="flex flex-wrap gap-1.5">
                        {sections.sectorsToWatch.slice(0, 5).map((s, i) => (
                          <span key={i} className="text-[11px] px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-medium">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {sections.redFlags?.length > 0 && (
                    <div>
                      <h3 className="font-syne font-bold text-sm text-slate-900 mb-2">Key Red Flags</h3>
                      <ul className="space-y-1.5">
                        {sections.redFlags.slice(0, 2).map((rf, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0" />
                            <span>{rf.flag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {sections.dueDiligenceAngles?.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                    <ClipboardCheck className="w-4 h-4 text-blue-600" />
                  </div>
                  <h3 className="font-syne font-bold text-sm text-slate-900">Top Due Diligence Checks</h3>
                </div>
                <div className="space-y-2">
                  {sections.dueDiligenceAngles.slice(0, 3).map((angle, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                      <span className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center text-[10px] font-bold shrink-0 tabular-nums">
                        {i + 1}
                      </span>
                      <span>{angle}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <DetailedReportCTA
              title="Want the full sector research deck?"
              description="Open the detailed report for the complete Sector Overview, all Trending Categories, interactive Opportunity Map scatter chart, full Due Diligence checklist, Red Flags, and Policy Impact analysis."
              sectionCount={7}
              onOpen={() => setViewMode('detailed', true)}
            />

            {!isShared && <FounderAdvisor reportId={report.id} role="investor" />}
          </>
        )}

        {output.role === 'investor' && sections && isDetailed && (
          <>
            {sections.sectorOverview && (
              <SectionCard title="Sector Overview" icon={BarChart3}>
                <p className="text-sm sm:text-[15px] leading-7 mt-3 whitespace-pre-line text-slate-700">
                  {sections.sectorOverview}
                </p>
              </SectionCard>
            )}

            {sections.trendingCategories?.length > 0 && (
              <SectionCard
                title="Trending Categories"
                icon={TrendingUp}
                badge={`${sections.trendingCategories.length} themes`}
                badgeColor="bg-blue-50 text-blue-700 border border-blue-200"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
                  {sections.trendingCategories.map((cat, i) => (
                    <div
                      key={i}
                      className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:border-slate-300 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-sm text-slate-900">{cat.name}</h4>
                        <span
                          className={`text-[11px] px-2.5 py-0.5 rounded-full font-semibold capitalize shrink-0 ${
                            GROWTH_BADGE[cat.growthSignal] || GROWTH_BADGE.low
                          }`}
                        >
                          {cat.growthSignal} growth
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{cat.description}</p>
                      {cat.examples?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3 pt-3 border-t border-slate-100">
                          {cat.examples.map((ex, j) => (
                            <span
                              key={j}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 font-medium"
                            >
                              {ex}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.opportunityMap?.length > 0 && (
              <SectionCard
                title="Opportunity Map"
                icon={Compass}
                badge={`${sections.opportunityMap.length} sub-sectors`}
                badgeColor="bg-blue-50 text-blue-700 border border-blue-200"
              >
                <div className="h-[340px] mt-4 bg-white border border-slate-200 rounded-xl p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 24, bottom: 28, left: 16 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis
                        type="number"
                        dataKey="maturity"
                        domain={[0, 10]}
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={{ stroke: '#CBD5E1' }}
                        tickLine={{ stroke: '#CBD5E1' }}
                      >
                        <Label value="Market Maturity →" position="bottom" offset={10} style={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
                      </XAxis>
                      <YAxis
                        type="number"
                        dataKey="growthRate"
                        domain={[0, 10]}
                        tick={{ fontSize: 11, fill: '#64748B' }}
                        axisLine={{ stroke: '#CBD5E1' }}
                        tickLine={{ stroke: '#CBD5E1' }}
                      >
                        <Label value="Growth Rate →" angle={-90} position="left" offset={0} style={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
                      </YAxis>
                      <Tooltip
                        cursor={{ strokeDasharray: '3 3', stroke: '#CBD5E1' }}
                        content={<OpportunityMapTooltip />}
                      />
                      <Scatter data={sections.opportunityMap}>
                        {sections.opportunityMap.map((entry, idx) => (
                          <Cell
                            key={`opp-${idx}`}
                            fill={(entry.growthRate || 0) >= 7 ? '#10B981' : '#3B82F6'}
                            r={8}
                            stroke="#FFFFFF"
                            strokeWidth={2}
                          />
                        ))}
                      </Scatter>
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>

                {/* Scatter Legend */}
                <div className="flex flex-wrap items-center justify-center gap-5 mt-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    <span className="text-xs text-slate-600">High Growth (≥7/10)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    <span className="text-xs text-slate-600">Emerging / Steady Growth</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-4">
                  {sections.opportunityMap.map((opp, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <h4 className="font-semibold text-sm text-slate-900">{opp.sector}</h4>
                        {opp.marketSize && (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold tabular-nums shrink-0">
                            {opp.marketSize}
                          </span>
                        )}
                      </div>
                      <div className="space-y-2.5">
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-500 font-medium">Market Maturity</span>
                            <span className="font-semibold text-slate-900 tabular-nums">{opp.maturity}/10</span>
                          </div>
                          <div className="score-bar">
                            <div
                              className="score-bar-fill bg-blue-500"
                              style={{ width: `${Math.min(100, Math.max(0, (opp.maturity || 0) * 10))}%` }}
                            />
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-500 font-medium">Growth Rate</span>
                            <span className="font-semibold text-emerald-700 tabular-nums">{opp.growthRate}/10</span>
                          </div>
                          <div className="score-bar">
                            <div
                              className="score-bar-fill bg-emerald-500"
                              style={{ width: `${Math.min(100, Math.max(0, (opp.growthRate || 0) * 10))}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.sectorsToWatch?.length > 0 && (
              <SectionCard
                title="Sectors to Watch"
                icon={Target}
                badge={`${sections.sectorsToWatch.length} sectors`}
                badgeColor="bg-blue-50 text-blue-700 border border-blue-200"
              >
                <div className="flex flex-wrap gap-2.5 mt-4">
                  {sections.sectorsToWatch.map((sector, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50/80 border border-blue-200 text-sm text-blue-800 font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0" />
                      {sector}
                    </span>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.dueDiligenceAngles?.length > 0 && (
              <SectionCard
                title="Due Diligence Angles"
                icon={ClipboardCheck}
                badge={`${sections.dueDiligenceAngles.length} checks`}
                badgeColor="bg-blue-50 text-blue-700 border border-blue-200"
              >
                <div className="space-y-2.5 mt-4">
                  {sections.dueDiligenceAngles.map((angle, i) => (
                    <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50/80 border border-slate-200">
                      <div className="w-6 h-6 rounded-full bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center text-xs font-bold tabular-nums shrink-0 mt-0.5">
                        {i + 1}
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">{angle}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.redFlags?.length > 0 && (
              <SectionCard
                title="Red Flags"
                icon={AlertTriangle}
                badge={`${sections.redFlags.length} flags`}
                badgeColor="bg-red-50 text-red-700 border border-red-200"
                defaultOpen={false}
              >
                <div className="space-y-3 mt-4">
                  {sections.redFlags.map((rf, i) => (
                    <div
                      key={i}
                      className="bg-white border border-slate-200 border-l-4 border-l-red-500 rounded-xl p-4 shadow-sm"
                    >
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200 font-semibold">
                          Warning
                        </span>
                        <p className="text-sm font-semibold text-slate-900">{rf.flag}</p>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{rf.detail}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.policyImpact && (
              <SectionCard title="Policy Impact" icon={Landmark} defaultOpen={false}>
                <div className="mt-4 bg-slate-50/80 border border-slate-200 rounded-xl p-4">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[11px] font-semibold text-blue-700 mb-2.5">
                    <Landmark className="w-3 h-3" />
                    Regulatory & Policy Lens
                  </div>
                  <p className="text-sm leading-7 whitespace-pre-line text-slate-700">{sections.policyImpact}</p>
                </div>
              </SectionCard>
            )}

            {!isShared && <FounderAdvisor reportId={report.id} role="investor" />}
          </>
        )}

        {/* ═══════════════ STUDENT REPORT ═══════════════ */}
        {output.role === 'student' && sections && !isDetailed && (
          <>
            {sections.ideaMatches?.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                <div className="flex items-center gap-2 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-violet-50 border border-violet-200 flex items-center justify-center">
                    <Lightbulb className="w-4 h-4 text-violet-600" />
                  </div>
                  <h3 className="font-syne font-bold text-base text-slate-900">Top Startup Ideas For You</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {sections.ideaMatches.slice(0, 3).map((idea, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 flex flex-col justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-sm text-slate-900 mb-1 tabular-nums">#{idea.rank} {idea.name}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">{idea.description}</p>
                      </div>
                      <span className="text-[11px] font-medium text-violet-700">Budget: {idea.budgetRequired}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {sections.skillsToLearn?.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm print-avoid-break">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <Target className="w-4 h-4 text-emerald-600" />
                  </div>
                  <h3 className="font-syne font-bold text-sm text-slate-900">Priority Skills</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {sections.skillsToLearn.slice(0, 3).map((s, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-200/80 rounded-xl p-3">
                      <p className="text-xs font-semibold text-slate-900">{s.priority}. {s.skill}</p>
                      <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">{s.resource}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <DetailedReportCTA
              title="Ready for the full learning & MVP blueprint?"
              description="Open the detailed report for the full 90-Day MVP Roadmap, complete Skills list, Free Resources & Tools, Student Programs & Incubators, and step-by-step Validation Guide."
              sectionCount={6}
              onOpen={() => setViewMode('detailed', true)}
            />

            {!isShared && <FounderAdvisor reportId={report.id} role="student" />}
          </>
        )}

        {output.role === 'student' && sections && isDetailed && (
          <>
            {sections.ideaMatches?.length > 0 && (
              <SectionCard title="Startup Ideas For You" icon={Lightbulb}>
                <div className="space-y-4 mt-4">
                  {sections.ideaMatches.map((idea, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h4 className="font-semibold text-sm text-slate-900 tabular-nums">#{idea.rank} {idea.name}</h4>
                        <span
                          className={`text-xs px-2.5 py-0.5 rounded-full font-medium border ${
                            idea.feasibility === 'Beginner'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : idea.feasibility === 'Intermediate'
                              ? 'bg-amber-50 text-amber-700 border-amber-200'
                              : 'bg-red-50 text-red-700 border-red-200'
                          }`}
                        >
                          {idea.feasibility}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{idea.description}</p>
                      <div className="flex flex-wrap gap-4 mt-2.5 text-xs text-slate-700">
                        <span>💰 {idea.budgetRequired}</span>
                        <span>⚠️ {idea.keyChallenge}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.mvpRoadmap?.length > 0 && (
              <SectionCard title="90-Day MVP Roadmap" icon={Calendar} badge="3 months">
                <div className="space-y-4 mt-4">
                  {sections.mvpRoadmap.map((month) => (
                    <div key={month.month} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm">
                      <h4 className="font-semibold text-sm text-slate-900 flex items-center gap-2 mb-3">
                        <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-violet-50 border border-violet-200 text-violet-700 tabular-nums">
                          MONTH {month.month}
                        </span>
                        {month.goal}
                      </h4>
                      <div className="space-y-2">
                        {month.tasks?.map((t, ti) => (
                          <div key={ti} className="flex items-center justify-between gap-3 text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                            <span className="text-slate-700">{t.task}</span>
                            {t.category && (
                              <span className="px-2.5 py-0.5 rounded-full bg-violet-50 border border-violet-200 text-violet-700 font-medium shrink-0">
                                {t.category}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.skillsToLearn?.length > 0 && (
              <SectionCard title="Skills to Learn" icon={Target}>
                <div className="space-y-2.5 mt-4">
                  {sections.skillsToLearn.map((s, i) => (
                    <div key={i} className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50/70 border border-slate-200">
                      <div className="w-6 h-6 rounded-full bg-violet-50 border border-violet-200 text-violet-700 flex items-center justify-center text-xs font-bold tabular-nums shrink-0">
                        {s.priority}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{s.skill}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{s.resource}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.freeResources?.length > 0 && (
              <SectionCard title="Free Resources & Tools" icon={BookOpen} defaultOpen={false}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                  {sections.freeResources.map((resItem, i) => (
                    <div key={i} className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-semibold text-sm text-slate-900">{resItem.name}</h4>
                        {resItem.url && (
                          <a href={resItem.url} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:text-emerald-700 shrink-0">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{resItem.description}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.studentPrograms?.length > 0 && (
              <SectionCard title="Student Programs & Incubators" icon={GraduationCap} defaultOpen={false}>
                <div className="space-y-3 mt-4">
                  {sections.studentPrograms.map((prog, i) => (
                    <div key={i} className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                      <h4 className="font-semibold text-sm text-slate-900">{prog.name}</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{prog.description}</p>
                      <p className="text-xs text-violet-700 mt-2">
                        <strong>Eligibility:</strong> {prog.eligibility}
                      </p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}

            {sections.validationGuide && (
              <SectionCard title="Validation Guide" icon={CheckCircle} defaultOpen={false}>
                <p className="text-sm leading-7 mt-3 whitespace-pre-line text-slate-600">{sections.validationGuide}</p>
              </SectionCard>
            )}

            {!isShared && <FounderAdvisor reportId={report.id} role="student" />}
          </>
        )}

        {/* ═══════════════ SHARED STUDENT DISCOVERY ═══════════════ */}
        {output.role === 'student' && !sections && output.discoveryData && (
          <>
            {output.discoveryData.aiMatchSummary && (
              <SectionCard title="AI Match Summary" icon={GraduationCap}>
                <div className="mt-3 space-y-2.5 text-sm">
                  <p className="text-slate-600 leading-relaxed">{output.discoveryData.aiMatchSummary.recommendation}</p>
                  <div className="flex flex-wrap gap-2.5 text-xs pt-2">
                    <span className="px-2.5 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 font-medium">
                      Top Domain: {output.discoveryData.aiMatchSummary.topDomain}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium">
                      Top Role: {output.discoveryData.aiMatchSummary.topRole}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 font-medium tabular-nums">
                      Profile Strength: {output.discoveryData.aiMatchSummary.profileStrength}%
                    </span>
                  </div>
                </div>
              </SectionCard>
            )}
            {output.discoveryData.recommendedStartups?.length > 0 && (
              <SectionCard title="Recommended Startups" icon={Rocket}>
                <div className="space-y-3 mt-3">
                  {output.discoveryData.recommendedStartups.map((st, i) => (
                    <div key={st.id || i} className="bg-slate-50/70 border border-slate-200 rounded-xl p-4">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-semibold text-sm text-slate-900">{st.name}</h4>
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold tabular-nums">
                          {st.matchScore}% match
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{st.description}</p>
                      <p className="text-xs text-violet-700 font-medium mt-1.5">{st.whyMatch}</p>
                    </div>
                  ))}
                </div>
              </SectionCard>
            )}
          </>
        )}
      </div>
    </div>
  );
}
