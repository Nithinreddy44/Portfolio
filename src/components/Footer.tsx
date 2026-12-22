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
    <footer className="py-8 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#09090b] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pb-5 border-b border-zinc-200 dark:border-white/[0.06]">

          {/* Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 dark:bg-none dark:bg-[#d1fe17]/15 dark:border dark:border-[#d1fe17]/45 flex items-center justify-center font-mono font-bold text-white dark:text-[#d1fe17] text-xs shadow-glow-indigo dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)]">
                NK
              </div>
              <span className="font-heading font-bold text-lg text-zinc-950 dark:text-white tracking-tight">
                NITHIN REDDY <span className="text-indigo-600 dark:text-[#d1fe17]">· {PERSONAL_INFO.name}</span>
              </span>
            </div>
            <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-1.5">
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
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] border border-zinc-300/40 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-400/50 dark:hover:border-[#d1fe17]/40 transition-all"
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
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] border border-zinc-300/40 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-400/50 dark:hover:border-[#d1fe17]/40 transition-all"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={() => triggerSound('click')}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] border border-zinc-300/40 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-400/50 dark:hover:border-[#d1fe17]/40 transition-all"
                aria-label="Email Kamireddy Nithin Kumar"
              >
                <Mail className="w-4 h-4" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.2}>
              <button
                type="button"
                onClick={scrollToTop}
                className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] border border-zinc-300/40 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] hover:border-indigo-400/50 dark:hover:border-[#d1fe17]/40 transition-all ml-1"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </MagneticWrapper>
          </div>

        </div>

        {/* Footer Signature & Stack Note */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400 font-mono">
          <div>
            Designed &amp; Built by <span className="text-zinc-950 dark:text-white font-semibold">Kamireddy Nithin Kumar.</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span>© 2026 · React, TypeScript, Framer Motion &amp; Three.js</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
