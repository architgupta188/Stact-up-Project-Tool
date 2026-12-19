import { useState } from 'react';
import { Share2, FileText, Presentation, FileSpreadsheet, Download, Check } from 'lucide-react';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default function ExportActions({ onShare, reportData, isShared = false }) {
  const [exporting, setExporting] = useState('');
  const [copied, setCopied] = useState(false);

  const handleExportPDF = () => {
    setExporting('pdf');
    setTimeout(() => {
      window.print();
      setExporting('');
    }, 100);
  };

  const generateExportContent = (type) => {
    const output = reportData?.outputData;
    if (!output) return;

    const role = output.role || reportData.role || 'startup';
    const sections = output.sections || {};
    const score = output.compositeScore;
    const verdict = output.verdict;
    const title = escapeHtml(
      reportData.ideaName ||
      (role === 'investor' ? 'Investor Sector Intelligence' : role === 'student' ? 'Student Startup Roadmap' : 'Startup Idea')
    );

    const buildRoleSections = () => {
      if (role === 'investor') {
        return [
          { heading: 'Sector Overview', body: `<p>${escapeHtml(sections.sectorOverview)}</p>` },
          {
            heading: 'Trending Categories',
            body: (sections.trendingCategories || [])
              .map(c => `<p><strong>${escapeHtml(c.name)} (${escapeHtml(c.growthSignal)} growth):</strong> ${escapeHtml(c.description)}</p>`)
              .join(''),
          },
          {
            heading: 'Red Flags',
            body: (sections.redFlags || [])
              .map(r => `<p><strong>${escapeHtml(r.flag)}:</strong> ${escapeHtml(r.detail)}</p>`)
              .join(''),
          },
          { heading: 'Policy Impact', body: `<p>${escapeHtml(sections.policyImpact)}</p>` },
          {
            heading: 'Due Diligence Angles',
            body: (sections.dueDiligenceAngles || []).map(d => `<p>• ${escapeHtml(d)}</p>`).join(''),
          },
        ];
      }

      if (role === 'student') {
        return [
          {
            heading: 'Startup Ideas For You',
            body: (sections.ideaMatches || [])
              .map(i => `<p><strong>#${escapeHtml(i.rank)} ${escapeHtml(i.name)} (${escapeHtml(i.feasibility)}):</strong> ${escapeHtml(i.description)} <em>Budget: ${escapeHtml(i.budgetRequired)}</em></p>`)
              .join(''),
          },
          {
            heading: 'Skills to Learn',
            body: (sections.skillsToLearn || [])
              .map(s => `<p><strong>${escapeHtml(s.priority)}. ${escapeHtml(s.skill)}:</strong> ${escapeHtml(s.resource)}</p>`)
              .join(''),
          },
          {
            heading: '90-Day MVP Roadmap',
            body: (sections.mvpRoadmap || [])
              .map(m => `<p><strong>Month ${escapeHtml(m.month)}: ${escapeHtml(m.goal)}</strong><br/>${(m.tasks || []).map(t => escapeHtml(t.task)).join(', ')}</p>`)
              .join(''),
          },
          { heading: 'Validation Guide', body: `<p>${escapeHtml(sections.validationGuide)}</p>` },
        ];
      }

      return [
        { heading: 'Idea Summary', body: `<p>${escapeHtml(sections.ideaSummary)}</p>` },
        { heading: 'Problem Analysis', body: `<p>${escapeHtml(sections.problemAnalysis)}</p>` },
        { heading: 'Target Audience', body: `<p>${escapeHtml(sections.targetAudienceAnalysis)}</p>` },
        {
          heading: 'Market Opportunity',
          body: `<p>TAM: ${escapeHtml(sections.marketOpportunity?.tamEstimate || '—')} | SAM: ${escapeHtml(sections.marketOpportunity?.samEstimate || '—')} | SOM: ${escapeHtml(sections.marketOpportunity?.somEstimate || '—')}</p><p>${escapeHtml(sections.marketOpportunity?.narrative)}</p>`,
        },
        { heading: 'Competition', body: `<p>${escapeHtml(sections.competitionAnalysis?.positioning)}</p>` },
        { heading: 'MVP Strategy', body: `<p>${escapeHtml(sections.mvpSuggestions)}</p>` },
        {
          heading: 'Risks & Mitigation',
          body: (sections.risks || [])
            .map(r => `<p><strong>[${escapeHtml((r.severity || 'medium').toUpperCase())}]</strong> ${escapeHtml(r.risk)}: ${escapeHtml(r.mitigation)}</p>`)
            .join(''),
        },
        {
          heading: 'Recommendations',
          body: (sections.recommendations || [])
            .map(r => `<p>${escapeHtml(r.priority)}. ${escapeHtml(r.action)} — ${escapeHtml(r.reason)}</p>`)
            .join(''),
        },
        { heading: 'Funding', body: `<p>${escapeHtml(output.fundingReadiness?.recommendation || sections.fundingFit)}</p>` },
        {
          heading: '30-Day Action Plan',
          body: (sections.actionPlan || [])
            .map(w => `<p><strong>Week ${escapeHtml(w.week)}: ${escapeHtml(w.goal)}</strong><br/>${(w.tasks || []).map(escapeHtml).join(', ')}</p>`)
            .join(''),
        },
        { heading: 'Final Verdict', body: `<p>${escapeHtml(sections.finalVerdict)}</p>` },
      ];
    };

    const blocks = buildRoleSections().filter(b => b.body && b.body !== '<p></p>');
    let content = '';

    if (type === 'pitch') {
      const heroMeta = role === 'startup' && score != null
        ? `<p>Score: <span class="score">${escapeHtml(score)}/100</span> | Verdict: ${escapeHtml(verdict?.toUpperCase() || 'N/A')}</p>`
        : `<p>Intelligence Report (${escapeHtml(role.toUpperCase())})</p>`;

      content = `
<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title} - Pitch Deck</title>
<style>
body{font-family:'Helvetica Neue',sans-serif;margin:0;padding:40px;background:#0a0b10;color:#fff}
.slide{page-break-after:always;min-height:90vh;display:flex;flex-direction:column;justify-content:center;padding:60px}
h1{font-size:48px;margin-bottom:20px;color:#00DF82}
h2{font-size:32px;margin-bottom:16px;color:#00A3FF}
p{font-size:18px;line-height:1.6;color:#94a3b8}
.score{font-size:72px;color:#00DF82;font-weight:bold}
</style></head><body>
<div class="slide"><h1>${title}</h1><p>Intelligence Report — VentureIQ</p>${heroMeta}</div>
${blocks.slice(0, 6).map(b => `<div class="slide"><h2>${b.heading}</h2>${b.body}</div>`).join('\n')}
</body></html>`;
    } else if (type === 'memo') {
      const scoreBadge = role === 'startup' && score != null
        ? `<div class="score-box"><div class="value">${escapeHtml(score)}/100</div><div>Score</div></div>`
        : '';
      content = `
<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title} - Intelligence Memo</title>
<style>
body{font-family:'Helvetica Neue',sans-serif;max-width:800px;margin:0 auto;padding:40px;background:#fff;color:#1a1a1a}
h1{font-size:28px;border-bottom:2px solid #00DF82;padding-bottom:10px}
h2{font-size:18px;color:#333;margin-top:30px}
p{font-size:14px;line-height:1.8;color:#555}
.header{display:flex;justify-content:space-between;align-items:center}
.score-box{background:#f0fdf4;border:1px solid #00DF82;padding:15px 25px;border-radius:8px;text-align:center}
.score-box .value{font-size:36px;font-weight:bold;color:#00DF82}
</style></head><body>
<div class="header"><h1>${title}</h1>${scoreBadge}</div>
${blocks.map(b => `<h2>${b.heading}</h2>${b.body}`).join('\n')}
<hr><p style="font-size:12px;color:#999">Generated by VentureIQ AI — ${new Date().toLocaleDateString()}</p>
</body></html>`;
    } else {
      content = `
<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title} - Full Brief</title>
<style>
body{font-family:'Helvetica Neue',sans-serif;max-width:900px;margin:0 auto;padding:40px;background:#fff;color:#1a1a1a}
h1{font-size:32px;color:#0a0b10}
h2{font-size:20px;color:#333;margin-top:30px;border-left:3px solid #00DF82;padding-left:10px}
p{font-size:14px;line-height:1.8;color:#555}
</style></head><body>
<h1>${title} — Full Brief</h1>
${blocks.map(b => `<h2>${b.heading}</h2>${b.body}`).join('\n')}
<hr><p style="font-size:12px;color:#999">Generated by VentureIQ AI — ${new Date().toLocaleDateString()}</p>
</body></html>`;
    }

    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}_${type}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShareClick = async () => {
    const ok = await onShare?.();
    if (ok !== false) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const actions = [
    { label: 'PDF', icon: FileText, onClick: handleExportPDF, id: 'pdf' },
    { label: 'Pitch Deck', icon: Presentation, onClick: () => generateExportContent('pitch'), id: 'pitch' },
    { label: 'Memo', icon: FileSpreadsheet, onClick: () => generateExportContent('memo'), id: 'memo' },
    { label: 'Full Brief', icon: Download, onClick: () => generateExportContent('plan'), id: 'plan' },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2 no-print">
      {actions.map(action => (
        <button
          key={action.id}
          onClick={action.onClick}
          disabled={exporting === action.id}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-700 shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 transition-all disabled:opacity-50"
        >
          <action.icon className="w-3.5 h-3.5 text-slate-500" />
          {action.label}
        </button>
      ))}
      {!isShared && (
        <button
          onClick={handleShareClick}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-medium shadow-sm transition-all ${
            copied
              ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
              : 'bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
          {copied ? 'Copied!' : 'Share'}
        </button>
      )}
    </div>
  );
}
