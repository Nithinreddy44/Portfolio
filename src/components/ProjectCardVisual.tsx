import React from 'react';
import {
  PhoneCall,
  Users,
  ShieldCheck,
  Database,
  Activity,
  TrendingUp,
  Cpu,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';

interface ProjectCardVisualProps {
  projectId: string;
  badge?: string;
  isWide?: boolean;
}

/**
 * Dual-theme architectural preview visual for engineering showcase cards.
 * Light Mode: luminous alabaster surface with Electric Indigo metrics and crisp white glass panels.
 * Dark Mode: Obsidian surface with Higgsfield Volt (#d1fe17) accents and translucent glass subcards.
 */
export const ProjectCardVisual: React.FC<ProjectCardVisualProps> = ({
  projectId,
  badge,
  isWide = false,
}) => {
  const renderArt = () => {
    switch (projectId) {
      case 'meta-ads-portal':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <Database className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                Meta Webhook Stream
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/25 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border-[#d1fe17]/30">
                Real-Time
              </span>
            </div>

            <div className="space-y-2 my-3 font-mono text-[11px]">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <span className="text-zinc-700 dark:text-zinc-200 truncate pr-2">POST /api/webhooks/meta</span>
                <span className="shrink-0 font-semibold text-indigo-600 dark:text-[#d1fe17]">200 OK</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <span className="text-zinc-700 dark:text-zinc-200 truncate pr-2">Lead Attribution Sync</span>
                <span className="shrink-0 inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-3 h-3" /> Verified
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>Next.js · TypeScript · Graph API</span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">Lead Pipeline</span>
            </div>
          </div>
        );

      case 'ai-agent-for-call':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-2 font-semibold text-zinc-700 dark:text-zinc-200">
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-[#d1fe17] animate-pulse" />
                WebRTC Voice Stream
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-white/90 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-200">
                LLM Agent
              </span>
            </div>

            <div className="flex items-center justify-center gap-2 my-3 px-4 py-3 rounded-xl bg-white/90 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] shadow-sm dark:shadow-none">
              {[24, 44, 70, 96, 56, 82, 100, 62, 48, 76, 92, 40, 60, 30].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-transform duration-500 group-hover:scale-y-110 ${
                    i % 3 === 0
                      ? 'bg-indigo-600 dark:bg-[#d1fe17]'
                      : 'bg-zinc-300 dark:bg-zinc-600'
                  }`}
                  style={{ height: `${Math.max(12, h * 0.44)}px` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono px-3 py-1.5 rounded-lg bg-white/85 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06]">
              <span className="flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                <PhoneCall className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" /> Intent Classification
              </span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">Low Latency</span>
            </div>
          </div>
        );

      case 'hrm-portel':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <Users className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                RBAC Organization Console
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-white/90 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-200">
                Next.js
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 my-3">
              {['Admin', 'HR Ops', 'Payroll'].map((role, i) => (
                <div
                  key={role}
                  className="p-2.5 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none text-center"
                >
                  <div
                    className={`w-6 h-6 mx-auto mb-1.5 rounded-lg flex items-center justify-center text-[11px] font-bold ${
                      i === 0
                        ? 'bg-indigo-600 text-white dark:bg-[#d1fe17] dark:text-zinc-950'
                        : 'bg-zinc-100 text-zinc-700 dark:bg-white/[0.08] dark:text-zinc-200'
                    }`}
                  >
                    {role[0]}
                  </div>
                  <div className="text-[10px] font-mono font-medium text-zinc-700 dark:text-zinc-300">{role}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono px-3 py-1.5 rounded-lg bg-white/85 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06] text-zinc-600 dark:text-zinc-400">
              <span>Attendance &amp; Payroll Sync</span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">TypeScript</span>
            </div>
          </div>
        );

      case 'codescope':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                AST &amp; Security Scanner
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-indigo-500/10 text-indigo-700 border border-indigo-500/20 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border-[#d1fe17]/30">
                &lt; 2.0s Scan
              </span>
            </div>

            <div className="space-y-2 my-3 font-mono text-[11px]">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <span className="text-zinc-700 dark:text-zinc-200">architecture_detector.py</span>
                <span className="text-zinc-500 dark:text-zinc-400">MVC / Async</span>
              </div>
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <span className="text-zinc-700 dark:text-zinc-200">security_auditor.py</span>
                <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">5 Engines</span>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>FastAPI + React · Static AST</span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">6+ Languages</span>
            </div>
          </div>
        );

      case 'predictive-maintenance':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <Activity className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                Telemetry ML Engine
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-indigo-500/10 text-indigo-700 border border-indigo-500/20 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border-[#d1fe17]/30">
                96.24% Recall
              </span>
            </div>

            <div className="flex items-end gap-1.5 h-16 my-3 px-3 py-2.5 rounded-xl bg-white/90 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07] shadow-sm dark:shadow-none">
              {[38, 46, 40, 62, 50, 74, 94, 68, 56, 86, 72, 98].map((val, idx) => (
                <div
                  key={idx}
                  className={`flex-1 rounded-t transition-all duration-500 ${
                    val > 80
                      ? 'bg-indigo-600 dark:bg-[#d1fe17]'
                      : 'bg-zinc-200 dark:bg-zinc-700'
                  }`}
                  style={{ height: `${val}%` }}
                />
              ))}
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>XGBoost · 5,000 Telemetry Rows</span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">25 Machines</span>
            </div>
          </div>
        );

      case 'expense-tracker':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <TrendingUp className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                Cashflow &amp; Ledger Analytics
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-white/90 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-200">
                Chart.js
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 my-3">
              <div className="p-3 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-indigo-200/80 dark:border-[#d1fe17]/30 shadow-sm dark:shadow-none">
                <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">Ledger Flow</div>
                <div className="text-xs font-bold font-mono text-indigo-600 dark:text-[#d1fe17] mt-1 flex items-center gap-1">
                  <span>Categorized</span>
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white/95 dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/[0.08] shadow-sm dark:shadow-none">
                <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">Budget Guard</div>
                <div className="text-xs font-bold font-mono text-zinc-900 dark:text-white mt-1">Real-Time Sync</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              <span>JavaScript · HTML5 · CSS3</span>
              <span className="font-semibold text-indigo-600 dark:text-[#d1fe17]">LocalStorage</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-5 bg-gradient-to-br from-slate-50 via-white to-indigo-50/70 dark:from-[#13131a] dark:via-[#0d0d12] dark:to-[#09090b]">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-700 dark:text-zinc-200">
                <Cpu className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                Production Architecture
              </span>
              <span className="px-2.5 py-0.5 rounded-full font-semibold bg-white/90 dark:bg-white/[0.06] border border-zinc-200 dark:border-white/[0.1] text-zinc-700 dark:text-zinc-200">
                Verified Live
              </span>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`relative w-full overflow-hidden border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#0b0b0e] ${
        isWide
          ? 'h-52 lg:h-full lg:min-h-[250px] border-b lg:border-b-0 lg:border-r'
          : 'h-48 border-b'
      }`}
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.45] dark:opacity-[0.2] bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:14px_14px]"
      />
      <div className="relative z-10 w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        {renderArt()}
      </div>
      {badge && <span className="sr-only">{badge}</span>}
    </div>
  );
};
