import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { GithubIcon, LinkedinIcon } from './Icons';
import { MagneticWrapper } from './MotionPrimitives';
import { Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const { triggerSound } = useSound();

  const scrollToTop = () => {
    triggerSound('tab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-dark-bg transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200 dark:border-white/[0.06]">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-500 to-neural-600 flex items-center justify-center font-mono font-bold text-white text-xs shadow-glow-cyan">
                NK
              </div>
              <span className="font-heading font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                NITHIN <span className="text-brand-400">KUMAR REDDY</span>
              </span>
            </div>
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1.5">
              Software Engineer · AI Engineer · Full-Stack Developer · Hyderabad, India
            </p>
          </div>

          {/* Animated Social Links & Back to Top */}
          <div className="flex items-center gap-3">
            <MagneticWrapper strength={0.2}>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerSound('click')}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-slate-200 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-brand-400 dark:hover:text-brand-300 hover:border-brand-400/40 transition-all"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerSound('click')}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-slate-200 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-brand-400 dark:hover:text-brand-300 hover:border-brand-400/40 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => triggerSound('click')}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-slate-200 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-brand-400 dark:hover:text-brand-300 hover:border-brand-400/40 transition-all"
                aria-label="Email Nithin Kumar Reddy"
              >
                <Mail className="w-4 h-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <button
                type="button"
                onClick={scrollToTop}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-slate-200 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-brand-400/40 transition-all ml-1"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </MagneticWrapper>
          </div>

        </div>

        {/* Footer Signature & Stack Note */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
          <div>
            Designed &amp; Built by <span className="text-slate-800 dark:text-slate-200 font-semibold">Nithin Kumar Reddy.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>© 2026 · React, TypeScript, Framer Motion &amp; Three.js</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
