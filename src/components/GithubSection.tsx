import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { GithubIcon } from './Icons';
import { Reveal, SpotlightCard, CursorHeading } from './MotionPrimitives';
import { 
  ExternalLink, 
  Star, 
  FolderGit2 
} from 'lucide-react';

export const GithubSection: React.FC = () => {
  const { triggerSound } = useSound();

  const featuredRepos = [
    {
      name: 'Tripora',
      desc: 'AI-powered travel planning platform with 3D destination discovery, MapLibre maps & FastAPI backend.',
      lang: 'Next.js / FastAPI / 3D',
      langColor: 'bg-sky-400',
      stars: 0,
      url: 'https://github.com/Nithinreddy44/Tripora'
    },
    {
      name: 'Predictive-Maintenance-and-Process-Intelligence-by-Infosys',
      desc: 'Machine learning failure prediction & sensor telemetry analytics engine.',
      lang: 'Python / ML',
      langColor: 'bg-amber-400',
      stars: 12,
      url: 'https://github.com/Nithinreddy44/Predictive-Maintenance-and-Process-Intelligence-by-Infosys'
    },
    {
      name: 'CodeScope',
      desc: 'Automated codebase AST architecture detector and security auditing engine.',
      lang: 'Python / FastAPI',
      langColor: 'bg-emerald-400',
      stars: 8,
      url: 'https://github.com/Nithinreddy44/CodeScope'
    },
    {
      name: 'Ai-agent-for-call',
      desc: 'Real-time conversational voice agent and telephony audio pipeline.',
      lang: 'TypeScript / Next.js',
      langColor: 'bg-brand-400',
      stars: 6,
      url: 'https://github.com/Nithinreddy44/Ai-agent-for-call'
    },
    {
      name: 'HRM-Portel',
      desc: 'Enterprise Human Resource & Payroll Management portal with RBAC.',
      lang: 'TypeScript',
      langColor: 'bg-brand-400',
      stars: 5,
      url: 'https://github.com/Nithinreddy44/HRM-Portel'
    },
    {
      name: 'SpeakingGym',
      desc: 'Interactive speech practice & communication coaching web platform.',
      lang: 'TypeScript / Prisma',
      langColor: 'bg-neural-400',
      stars: 4,
      url: 'https://github.com/Nithinreddy44/SpeakingGym'
    },
    {
      name: 'vilker-page',
      desc: 'Animated 3D React Native Skia & Three.js mobile product showcase.',
      lang: 'TypeScript / 3D',
      langColor: 'bg-violet-400',
      stars: 3,
      url: 'https://github.com/Nithinreddy44/vilker-page'
    }
  ];

  const languages = [
    { name: 'Python', pct: '38%', color: 'bg-amber-400' },
    { name: 'TypeScript', pct: '30%', color: 'bg-brand-400' },
    { name: 'JavaScript', pct: '14%', color: 'bg-yellow-400' },
    { name: 'Java / Spring', pct: '10%', color: 'bg-rose-400' },
    { name: 'C / C++', pct: '8%', color: 'bg-indigo-400' },
  ];

  return (
    <section id="github" className="py-10 lg:py-12 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-6" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <GithubIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>OPEN SOURCE &amp; CODE ACTIVITY</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]">
            Open Source <span className="gradient-text">GitHub Repositories</span>
          </CursorHeading>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Explore public source code repositories, commits, and machine learning models on GitHub.
          </p>
        </Reveal>

        {/* GitHub Stats Summary Bar */}
        <Reveal delay={0.05}>
          <SpotlightCard className="rounded-2xl p-6 sm:p-8 mb-10 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-zinc-200 dark:border-white/[0.08]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-600 dark:bg-[#d1fe17]/15 dark:border dark:border-[#d1fe17]/40 text-white dark:text-[#d1fe17] flex items-center justify-center font-bold text-2xl">
                <GithubIcon className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-bold text-zinc-950 dark:text-white flex items-center gap-2">
                  <span>@Nithinreddy44</span>
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">
                  github.com/Nithinreddy44 • 25+ Public Repositories
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => triggerSound('click')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-sm transition-all"
            >
              <span>Explore GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Language Breakdown */}
          <div className="mt-6">
            <div className="text-xs font-mono font-bold text-slate-700 dark:text-slate-300 mb-2.5">
              Codebase Language Distribution:
            </div>
            {/* Visual Bar */}
            <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-200 dark:bg-slate-800 gap-0.5 mb-3">
              {languages.map((l, idx) => (
                <div key={idx} className={`${l.color} h-full`} style={{ width: l.pct }} title={`${l.name} (${l.pct})`} />
              ))}
            </div>
            {/* Legend */}
            <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
              {languages.map((l, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${l.color}`} />
                  <span>{l.name} ({l.pct})</span>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>
        </Reveal>

        {/* Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {featuredRepos.map((repo, idx) => (
            <Reveal key={idx} delay={Math.min(idx * 0.04, 0.2)} className="flex">
              <SpotlightCard className="rounded-2xl w-full flex">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="p-5 sm:p-6 flex flex-col justify-between group w-full relative z-10"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 text-indigo-600 dark:text-[#d1fe17]">
                        <FolderGit2 className="w-4 h-4" />
                        <span className="font-mono text-xs font-semibold group-hover:underline line-clamp-1">
                          {repo.name}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-[#d1fe17] transition-colors flex-shrink-0" />
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                      {repo.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                      <span>{repo.lang}</span>
                    </div>

                    {repo.stars > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-amber-400 fill-current" />
                        <span>{repo.stars}</span>
                      </div>
                    )}
                  </div>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};
