import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { useSound } from '../context/SoundContext';
import { GithubIcon } from './Icons';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { CutzixVisual } from './CutzixVisual';
import { SpeakingGymVisual } from './SpeakingGymVisual';
import { SpeakSkoolVisual } from './SpeakSkoolVisual';
import { AutoHirUVisual } from './AutoHirUVisual';
import { TriporaVisual } from './TriporaVisual';
import { ProjectCardVisual } from './ProjectCardVisual';

export const ProjectsSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'full-stack', label: 'Full-Stack Applications' },
    { id: 'ai-ml', label: 'AI & Machine Learning' },
    { id: 'systems', label: '3D & Systems' },
    { id: 'data', label: 'Data & Analytics' },
  ];

  const triporaProject = PROJECTS.find((p) => p.id === 'tripora') || PROJECTS[0];
  const cutzixProject = PROJECTS.find((p) => p.id === 'cutzix-blackbox') || PROJECTS[0];
  const autohiruProject = PROJECTS.find((p) => p.id === 'autohiru') || PROJECTS[0];
  const speakingGymProject = PROJECTS.find((p) => p.id === 'speakinggym') || PROJECTS[0];
  const speakSkoolProject = PROJECTS.find((p) => p.id === 'speakskool') || PROJECTS[0];

  const flagshipIds = new Set(['tripora', 'cutzix-blackbox', 'autohiru', 'speakinggym', 'speakskool']);
  const otherProjects = PROJECTS.filter((p) => !flagshipIds.has(p.id));

  const filteredProjects =
    activeCategory === 'all'
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeCategory);

  const showTripora =
    activeCategory === 'all' ||
    activeCategory === 'ai-ml' ||
    activeCategory === 'full-stack' ||
    activeCategory === 'systems';
  const showCutzix = activeCategory === 'all' || activeCategory === 'full-stack';
  const showAutoHirU = activeCategory === 'all' || activeCategory === 'full-stack';
  const showSpeakingGym = activeCategory === 'all' || activeCategory === 'full-stack' || activeCategory === 'ai-ml';
  const showSpeakSkool = activeCategory === 'all' || activeCategory === 'full-stack';
  const hasVisibleFlagships = showTripora || showCutzix || showAutoHirU || showSpeakingGym || showSpeakSkool;

  const handleCategoryChange = (catId: string) => {
    triggerSound('tab');
    setActiveCategory(catId);
  };

  const handleOpenModal = (project: Project) => {
    triggerSound('modal');
    setSelectedProject(project);
  };

  const hasDedicatedRepoUrl = (url: string) =>
    url && url.startsWith('https://github.com/Nithinreddy44/') && url !== 'https://github.com/Nithinreddy44';

  return (
    <section id="projects" className="py-24 lg:py-32 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SELECTED WORK & CASE STUDIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.025em]">
            Featured Engineering <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Production web platforms, AI-powered tools, and scalable software architectures engineered end-to-end.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-14"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-500 to-neural-600 text-white shadow-glow-cyan'
                    : 'bg-slate-200/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/[0.08] border border-slate-300/40 dark:border-white/[0.07]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 1. DOMINANT ALTERNATING FLAGSHIP SHOWCASES */}
        {hasVisibleFlagships && (
          <div className="space-y-10 lg:space-y-14 mb-16">

            {/* Flagship 1: TRIPORA — AI Travel Discovery, Planning & 3D Platform (Visual Left) */}
            {showTripora && (
              <Reveal>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-500 hover:border-sky-500/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/70 dark:bg-black/35 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <TriporaVisual onOpenDetails={() => handleOpenModal(triporaProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-sky-600 dark:text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
                          AI · 3D · FULL-STACK MONOREPO
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                        TRIPORA — AI Travel Planning &amp; 3D Discovery
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        AI-powered travel planning platform featuring interactive 3D destination discovery, personalized RAG itinerary synthesis, MapLibre GL maps, budget estimation, weather insights, and transit info.
                      </p>

                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Engineering Highlight:</strong> Full-stack monorepo pairing a Next.js App Router + React Three Fiber 3D globe frontend with a FastAPI async backend, SQLAlchemy ORM, and RBAC Admin Control Center.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'React 19', 'TypeScript', 'FastAPI', 'Three.js / R3F', 'MapLibre GL', 'RAG / AI', 'PostgreSQL', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                      <a
                        href="https://tripora-snowy-nu.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white shadow-glow-cyan transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href="https://github.com/Nithinreddy44/Tripora"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('click')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(triporaProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 2: CUTZIX – Barber Management Platform (Content Left, Visual Right) */}
            {showCutzix && (
              <Reveal>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-500 hover:border-amber-500/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/70 dark:bg-black/35 flex flex-col justify-center border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-white/[0.08] relative z-10 order-1 lg:order-2 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <CutzixVisual onOpenDetails={() => handleOpenModal(cutzixProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10 order-2 lg:order-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-amber-600 dark:text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                          FULL-STACK · PRODUCTION SAAS
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                        CUTZIX — Barber Management &amp; Booking Platform
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        End-to-end salon discovery and barber management platform featuring real-time chair occupancy telemetry, dynamic appointment slot reservation, and unified client-merchant interfaces.
                      </p>

                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Engineering Highlight:</strong> Real-time station state engine coordinating multi-chair availability without race conditions across mobile and desktop viewports.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['React', 'TypeScript', 'Next.js', 'Expo Web', 'Tailwind CSS', 'Node.js', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                      <a
                        href="https://black-box-peach.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white shadow-glow-cyan transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(cutzixProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 3: AutoHirU (Visual Left, Content Right on Desktop) */}
            {showAutoHirU && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-500 hover:border-emerald-500/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/70 dark:bg-black/35 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <AutoHirUVisual onOpenDetails={() => handleOpenModal(autohiruProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                          FULL-STACK · LEXONIT INTERNSHIP
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Deployment</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                        AutoHirU — Job-Application Platform
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        Multi-portal job-application platform where candidates build a master profile once and the Auto Apply engine + Chrome extension populate applications and track every status in one place.
                      </p>

                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Engineering Highlight:</strong> Built from scratch during my LexonIT internship with student portal, admin console, referral program, and Cloudflare Workers edge API.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk', 'PostgreSQL', 'Chrome Extension', 'Cloudflare Workers', 'Render'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                      <a
                        href="https://app.autohiru.workers.dev/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white shadow-glow-cyan transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(autohiruProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 4: Speaking Gym (Content Left, Visual Right) */}
            {showSpeakingGym && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-500 hover:border-cyan-500/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/70 dark:bg-black/35 flex flex-col justify-center border-b lg:border-b-0 lg:border-l border-slate-200 dark:border-white/[0.08] relative z-10 order-1 lg:order-2 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <SpeakingGymVisual onOpenDetails={() => handleOpenModal(speakingGymProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10 order-2 lg:order-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                          AI &amp; EDTECH · LIVE DEPLOYMENT
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                        Speaking Gym — Spoken-English &amp; Interview Platform
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        Mobile-first spoken-English and interview practice platform with guided vocal drills, real-time audio waveform capture, WPM pacing cadence telemetry, and structured interview prompts.
                      </p>

                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Engineering Highlight:</strong> Low-latency Web Audio API capture & real-time speech cadence analyzer calibrated for 130–150 WPM interview delivery.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Prisma', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                      <a
                        href="https://speaking-gym-eta.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-glow-cyan transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href="https://github.com/Nithinreddy44/SpeakingGym"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('click')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(speakingGymProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 5: SpeakSkool (Visual Left, Content Right) */}
            {showSpeakSkool && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-500 hover:border-emerald-500/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/70 dark:bg-black/35 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <SpeakSkoolVisual onOpenDetails={() => handleOpenModal(speakSkoolProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                          EDTECH &amp; COACHING · LIVE DEPLOYMENT
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                        SpeakSkool — 1-on-1 Communication Coaching
                      </h3>

                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        Personalised 2-month, 1-on-1 English communication coaching platform featuring an 8-parameter diagnostic speech assessment, dynamic weekly workbooks, and weekend mentoring workflows.
                      </p>

                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-white">Engineering Highlight:</strong> Vite + React 18 SPA delivering instant global edge performance and responsive multi-step diagnostic assessment UX.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-slate-200 dark:border-white/[0.08]">
                      <a
                        href="https://speakskool.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-glow-cyan transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(speakSkoolProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

          </div>
        )}

        {/* 2. ENGINEERING GALLERY GRID (CodeScope, AI Voice Agent, HRM Portal, Chatbot, Expense Tracker, ML & Systems) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={Math.min(idx * 0.05, 0.25)} className="flex">
              <SpotlightCard
                data-cursor="project"
                data-cursor-text="Details"
                className="rounded-2xl overflow-hidden flex flex-col justify-between group w-full text-left"
              >
                <article className="flex flex-col justify-between h-full relative z-10">
                {/* Visual Thumbnail with Smooth Hover Zoom */}
                <ProjectCardVisual projectId={project.id} badge={project.badge} />

                {/* Card Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                        {project.category}
                      </span>
                      {project.badge && (
                        <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 truncate max-w-[160px]">
                          {project.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors mb-2 leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3 leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>

                  <div>
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.technologies.slice(0, 4).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-200/70 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.05]"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-400">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => handleOpenModal(project)}
                        className="min-h-[36px] text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-400 dark:hover:text-brand-300 flex items-center gap-1.5 group/btn"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </button>

                      <div className="flex items-center gap-2">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerSound('success')}
                            className="min-h-[36px] px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 border border-brand-500/20 flex items-center gap-1 transition-colors"
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}

                        {hasDedicatedRepoUrl(project.githubUrl) && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => triggerSound('click')}
                            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-300/40 dark:border-white/[0.06] transition-colors"
                            aria-label={`View ${project.title} source code on GitHub`}
                          >
                            <GithubIcon className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

      </div>

      {/* Case Study Modal Overlay */}
      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
