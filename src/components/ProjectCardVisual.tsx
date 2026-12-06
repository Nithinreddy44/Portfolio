import React from 'react';
import {
  PhoneCall,
  Users,
  ShieldCheck,
  MessageSquareCode,
  Database,
  Activity,
  TrendingUp,
  Box,
  Cpu,
} from 'lucide-react';

interface ProjectCardVisualProps {
  projectId: string;
  badge?: string;
}

/**
 * Architectural preview visual for engineering showcase cards.
 * Uses crisp dark-UI micro-wireframes with subtle gradient lighting and smooth hover zoom.
 */
export const ProjectCardVisual: React.FC<ProjectCardVisualProps> = ({ projectId, badge }) => {
  const renderArt = () => {
    switch (projectId) {
      case 'ai-agent-for-call':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0b1325] via-[#090d1a] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-cyan-300/80">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                WebRTC Voice Stream
              </span>
              <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20">LLM Agent</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 my-3">
              {[22, 40, 65, 90, 52, 78, 95, 60, 44, 70, 88, 36, 55, 28].map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 rounded-full bg-gradient-to-t from-cyan-500 to-indigo-400 opacity-85 transition-transform duration-500 group-hover:scale-y-110"
                  style={{ height: `${Math.max(12, h * 0.45)}px` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.06]">
              <span className="flex items-center gap-1.5 text-slate-300">
                <PhoneCall className="w-3 h-3 text-cyan-400" /> Intent Classification
              </span>
              <span className="text-emerald-400">Active</span>
            </div>
          </div>
        );

      case 'hrm-portel':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0d1224] via-[#0a0e1a] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-indigo-300/85">
              <span className="flex items-center gap-1.5">
                <Users className="w-3 h-3 text-indigo-400" /> RBAC Directory
              </span>
              <span className="px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-500/25">Next.js</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-3">
              {['Admin', 'HR Ops', 'Payroll'].map((role, i) => (
                <div key={role} className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.07] text-center">
                  <div className={`w-5 h-5 mx-auto mb-1 rounded-md flex items-center justify-center text-[10px] font-bold ${i === 0 ? 'bg-indigo-500/20 text-indigo-300' : i === 1 ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                    {role[0]}
                  </div>
                  <div className="text-[9px] font-mono text-slate-300">{role}</div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/[0.06]">
              <span>Attendance & Payroll Sync</span>
              <span className="text-indigo-400">TypeScript</span>
            </div>
          </div>
        );

      case 'codescope':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0a1720] via-[#090f1a] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/85">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> AST & Security Scanner
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">&lt; 2.0s</span>
            </div>
            <div className="space-y-1.5 my-2.5 font-mono text-[10px]">
              <div className="flex items-center justify-between px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300">architecture_detector.py</span>
                <span className="text-cyan-400">MVC / Async</span>
              </div>
              <div className="flex items-center justify-between px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.06]">
                <span className="text-slate-300">security_auditor.py</span>
                <span className="text-emerald-400">5 Engines</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>FastAPI + React</span>
              <span className="text-emerald-400">6+ Languages</span>
            </div>
          </div>
        );

      case 'ai-chatbot-web':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0d1528] via-[#080d18] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-sky-300/85">
              <span className="flex items-center gap-1.5">
                <MessageSquareCode className="w-3.5 h-3.5 text-sky-400" /> Conversational API
              </span>
              <span className="px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20">Streaming</span>
            </div>
            <div className="space-y-2 my-2.5 text-[10px]">
              <div className="ml-auto w-3/4 px-2.5 py-1.5 rounded-xl rounded-br-sm bg-brand-500/20 border border-brand-400/25 text-slate-200 font-mono truncate">
                Explain semantic chunking...
              </div>
              <div className="mr-auto w-5/6 px-2.5 py-1.5 rounded-xl rounded-bl-sm bg-white/[0.05] border border-white/[0.08] text-slate-300 font-mono truncate">
                Generating contextual response...
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>React UI</span>
              <span className="text-sky-400">Python FastAPI</span>
            </div>
          </div>
        );

      case 'ragforge-ai':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#140e24] via-[#0b0d19] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-violet-300/85">
              <span className="flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-violet-400" /> Vector Embeddings
              </span>
              <span className="px-2 py-0.5 rounded bg-violet-500/10 border border-violet-500/20">Top-4 Retrieval</span>
            </div>
            <div className="flex items-center justify-between gap-1.5 my-3">
              {['Docs', 'Vectors', 'Chroma', 'LLM'].map((node, i) => (
                <React.Fragment key={node}>
                  <div className="flex-1 py-2 px-1 rounded-lg bg-white/[0.04] border border-violet-400/20 text-center text-[9px] font-mono text-slate-200">
                    {node}
                  </div>
                  {i < 3 && <span className="text-violet-400 text-[10px]">→</span>}
                </React.Fragment>
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Cosine Similarity</span>
              <span className="text-violet-400">LangChain + OpenAI</span>
            </div>
          </div>
        );

      case 'predictive-maintenance':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0c1624] via-[#090d18] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-amber-300/85">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-amber-400" /> Telemetry ML
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">96.24% Recall</span>
            </div>
            <div className="flex items-end gap-1.5 h-12 my-2 px-1">
              {[35, 42, 38, 60, 48, 72, 92, 66, 54, 84, 70, 96].map((val, idx) => (
                <div
                  key={idx}
                  className={`flex-1 rounded-t-sm transition-all duration-500 ${val > 80 ? 'bg-amber-400/85' : 'bg-brand-400/60'}`}
                  style={{ height: `${val}%` }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>XGBoost · 5,000 rows</span>
              <span className="text-amber-400">25 Machines</span>
            </div>
          </div>
        );

      case 'expense-tracker':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0a1816] via-[#090f18] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-emerald-300/85">
              <span className="flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> Cashflow Analytics
              </span>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">Chart.js</span>
            </div>
            <div className="grid grid-cols-2 gap-2 my-3">
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-emerald-500/20">
                <div className="text-[9px] font-mono text-slate-400">Ledger Flow</div>
                <div className="text-xs font-bold font-mono text-emerald-400 mt-0.5">Categorized</div>
              </div>
              <div className="p-2.5 rounded-lg bg-white/[0.03] border border-cyan-500/20">
                <div className="text-[9px] font-mono text-slate-400">Budgeting</div>
                <div className="text-xs font-bold font-mono text-cyan-400 mt-0.5">Real-Time</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>JavaScript · HTML5 · CSS3</span>
              <span className="text-emerald-400">LocalStorage</span>
            </div>
          </div>
        );

      case 'vilker-page':
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#120d26] via-[#090d19] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-fuchsia-300/85">
              <span className="flex items-center gap-1.5">
                <Box className="w-3.5 h-3.5 text-fuchsia-400" /> 3D Motion Surface
              </span>
              <span className="px-2 py-0.5 rounded bg-fuchsia-500/10 border border-fuchsia-500/20">60 FPS</span>
            </div>
            <div className="flex items-center justify-center my-2">
              <div className="w-12 h-12 rounded-2xl border border-fuchsia-400/50 bg-gradient-to-tr from-fuchsia-500/20 to-cyan-500/20 rotate-12 group-hover:rotate-45 transition-transform duration-700 flex items-center justify-center">
                <div className="w-6 h-6 rounded-lg border border-cyan-300/60 -rotate-12" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>Three.js · Skia · Expo</span>
              <span className="text-fuchsia-400">Cross-Platform</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="relative w-full h-full flex flex-col justify-between p-4 bg-gradient-to-br from-[#0e1424] via-[#090d17] to-[#05070d]">
            <div className="flex items-center justify-between text-[10px] font-mono text-brand-300/85">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-brand-400" /> Deep Learning Net
              </span>
              <span className="px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20">PyTorch</span>
            </div>
            <div className="flex items-center justify-center gap-2 my-3 font-mono text-[10px] text-slate-300">
              <span className="px-2 py-1 rounded bg-white/[0.04] border border-white/10">64d</span>
              <span className="text-brand-400">→</span>
              <span className="px-2 py-1 rounded bg-brand-500/15 border border-brand-400/30 text-brand-300">16d Latent</span>
              <span className="text-brand-400">→</span>
              <span className="px-2 py-1 rounded bg-white/[0.04] border border-white/10">64d</span>
            </div>
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>MSE Anomaly Threshold</span>
              <span className="text-brand-400">Docker Ready</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-slate-200 dark:border-white/[0.07] bg-slate-950">
      <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
        {renderArt()}
      </div>
      {badge && (
        <span className="sr-only">{badge}</span>
      )}
    </div>
  );
};
