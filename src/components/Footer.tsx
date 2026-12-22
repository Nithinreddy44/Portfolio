import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-8 border-t border-zinc-200 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#09090b] transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <div className="font-heading font-bold text-sm text-zinc-950 dark:text-white">
            {PERSONAL_INFO.name}
          </div>
          <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
            {PERSONAL_INFO.role}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-zinc-300/50 dark:border-white/[0.08] transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-zinc-300/50 dark:border-white/[0.08] transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-zinc-300/50 dark:border-white/[0.08] transition-colors"
            aria-label="Email Kamireddy Nithin Kumar"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/70 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 border border-zinc-300/50 dark:border-white/[0.08] transition-colors"
            aria-label="Scroll back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
