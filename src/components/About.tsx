import React from 'react';
import { PERSONAL_INFO, EDUCATION } from '../data/portfolioData';
import { Reveal, SpotlightCard, CursorHeading } from './MotionPrimitives';
import {
  GraduationCap,
  Code,
  Cpu,
  MapPin,
  Layers,
  Sparkles,
  Server,
  Palette,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export const About: React.FC = () => {
  const pillars = [
    {
      title: 'Full-Stack & Product Engineering',
      desc: 'Building production-oriented web systems from zero to deployment with React, Next.js, TypeScript, and Node.js.',
      icon: Layers,
      accent: 'text-indigo-600 dark:text-[#d1fe17] bg-indigo-500/10 dark:bg-[#d1fe17]/10 border-indigo-500/20 dark:border-[#d1fe17]/20',
    },
    {
      title: 'AI & Generative AI Systems',
      desc: 'Integrating LLMs, semantic RAG pipelines, vector stores, and predictive machine learning models into reliable products.',
      icon: Cpu,
      accent: 'text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-white/[0.06] border-zinc-200 dark:border-white/[0.1]',
    },
    {
      title: 'APIs & Backend Architecture',
      desc: 'Designing low-latency RESTful APIs, relational data schemas, and microservice pipelines using Python, FastAPI, and Java.',
      icon: Server,
      accent: 'text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-white/[0.06] border-zinc-200 dark:border-white/[0.1]',
    },
    {
      title: 'UI/UX & Problem Solving',
      desc: 'Translating ambiguous real-world problems into clean, responsive interfaces with intentional motion and strong engineering rigor.',
      icon: Palette,
      accent: 'text-indigo-600 dark:text-[#d1fe17] bg-indigo-500/10 dark:bg-[#d1fe17]/10 border-indigo-500/20 dark:border-[#d1fe17]/20',
    },
  ];

  return (
    <section id="about" className="py-10 lg:py-12 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-6" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <Reveal className="max-w-3xl mb-8 lg:mb-10 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>ABOUT &amp; ENGINEERING PHILOSOPHY</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em] leading-[1.08]">
            A little about <span className="gradient-text">what I build.</span>
          </CursorHeading>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed">
            Bridging AI research, resilient backend architecture, and thoughtful frontend craft into software built for real users.
          </p>
        </Reveal>

        {/* Split-Screen Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">

          {/* LEFT: Editorial Profile Card & Academic Foundation */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col">
            <SpotlightCard className="p-6 sm:p-8 rounded-2xl flex flex-col justify-start gap-5 h-full relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-start lg:items-start gap-5 w-full text-center sm:text-left">
                {/* Portrait Frame */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.12] flex-shrink-0 bg-zinc-900 group shadow-md">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="flex flex-col">
                  <h3 className="font-heading font-bold text-xl text-zinc-950 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono text-indigo-600 dark:text-[#d1fe17] mt-1 font-medium">
                    Software · AI · Full-Stack Engineer
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                </div>
              </div>

              {/* Verified Quick Proof Metrics & Profile Links */}
              <div className="relative z-10 w-full pt-5 border-t border-zinc-200 dark:border-white/[0.08] space-y-4">
                <div className="grid grid-cols-3 gap-2.5 text-left">
                  <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07]">
                    <div className="font-heading font-bold text-sm text-indigo-600 dark:text-[#d1fe17]">
                      8.3 / 10
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      B.E. CGPA
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07]">
                    <div className="font-heading font-bold text-sm text-zinc-950 dark:text-white">
                      9 Papers
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      AI Research
                    </div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.07]">
                    <div className="font-heading font-bold text-sm text-emerald-600 dark:text-emerald-400">
                      11 Live
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      Prod SaaS
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-white/[0.05] hover:bg-indigo-500/10 dark:bg-[#d1fe17]/10 text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-[#d1fe17] border border-zinc-200 dark:border-white/[0.08] transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={PERSONAL_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-white/[0.05] hover:bg-indigo-500/10 dark:bg-[#d1fe17]/10 text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-[#d1fe17] border border-zinc-200 dark:border-white/[0.08] transition-colors"
                  >
                    <LinkedinIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 dark:bg-white/[0.05] hover:bg-indigo-500/10 dark:bg-[#d1fe17]/10 text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-[#d1fe17] border border-zinc-200 dark:border-white/[0.08] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Education & Research Track */}
              <div className="relative z-10 w-full pt-5 border-t border-zinc-200 dark:border-white/[0.08] text-left">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-zinc-950 dark:text-white font-semibold text-sm">
                    <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-[#d1fe17]" />
                    <span>Education &amp; Research</span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300">
                    {EDUCATION.period}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  {EDUCATION.degree}
                </h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {EDUCATION.institution} · {EDUCATION.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {EDUCATION.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-[#d1fe17] mt-1.5 flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* RIGHT: Narrative & 4 Engineering Pillars */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <Reveal delay={0.14}>
              <SpotlightCard className="p-6 sm:p-8 rounded-2xl text-left">
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="p-2 rounded-lg bg-indigo-500/10 dark:bg-[#d1fe17]/10 border border-indigo-500/20 dark:border-[#d1fe17]/20 text-indigo-600 dark:text-[#d1fe17]">
                      <Code className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-zinc-950 dark:text-white">
                      Software Engineering Background &amp; Approach
                    </h3>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    <p>
                      I'm a Computer Science Engineering student (2022–2026) and <strong className="text-zinc-950 dark:text-white font-semibold">AI Full-Stack Engineer Intern at LexonIT Solutions</strong>. Over the past few years, I've focused on turning ideas into deployed production applications—from multi-portal job automation platforms and real-time salon management SaaS to AI-powered developer inspection suites and interactive coaching tools.
                    </p>
                    <p>
                      My engineering workflow spans the full stack: structuring clean <strong className="text-zinc-950 dark:text-white font-semibold">React and Next.js interfaces</strong> with responsive UI/UX execution, orchestrating scalable <strong className="text-zinc-950 dark:text-white font-semibold">Python, FastAPI, Node.js, and REST API backends</strong>, and embedding practical <strong className="text-zinc-950 dark:text-white font-semibold">Generative AI, LLMs, and RAG</strong> workflows backed by SQL and cloud infrastructure.
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>

            {/* Four Bento Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal
                    key={idx}
                    delay={0.18 + idx * 0.06}
                    className="flex"
                  >
                    <SpotlightCard className="p-5 rounded-2xl flex flex-col justify-between text-left w-full">
                      <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className={`p-2 rounded-lg border ${item.accent}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <h4 className="font-heading font-bold text-sm text-zinc-950 dark:text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
