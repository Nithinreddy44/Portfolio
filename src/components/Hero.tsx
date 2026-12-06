import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion';
import { Hero3D } from './Hero3D';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { GithubIcon, LinkedinIcon } from './Icons';
import { ArrowRight, MapPin, ArrowDown, Sparkles } from 'lucide-react';
import { ResumeButtonDropdown } from './ResumeButtonDropdown';
import { ResumeModal } from './ResumeModal';
import { AnimatedStatValue, MagneticWrapper, StaggerWords } from './MotionPrimitives';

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

  const spotlightBg = useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(56, 189, 248, 0.11), rgba(99, 102, 241, 0.04) 40%, transparent 75%)`;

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
      className="relative min-h-[100dvh] pt-24 pb-10 sm:pt-28 lg:pt-28 lg:pb-12 flex flex-col justify-between z-10 overflow-x-clip"
    >
      {/* Fading Architectural Grid & Top Aurora Beam */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid-fade pointer-events-none -z-20" aria-hidden="true" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-gradient-to-b from-brand-500/16 via-neural-500/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[460px] h-[460px] bg-gradient-to-tl from-violet-500/10 via-brand-600/8 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Desktop Mouse-Following Ambient Spotlight */}
      {isDesktopPointer && !shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300"
          style={{ background: spotlightBg }}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">

          {/* LEFT: Editorial First-Impression Storytelling */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Availability & Location Metadata Pill Bar */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2.5 mb-5"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-medium shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>Available for opportunities</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300/60 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 text-xs font-mono">
                <MapPin className="w-3.5 h-3.5 text-brand-400" />
                <span>Hyderabad, India</span>
              </div>
            </motion.div>

            {/* Name & Role Signature */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3"
            >
              <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-brand-600 dark:text-brand-400 font-semibold block">
                NITHIN KUMAR REDDY
              </span>
              <span className="font-mono text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 block">
                Software Engineer <span className="text-slate-500 mx-1">/</span> AI Engineer <span className="text-slate-500 mx-1">/</span> Full-Stack Developer
              </span>
            </motion.div>

            {/* Cinematic Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] xl:text-[4.25rem] font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.03em] leading-[1.06] mb-4">
              <StaggerWords
                text="Building Intelligent Digital Experiences."
                highlightWords={['Intelligent', 'Digital', 'Experiences']}
                delay={0.14}
              />
            </h1>

            {/* Supporting Narrative */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.65, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-5"
            >
              I'm Nithin Kumar Reddy, a Software Engineer passionate about building scalable applications, AI-powered solutions, and beautiful digital products.
            </motion.p>

            {/* Core Stack Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2 mb-7"
            >
              {stackPills.map((tech, idx) => (
                <React.Fragment key={tech}>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.04] border border-slate-300/60 dark:border-white/[0.07] font-mono text-xs font-medium text-slate-700 dark:text-slate-200">
                    {tech}
                  </span>
                  {idx < stackPills.length - 1 && (
                    <span className="text-slate-400 dark:text-slate-600 text-xs select-none" aria-hidden="true">
                      |
                    </span>
                  )}
                </React.Fragment>
              ))}
            </motion.div>

            {/* Primary Magnetic CTA Row */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap xl:flex-nowrap items-center gap-2.5 w-full mb-8 relative z-30"
            >
              <MagneticWrapper>
                <a
                  href="#projects"
                  onClick={() => triggerSound('click')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-brand-500 to-neural-600 hover:from-brand-400 hover:to-neural-500 text-white shadow-glow-cyan transition-all active:scale-95 whitespace-nowrap"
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
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm bg-slate-200/60 dark:bg-white/[0.04] hover:bg-slate-300/80 dark:hover:bg-white/[0.09] border border-slate-300/60 dark:border-white/[0.1] text-slate-800 dark:text-white transition-all whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                  <span>Let's Connect</span>
                </a>
              </MagneticWrapper>

              {/* Quick Social Links */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-white/[0.04] border border-slate-300/60 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-brand-400 hover:border-brand-400/40 transition-all"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-white/[0.04] border border-slate-300/60 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-brand-400 hover:border-brand-400/40 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Real Verified Metric Counters */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full pt-6 border-t border-slate-200 dark:border-white/[0.08]"
            >
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-heading font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white">
                    <AnimatedStatValue value={stat.value} className="gradient-text" />
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* RIGHT: Interactive 3D Neural Core */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="w-full relative">
              <Hero3D />
            </div>
          </motion.div>

        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={() => triggerSound('tab')}
        initial={shouldReduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.5 }}
        aria-label="Scroll to About section"
        className="hidden sm:flex flex-col items-center gap-2 mt-8 mx-auto text-slate-500 dark:text-slate-400 hover:text-brand-400 transition-colors group"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.25em]">Scroll to explore</span>
        <span className="w-6 h-10 rounded-full border border-slate-400/30 dark:border-white/15 flex items-start justify-center p-1.5">
          <motion.span
            animate={shouldReduceMotion ? undefined : { y: [0, 12, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-brand-400"
          />
        </span>
        <ArrowDown className="w-3 h-3 opacity-0 group-hover:opacity-100 -mt-1 transition-opacity" />
      </motion.a>

      {/* Role Comparison & Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </section>
  );
};
