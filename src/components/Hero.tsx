import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { GithubIcon, LinkedinIcon } from './Icons';
import { ArrowRight, MapPin } from 'lucide-react';
import { ResumeButtonDropdown } from './ResumeButtonDropdown';
import { AnimatedStatValue, CursorHeading, MagneticWrapper, StaggerWords } from './MotionPrimitives';

const Hero3D = lazy(() => import('./Hero3D').then((m) => ({ default: m.Hero3D })));
const ResumeModal = lazy(() => import('./ResumeModal').then((m) => ({ default: m.ResumeModal })));

export const Hero: React.FC = () => {
  const { triggerSound } = useSound();
  const shouldReduceMotion = useReducedMotion();
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(300);

  const spotlightBg = useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, rgba(209, 254, 23, 0.06), transparent 72%)`;

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktopPointer(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isDesktopPointer || shouldReduceMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const stackPills = ['Python', 'React', 'Next.js', 'FastAPI', 'AI', 'Cloud'];

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pt-28 lg:pb-10 flex flex-col justify-between z-10 overflow-x-clip"
    >
      {/* Fading Architectural Grid & Minimalist Top Accent */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid-fade pointer-events-none -z-20" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[780px] h-[340px] bg-gradient-to-b from-indigo-500/[0.12] via-sky-500/[0.04] dark:from-[#d1fe17]/[0.07] dark:via-white/[0.02] to-transparent rounded-full blur-3xl" />
      </div>

      {/* Desktop Mouse-Following Ambient Spotlight */}
      {isDesktopPointer && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: spotlightBg }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

          {/* LEFT: Minimalist Editorial Storytelling */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Availability & Location Pills */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/70 dark:bg-white/[0.04] border border-zinc-300/60 dark:border-white/[0.1] text-zinc-800 dark:text-zinc-200 text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 dark:bg-[#d1fe17] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 dark:bg-[#d1fe17]" />
                </span>
                <span>Available for opportunities</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-200/60 dark:bg-white/[0.03] border border-zinc-300/60 dark:border-white/[0.08] text-zinc-600 dark:text-zinc-400 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                <span>Hyderabad, India</span>
              </div>
            </motion.div>

            {/* Name, Profile Avatar & Role Signature */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3 flex items-center gap-3.5"
            >
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border border-zinc-300/80 dark:border-white/[0.15] bg-zinc-900 shrink-0 shadow-sm">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.displayName}
                  width={56}
                  height={56}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-base sm:text-lg font-bold tracking-tight text-indigo-600 dark:text-[#d1fe17]">
                    {PERSONAL_INFO.displayName}
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    ({PERSONAL_INFO.name})
                  </span>
                </div>
                <span className="font-mono text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mt-0.5 block">
                  Software Engineer <span className="mx-1 text-zinc-400">|</span> Full-Stack Developer <span className="mx-1 text-zinc-400">|</span> AI Enthusiast
                </span>
              </div>
            </motion.div>

            {/* Display Headline */}
            <CursorHeading as="h1" className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.35rem] font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.035em] leading-[1.04] mb-5">
              <StaggerWords
                text="Building Intelligent Digital Experiences."
                highlightWords={['Intelligent', 'Digital', 'Experiences']}
                highlightClassName="bg-gradient-to-r from-indigo-600 to-sky-500 dark:from-[#d1fe17] dark:to-[#e2ff66] bg-clip-text text-transparent"
                delay={0.12}
              />
            </CursorHeading>

            {/* Supporting Narrative */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed mb-6"
            >
              {PERSONAL_INFO.tagline}
            </motion.p>

            {/* Minimalist Core Stack Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2 mb-8"
            >
              {stackPills.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="px-2.5 py-1 rounded-md bg-zinc-200/70 dark:bg-white/[0.04] border border-zinc-300/60 dark:border-white/[0.08] font-mono text-xs text-zinc-800 dark:text-zinc-300">
                    {tech}
                  </span>
                  {idx < stackPills.length - 1 && (
                    <span className="text-zinc-400 dark:text-zinc-600 text-xs select-none" aria-hidden="true">
                      /
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            {/* Primary CTA Row (Higgsfield High-Contrast Volt + Monochrome Outline) */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap xl:flex-nowrap items-center gap-2.5 w-full mb-8 relative z-30"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  onClick={() => triggerSound('click')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 dark:border dark:border-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_10px_24px_-6px_rgba(79,70,229,0.65)] dark:shadow-[inset_0_1px_0_#ffffff,0_12px_28px_-6px_rgba(209,254,23,0.35)] hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18}>
                <ResumeButtonDropdown
                  variant="hero"
                  onOpenModal={() => setIsResumeModalOpen(true)}
                />
              </MagneticWrapper>

              <MagneticWrapper strength={0.2}>
                <a
                  href="#contact"
                  onClick={() => triggerSound('click')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-medium text-sm bg-transparent hover:bg-zinc-200/60 dark:hover:bg-white/[0.06] border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-zinc-200 transition-all whitespace-nowrap"
                >
                  <span>Let's Connect</span>
                </a>
              </MagneticWrapper>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-zinc-200/50 dark:bg-white/[0.03] border border-zinc-300/60 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-500/40 dark:hover:border-[#d1fe17]/40 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-zinc-200/50 dark:bg-white/[0.03] border border-zinc-300/60 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-500/40 dark:hover:border-[#d1fe17]/40 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Real Verified Stats */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-5 w-full pt-6 border-t border-zinc-200 dark:border-white/[0.08]"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-heading font-bold text-xl sm:text-2xl text-zinc-950 dark:text-white tracking-tight">
                    <AnimatedStatValue value={stat.value} className="text-zinc-950 dark:text-[#d1fe17]" />
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* RIGHT: Interactive 3D Neural Stage (Lazy-loaded for fast initial paint) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <Suspense
              fallback={
                <div className="w-full h-[410px] rounded-2xl glass-card border border-zinc-200 dark:border-white/[0.08] flex items-center justify-center">
                  <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Loading 3D Architecture Preview...
                  </span>
                </div>
              }
            >
              <Hero3D />
            </Suspense>
          </motion.div>

        </div>
      </div>

      {isResumeModalOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
};
