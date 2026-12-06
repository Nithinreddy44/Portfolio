import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Code2, Terminal as TerminalIcon, Sparkles } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { Reveal } from './MotionPrimitives';
import { EngineeringPlayground } from './EngineeringPlayground';
import { CodeInspector } from './CodeInspector';
import { Terminal } from './Terminal';

type StudioTab = 'sandboxes' | 'code' | 'cli';

export const EngineeringStudio: React.FC = () => {
  const { triggerSound } = useSound();
  const [activeMode, setActiveMode] = useState<StudioTab>('sandboxes');

  const modes: { id: StudioTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'sandboxes', label: 'AI & ML Sandboxes', icon: Activity },
    { id: 'code', label: 'Code Inspection Suite', icon: Code2 },
    { id: 'cli', label: 'Developer CLI', icon: TerminalIcon },
  ];

  return (
    <section
      id="playground"
      className="py-20 lg:py-28 relative overflow-x-clip"
    >
      <div className="hairline-divider max-w-6xl mx-auto mb-16" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE ENGINEERING STUDIO</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.025em]">
            Explore the <span className="gradient-text">Live Engineering Lab</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Run interactive ML telemetry heuristics, inspect verified Python/SQL source modules, or query portfolio artifacts directly from the shell.
          </p>
        </Reveal>

        {/* Unified Workspace Switcher */}
        <div
          role="tablist"
          aria-label="Engineering studio workspace views"
          className="flex flex-wrap items-center justify-center gap-2 mb-10 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-white/[0.03] border border-slate-300/50 dark:border-white/[0.08] w-fit mx-auto"
        >
          {modes.map((mode) => {
            const Icon = mode.icon;
            const isActive = activeMode === mode.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={mode.id}
                onClick={() => {
                  triggerSound('tab');
                  setActiveMode(mode.id);
                }}
                className={`relative min-h-[42px] inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="studio-active-tab"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-brand-500 to-neural-600 shadow-glow-cyan -z-0"
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Workspace Stage */}
        <Reveal delay={0.08}>
          {activeMode === 'sandboxes' && <EngineeringPlayground embedded />}
          {activeMode === 'code' && <CodeInspector embedded />}
          {activeMode === 'cli' && <Terminal embedded />}
        </Reveal>
      </div>
    </section>
  );
};
