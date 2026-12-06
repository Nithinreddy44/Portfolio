import React from 'react';
import { PERSONAL_INFO, EDUCATION } from '../data/portfolioData';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import {
  GraduationCap,
  Code,
  Cpu,
  MapPin,
  Layers,
  Workflow,
  Sparkles,
  Server,
  Palette,
} from 'lucide-react';

export const About: React.FC = () => {
  const pillars = [
    {
      title: 'Full-Stack & Product Engineering',
      desc: 'Building production-oriented web systems from zero to deployment with React, Next.js, TypeScript, and Node.js.',
      icon: Layers,
      color: 'text-brand-400 bg-brand-400/10 border-brand-400/20',
    },
    {
      title: 'AI & Generative AI Systems',
      desc: 'Integrating LLMs, semantic RAG pipelines, vector stores, and predictive machine learning models into reliable products.',
      icon: Cpu,
      color: 'text-neural-400 bg-neural-400/10 border-neural-400/20',
    },
    {
      title: 'APIs & Backend Architecture',
      desc: 'Designing low-latency RESTful APIs, relational data schemas, and microservice pipelines using Python, FastAPI, and Java.',
      icon: Server,
      color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    },
    {
      title: 'UI/UX & Problem Solving',
      desc: 'Translating ambiguous real-world problems into clean, responsive interfaces with intentional motion and strong engineering rigor.',
      icon: Palette,
      color: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-16" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <Reveal className="max-w-3xl mb-14 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT &amp; ENGINEERING PHILOSOPHY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.1]">
            A little about <span className="gradient-text">what I build.</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed">
            Bridging AI research, resilient backend architecture, and thoughtful frontend craft into software built for real users.
          </p>
        </Reveal>

        {/* Split-Screen Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">

          {/* LEFT: Editorial Profile Card & Academic Foundation */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col">
            <SpotlightCard className="p-6 sm:p-8 rounded-3xl flex flex-col justify-between h-full relative overflow-hidden">
              <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-start lg:items-start gap-5 w-full text-center sm:text-left">
                {/* Portrait Frame */}
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border border-brand-400/30 shadow-glow-cyan flex-shrink-0 bg-slate-900 group">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 via-transparent to-transparent pointer-events-none" />
                </div>

                <div className="flex flex-col">
                  <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs font-mono text-brand-500 dark:text-brand-400 mt-1">
                    Software · AI · Full-Stack Engineer
                  </p>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-2.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" />
                    <span>{PERSONAL_INFO.location}</span>
                  </div>
                  <div className="mt-3 inline-flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-1 rounded-lg bg-brand-500/10 border border-brand-500/20 text-[11px] font-mono text-brand-700 dark:text-brand-300 w-fit mx-auto sm:mx-0">
                    <Workflow className="w-3 h-3 text-brand-400" />
                    <span>Production-First Builder</span>
                  </div>
                </div>
              </div>

              {/* Education & Research Track */}
              <div className="relative z-10 w-full mt-8 pt-6 border-t border-slate-200 dark:border-white/[0.08] text-left">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2 text-slate-900 dark:text-white font-semibold text-sm">
                    <GraduationCap className="w-4 h-4 text-brand-400" />
                    <span>Education &amp; Research</span>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300">
                    {EDUCATION.period}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  {EDUCATION.degree}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {EDUCATION.institution} · {EDUCATION.location}
                </p>

                <ul className="mt-4 space-y-2">
                  {EDUCATION.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-1.5 flex-shrink-0" />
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
              <SpotlightCard className="p-6 sm:p-8 rounded-3xl text-left">
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="p-2 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400">
                      <Code className="w-4 h-4" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-slate-900 dark:text-white">
                      Software Engineering Background &amp; Approach
                    </h3>
                  </div>

                  <div className="space-y-4 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    <p>
                      I'm a Computer Science Engineering student (2022–2026) and <strong className="text-slate-900 dark:text-white">AI Full-Stack Engineer Intern at LexonIT Solutions</strong>. Over the past few years, I've focused on turning ideas into deployed production applications—from multi-portal job automation platforms and real-time salon management SaaS to AI-powered developer inspection suites and interactive coaching tools.
                    </p>
                    <p>
                      My engineering workflow spans the full stack: structuring clean <strong className="text-slate-900 dark:text-white">React and Next.js interfaces</strong> with responsive UI/UX execution, orchestrating scalable <strong className="text-slate-900 dark:text-white">Python, FastAPI, Node.js, and REST API backends</strong>, and embedding practical <strong className="text-slate-900 dark:text-white">Generative AI, LLMs, and RAG</strong> workflows backed by SQL and cloud infrastructure.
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
                          <div className={`p-2 rounded-xl border ${item.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white">
                            {item.title}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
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
