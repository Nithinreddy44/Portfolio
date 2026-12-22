import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ArrowRight, Download } from 'lucide-react';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-x-clip"
    >
      <div className="absolute inset-0 bg-grid-pattern bg-grid-fade pointer-events-none -z-10" aria-hidden="true" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl text-left"
        >
          <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-3">
            {PERSONAL_INFO.role}
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08] mb-5">
            {PERSONAL_INFO.name}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed mb-8">
            {PERSONAL_INFO.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
            >
              <span>Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download="Kamireddy_Nithin_Kumar_Resume.pdf"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold bg-white dark:bg-white/[0.05] hover:bg-zinc-100 dark:hover:bg-white/[0.1] border border-zinc-300 dark:border-white/[0.12] text-zinc-900 dark:text-white transition-colors"
            >
              <Download className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
