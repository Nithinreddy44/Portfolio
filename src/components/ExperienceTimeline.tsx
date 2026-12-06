import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { Reveal } from './MotionPrimitives';
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Building2,
  Sparkles,
  ExternalLink,
  Terminal,
} from 'lucide-react';
import { CutzixVisual } from './CutzixVisual';

export const ExperienceTimeline: React.FC = () => {
  const { triggerSound } = useSound();
  const shouldReduceMotion = useReducedMotion();
  const [expandedId, setExpandedId] = useState<string | null>('lexonit');
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  const toggleExpand = (id: string) => {
    triggerSound('click');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getBadgeStyle = (type: string) => {
    switch (type) {
      case 'production':
        return 'bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-brand-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40 shadow-sm';
      case 'active':
        return 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'certified':
        return 'bg-brand-500/12 text-brand-600 dark:text-brand-400 border-brand-500/30';
      case 'simulation':
        return 'bg-violet-500/12 text-violet-600 dark:text-violet-400 border-violet-500/30';
      default:
        return 'bg-slate-200/60 dark:bg-white/5 text-slate-700 dark:text-slate-300 border-slate-300/60 dark:border-white/10';
    }
  };

  return (
    <section
      id="experience"
      className="py-24 lg:py-32 relative bg-slate-100/40 dark:bg-dark-surface/40 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CAREER & INTERNSHIPS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.025em]">
            Experience &amp; <span className="gradient-text">Engineering Tracks</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Verified internship and production delivery tracks covering full-stack web engineering, AI/RAG pipelines, API integrations, and cloud deployments.
          </p>
        </Reveal>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Background Static Track Spine */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-8 w-[2px] bg-slate-200 dark:bg-white/[0.08] pointer-events-none" aria-hidden="true" />

          {/* Active Scroll-Drawn Luminous Spine */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute top-4 bottom-4 left-4 sm:left-8 w-[2px] bg-gradient-to-b from-brand-400 via-neural-500 to-emerald-400 pointer-events-none shadow-glow-cyan"
            />
          )}

          <div className="space-y-6">
            {EXPERIENCES.map((exp, idx) => {
              const isExpanded = expandedId === exp.id;
              return (
                <Reveal key={exp.id} delay={Math.min(idx * 0.04, 0.2)}>
                  <div className="relative pl-12 sm:pl-20">
                    {/* Timeline Node Dot */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-4 sm:left-8 -translate-x-1/2 top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 z-10 ${
                        exp.badgeType === 'production'
                          ? 'border-amber-400 bg-amber-500 shadow-glow-cyan'
                          : exp.badgeType === 'active'
                          ? 'border-emerald-400 bg-emerald-500 shadow-glow-cyan'
                          : isExpanded
                          ? 'border-brand-400 bg-dark-bg'
                          : 'border-slate-300 dark:border-white/25 bg-slate-100 dark:bg-dark-card'
                      }`}
                    >
                      {(exp.badgeType === 'production' || exp.badgeType === 'active') && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      )}
                    </div>

                    {/* Timeline Card */}
                    <div
                      className={`glass-card p-5 sm:p-7 rounded-2xl transition-all border text-left ${
                        isExpanded
                          ? 'border-brand-400/40 shadow-card-dark'
                          : 'border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/20'
                      }`}
                    >
                      {/* Accessible Accordion Trigger Header */}
                      <button
                        type="button"
                        onClick={() => toggleExpand(exp.id)}
                        aria-expanded={isExpanded}
                        className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 group"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 dark:text-white group-hover:text-brand-400 transition-colors">
                              {exp.role}
                            </h3>
                            <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${getBadgeStyle(exp.badgeType)}`}>
                              {exp.badge}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                            <Building2 className="w-3.5 h-3.5 text-brand-400" />
                            <span className="text-slate-900 dark:text-white font-semibold">{exp.company}</span>
                            {exp.companyType && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span>{exp.companyType}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-200/60 dark:bg-white/[0.05] px-2.5 py-1 rounded-lg border border-slate-300/40 dark:border-white/[0.06]">
                            <Calendar className="w-3 h-3 text-slate-400" />
                            <span>{exp.period}</span>
                          </div>
                          <span className="p-1.5 rounded-lg text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white bg-slate-200/40 dark:bg-white/[0.04]">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </button>

                      {/* Summary */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-3.5 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.technologies.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Live Platform Link */}
                      {exp.liveUrl && (
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <a
                            href={exp.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerSound('success')}
                            className="min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-brand-500/10 hover:bg-brand-500/20 text-brand-700 dark:text-brand-300 border border-brand-500/30 transition-all"
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                            <span>Live Deployment: {exp.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}

                      {/* Expandable Technical Contributions */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            key="content"
                            initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-5 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                              {exp.id === 'cutzix-blackbox' && (
                                <div className="mb-6 max-w-xl mx-auto">
                                  <div className="text-[11px] font-mono text-amber-500 font-semibold mb-2 flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Live Station Telemetry &amp; Booking Preview</span>
                                  </div>
                                  <CutzixVisual />
                                </div>
                              )}

                              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                                <Terminal className="w-3.5 h-3.5 text-brand-400" />
                                <span>Key Technical Responsibilities &amp; Delivery</span>
                              </h4>
                              <ul className="space-y-2.5">
                                {exp.contributions.map((c, i) => (
                                  <li key={i} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                                    <span>{c}</span>
                                  </li>
                                ))}
                              </ul>

                              {exp.verifiedOutcome && (
                                <div className="mt-4 p-3.5 rounded-xl bg-brand-500/[0.06] border border-brand-500/20 text-xs text-brand-700 dark:text-brand-300 flex items-center gap-2 font-mono">
                                  <Sparkles className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />
                                  <span><strong>Outcome:</strong> {exp.verifiedOutcome}</span>
                                </div>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
