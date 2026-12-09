import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { EXPERIENCES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { Reveal, CursorHeading } from './MotionPrimitives';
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
      case 'active':
        return 'bg-indigo-600 text-white dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] border-indigo-600 dark:border-[#d1fe17]/30';
      default:
        return 'bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-white/[0.1]';
    }
  };

  return (
    <section
      id="experience"
      className="py-10 lg:py-14 relative bg-zinc-50/70 dark:bg-[#0d0d11] overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>CAREER &amp; INTERNSHIPS</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]">
            Experience &amp; <span className="gradient-text">Engineering Tracks</span>
          </CursorHeading>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Verified internship and production delivery tracks covering full-stack web engineering, AI/RAG pipelines, API integrations, and cloud deployments.
          </p>
        </Reveal>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Background Static Track Spine */}
          <div className="absolute top-4 bottom-4 left-4 sm:left-8 w-[2px] bg-zinc-200 dark:bg-white/[0.08] pointer-events-none" aria-hidden="true" />

          {/* Active Scroll-Drawn Luminous Spine */}
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
              className="absolute top-4 bottom-4 left-4 sm:left-8 w-[2px] bg-gradient-to-b from-indigo-500 via-sky-400 to-zinc-300 dark:from-[#d1fe17] dark:via-zinc-400 dark:to-zinc-700 pointer-events-none"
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
                        exp.badgeType === 'production' || exp.badgeType === 'active'
                          ? 'border-indigo-500 bg-indigo-500 dark:border-[#d1fe17] dark:bg-[#d1fe17]'
                          : isExpanded
                          ? 'border-indigo-500 dark:border-[#d1fe17] bg-white dark:bg-[#09090b]'
                          : 'border-zinc-300 dark:border-white/25 bg-zinc-100 dark:bg-[#111116]'
                      }`}
                    >
                      {(exp.badgeType === 'production' || exp.badgeType === 'active') && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white dark:bg-zinc-950" />
                      )}
                    </div>

                    {/* Timeline Card */}
                    <div
                      className={`glass-card p-5 sm:p-7 rounded-2xl transition-all border text-left ${
                        isExpanded
                          ? 'border-indigo-500/35 dark:border-[#d1fe17]/35 shadow-card-dark'
                          : 'border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-white/20'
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
                            <h3 className="font-heading font-bold text-base sm:text-lg text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#d1fe17] transition-colors">
                              {exp.role}
                            </h3>
                            <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border font-semibold ${getBadgeStyle(exp.badgeType)}`}>
                              {exp.badge}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
                            <Building2 className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                            <span className="text-zinc-950 dark:text-white font-semibold">{exp.company}</span>
                            {exp.companyType && (
                              <>
                                <span aria-hidden="true">•</span>
                                <span>{exp.companyType}</span>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-white/[0.08]">
                            <Calendar className="w-3 h-3 text-zinc-500 dark:text-zinc-400" />
                            <span>{exp.period}</span>
                          </div>
                          <span className="p-1.5 rounded-lg text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-950 dark:group-hover:text-white bg-zinc-100 dark:bg-white/[0.04]">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </span>
                        </div>
                      </button>

                      {/* Summary */}
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-3.5 leading-relaxed">
                        {exp.description}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {exp.technologies.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]"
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
                            className="min-h-[38px] inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-600 text-white dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border dark:border-[#d1fe17]/40 transition-all hover:opacity-90"
                          >
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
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
                            <div className="mt-5 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                              {exp.id === 'cutzix-blackbox' && (
                                <div className="mb-6 max-w-xl mx-auto">
                                  <div className="text-[11px] font-mono text-indigo-600 dark:text-[#d1fe17] font-semibold mb-2 flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Live Station Telemetry &amp; Booking Preview</span>
                                  </div>
                                  <CutzixVisual />
                                </div>
                              )}

                              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-3 flex items-center gap-1.5">
                                <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                                <span>Key Technical Responsibilities &amp; Delivery</span>
                              </h4>
                              <ul className="space-y-2.5">
                                {exp.contributions.map((c, i) => (
                                  <li key={i} className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 flex items-start gap-2.5 leading-relaxed">
                                    <CheckCircle2 className="w-4 h-4 text-indigo-600 dark:text-[#d1fe17] mt-0.5 flex-shrink-0" />
                                    <span>{c}</span>
                                  </li>
                                ))}
                              </ul>

                              {exp.verifiedOutcome && (
                                <div className="mt-4 p-3.5 rounded-xl bg-indigo-500/[0.08] border border-indigo-500/25 text-xs text-indigo-700 dark:bg-[#d1fe17]/[0.07] dark:border-[#d1fe17]/20 dark:text-[#d1fe17] flex items-center gap-2 font-mono">
                                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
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
