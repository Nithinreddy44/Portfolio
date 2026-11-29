import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { useSound } from '../context/SoundContext';
import { GithubIcon } from './Icons';
import { 
  ArrowRight, 
  Terminal,
  ExternalLink
} from 'lucide-react';
import { CutzixVisual } from './CutzixVisual';
import { SpeakingGymVisual } from './SpeakingGymVisual';
import { SpeakSkoolVisual } from './SpeakSkoolVisual';
import { AutoHirUVisual } from './AutoHirUVisual';

export const ProjectsSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai-ml', label: 'AI & Machine Learning' },
    { id: 'full-stack', label: 'Full-Stack Applications' },
    { id: 'systems', label: '3D & Systems' },
    { id: 'data', label: 'Data & Analytics' }
  ];

  const autohiruProject = PROJECTS.find(p => p.id === 'autohiru') || PROJECTS[0];
  const speakingGymProject = PROJECTS.find(p => p.id === 'speakinggym') || PROJECTS[0];
  const speakSkoolProject = PROJECTS.find(p => p.id === 'speakskool') || PROJECTS[1];
  const cutzixProject = PROJECTS.find(p => p.id === 'cutzix-blackbox') || PROJECTS[0];
  const otherProjects = PROJECTS.filter(p => p.id !== 'speakinggym' && p.id !== 'speakskool' && p.id !== 'cutzix-blackbox' && p.id !== 'autohiru');

  const filteredProjects = activeCategory === 'all'
    ? otherProjects
    : otherProjects.filter(p => p.category === activeCategory);

  // Category visibility logic for flagship showcase cards
  const showAutoHirU = activeCategory === 'all' || activeCategory === 'full-stack';
  const showSpeakingGym = activeCategory === 'all' || activeCategory === 'full-stack' || activeCategory === 'ai-ml';
  const showSpeakSkool = activeCategory === 'all' || activeCategory === 'full-stack';
  const showCutzix = activeCategory === 'all' || activeCategory === 'full-stack';
  const hasVisibleFlagships = showAutoHirU || showSpeakingGym || showSpeakSkool || showCutzix;

  const handleCategoryChange = (catId: string) => {
    triggerSound('tab');
    setActiveCategory(catId);
  };

  const handleOpenModal = (project: Project) => {
    triggerSound('modal');
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-3">
            <Terminal className="w-3.5 h-3.5" />
            <span>CASE STUDIES & ENGINEERING</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight">
            Featured Engineering <span className="gradient-text">Projects & Case Studies</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Curated software products, machine learning pipelines, and full-stack systems with deep architectural analysis.
          </p>
        </div>

        {/* 1. CATEGORY FILTER TABS (Placed directly above flagship cards, matching reference layout) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-glow-cyan scale-[1.02]'
                    : 'bg-slate-200/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/[0.08] border border-slate-300/40 dark:border-white/5'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 2. INTERACTIVE ANIMATED PRODUCTION FLAGSHIPS */}
        {hasVisibleFlagships && (
          <div className="space-y-12 mb-16">
            
            {/* Flagship: AutoHirU Job-Application Platform */}
            {showAutoHirU && (
              <div className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-300 hover:border-emerald-500/40 text-left">
                {/* Background neon laser lines */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-30">
                  <div className="absolute top-1/4 -left-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent rotate-[-12deg]" />
                  <div className="absolute bottom-1/3 -right-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-500 to-transparent rotate-[-12deg]" />
                </div>

                {/* Visual Column (Left) */}
                <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/60 dark:bg-black/30 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 relative z-10">
                  <AutoHirUVisual onOpenDetails={() => handleOpenModal(autohiruProject)} />
                </div>

                {/* Content Column (Right) */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        FULL-STACK · LEXON IT INTERNSHIP
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Deployment</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                      AutoHirU — Job-Application Platform
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3.5">
                      A multi-portal job-application platform: students build a profile and resume once, and the Auto Apply engine and Chrome extension fill applications and track the status of each one. Ships with a student portal, a secure admin console, a referral program, and Gmail-based company-reply alerts.
                    </p>

                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 mb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Real-world problem:</strong> Applying to jobs is repetitive. AutoHirU automates form-filling, tailors the resume to each job description, and keeps every application tracked in one place.
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25 mb-5">
                      <span className="text-emerald-400">✦</span>
                      <span>Built from scratch in a 3-month internship, deployed live</span>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {['Next.js', 'TypeScript', 'Tailwind', 'Clerk', 'PostgreSQL', 'Chrome Extension', 'Cloudflare Workers', 'Render'].map(tag => (
                        <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                    <a
                      href="https://app.autohiru.workers.dev/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => triggerSound('success')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-cyan-600 hover:from-emerald-400 hover:to-cyan-500 text-white shadow-glow-cyan transition-all transform active:scale-95"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => handleOpenModal(autohiruProject)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/10 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Flagship 01: Speaking Gym Showcase Split Card */}
            {showSpeakingGym && (
              <div className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-300 hover:border-cyan-500/40 text-left">
                {/* Background neon laser lines */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-30">
                  <div className="absolute top-1/4 -left-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent rotate-[-12deg]" />
                  <div className="absolute bottom-1/3 -right-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent rotate-[-12deg]" />
                </div>

                {/* Visual Column (Left) */}
                <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/60 dark:bg-black/30 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 relative z-10">
                  <SpeakingGymVisual onOpenDetails={() => handleOpenModal(speakingGymProject)} />
                </div>

                {/* Content Column (Right) */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                        AI &amp; EDTECH · LIVE DEPLOYMENT
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Platform</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                      Speaking Gym — Spoken-English &amp; Interview Practice Platform
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3.5">
                      A multi-drill spoken-English and interview practice platform: students build verbal confidence and interview fluency through guided speech drills, instant pacing telemetry, and structured conversational question banks. Ships with real-time audio recording, WPM cadence tracking, and comprehensive feedback.
                    </p>

                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 mb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Real-world problem:</strong> Freshers and engineering graduates frequently freeze during technical and HR interviews, struggling with spoken fluency and pacing without structured, low-pressure daily vocal practice.
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-500/25 mb-5">
                      <span className="text-cyan-400">✦</span>
                      <span>Built from scratch, deployed live on Vercel with real-time speech analytics</span>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Prisma', 'Speech Analytics', 'Lucide React', 'Vercel'].map(tag => (
                        <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                    <a
                      href="https://speaking-gym-eta.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => triggerSound('success')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-glow-cyan transition-all transform active:scale-95"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => handleOpenModal(speakingGymProject)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/10 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Flagship 02: SpeakSkool Split Card */}
            {showSpeakSkool && (
              <div className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-300 hover:border-emerald-500/40 text-left">
                {/* Background neon laser lines */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20 dark:opacity-30">
                  <div className="absolute top-1/3 -right-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent rotate-[-12deg]" />
                  <div className="absolute bottom-1/4 -left-20 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-teal-500 to-transparent rotate-[-12deg]" />
                </div>

                {/* Visual Column (Left) */}
                <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/60 dark:bg-black/30 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 relative z-10">
                  <SpeakSkoolVisual onOpenDetails={() => handleOpenModal(speakSkoolProject)} />
                </div>

                {/* Content Column (Right) */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                        EDTECH &amp; COACHING · LIVE DEPLOYMENT
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Platform</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                      SpeakSkool — 1-on-1 Communication Coaching Platform
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3.5">
                      Personalised 2-month, 1-on-1 English communication coaching programme for Indian students and young working professionals. Features an 8-parameter diagnostic speech assessment, dynamic weekly workbooks, and dedicated weekend live coaching workflows.
                    </p>

                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 mb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Real-world problem:</strong> Students and young working professionals struggle with spoken English grammar, vocabulary limitations, and interview confidence without individualized, diagnostic-driven mentor guidance.
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/25 mb-5">
                      <span className="text-emerald-400">✦</span>
                      <span>Built from scratch, deployed live on Vercel with 8-parameter diagnostic assessment</span>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Edge CDN', 'Vercel'].map(tag => (
                        <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                    <a
                      href="https://speakskool.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => triggerSound('success')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white shadow-glow-cyan transition-all transform active:scale-95"
                    >
                      <span>Live Platform</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => handleOpenModal(speakSkoolProject)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/10 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Flagship 03: Cutzix Split Card */}
            {showCutzix && (
              <div className="relative glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 shadow-2xl transition-all duration-300 hover:border-amber-500/40 text-left">
                {/* Visual Column (Left) */}
                <div className="lg:col-span-6 p-4 sm:p-6 lg:p-8 bg-slate-100/60 dark:bg-black/30 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 relative z-10">
                  <CutzixVisual onOpenDetails={() => handleOpenModal(cutzixProject)} />
                </div>

                {/* Content Column (Right) */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between relative z-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-amber-600 dark:text-amber-300 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                        FULL-STACK · PRODUCTION SAAS
                      </span>
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Live Platform</span>
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900 dark:text-white tracking-tight mb-3">
                      Cutzix (BlackBox) — Real-Time Salon &amp; Chair Booking
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3.5">
                      An end-to-end salon discovery and appointment platform featuring real-time barber chair tracking, dynamic booking slots, multi-shop geo discovery, and unified client-merchant interfaces.
                    </p>

                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 mb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong className="text-slate-900 dark:text-white">Real-world problem:</strong> Customers face unpredictable wait times at salons without visibility into current chair occupancy or service queues.
                    </div>

                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/25 mb-5">
                      <span className="text-amber-500">✦</span>
                      <span>End-to-end full-stack system deployed live on Vercel</span>
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {['React', 'TypeScript', 'Next.js', 'Expo Web', 'Tailwind CSS', 'Node.js', 'Real-Time Telemetry', 'Vercel'].map(tag => (
                        <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
                    <a
                      href="https://black-box-peach.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => triggerSound('success')}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-400 hover:to-rose-500 text-white shadow-glow-cyan transition-all transform active:scale-95"
                    >
                      <span>Live Platform</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button
                      onClick={() => handleOpenModal(cutzixProject)}
                      className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 text-slate-800 dark:text-white border border-slate-300/50 dark:border-white/10 transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* 3. PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 hover:border-brand-500/50 transition-all duration-300 flex flex-col justify-between group shadow-lg hover:shadow-glow-cyan"
            >
              {/* Project Card Content */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20">
                      {project.category}
                    </span>
                    {project.badge && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white group-hover:text-brand-500 dark:group-hover:text-brand-400 transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-3">
                    {project.tagline}
                  </p>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 4).map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-200/60 dark:bg-white/[0.03] text-slate-600 dark:text-slate-400"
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
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-white/5">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="text-xs font-semibold text-brand-500 dark:text-brand-400 hover:text-brand-300 flex items-center gap-1 group/btn"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="px-2 py-1 rounded-md text-[11px] font-semibold bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 border border-brand-500/20 flex items-center gap-1 transition-colors"
                        title="Open Live Demo"
                      >
                        <span>Demo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => triggerSound('click')}
                      className="p-1.5 rounded-lg bg-slate-200/70 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

            </div>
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
