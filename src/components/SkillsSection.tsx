import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { Reveal, SpotlightCard } from './MotionPrimitives';
import {
  Terminal,
  Brain,
  Layers,
  Server,
  Database,
  Cpu,
  Sparkles,
  Code2,
  Cloud,
  GitBranch,
  Wrench,
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [selectedCatId, setSelectedCatId] = useState<string>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Terminal':
        return Terminal;
      case 'Brain':
        return Brain;
      case 'Layers':
        return Layers;
      case 'Server':
        return Server;
      case 'Database':
        return Database;
      default:
        return Cpu;
    }
  };

  const getSkillBadgeIcon = (skillName: string) => {
    const n = skillName.toLowerCase();
    if (n.includes('react') || n.includes('next') || n.includes('html') || n.includes('tailwind') || n.includes('typescript') || n.includes('javascript')) {
      return Code2;
    }
    if (n.includes('ai') || n.includes('llm') || n.includes('rag') || n.includes('prompt') || n.includes('pytorch')) {
      return Brain;
    }
    if (n.includes('aws') || n.includes('vercel') || n.includes('docker')) {
      return Cloud;
    }
    if (n.includes('sql') || n.includes('mongo') || n.includes('pinecone')) {
      return Database;
    }
    if (n.includes('git')) {
      return GitBranch;
    }
    return Wrench;
  };

  const getCategoryAccent = (id: string) => {
    switch (id) {
      case 'frontend':
        return 'from-cyan-500/20 to-sky-500/5 border-cyan-500/25 text-cyan-400';
      case 'backend':
        return 'from-emerald-500/20 to-teal-500/5 border-emerald-500/25 text-emerald-400';
      case 'ai-data':
        return 'from-violet-500/20 to-indigo-500/5 border-violet-500/25 text-violet-400';
      case 'database-cloud':
        return 'from-amber-500/20 to-orange-500/5 border-amber-500/25 text-amber-400';
      default:
        return 'from-indigo-500/20 to-cyan-500/5 border-indigo-500/25 text-indigo-400';
    }
  };

  const filteredCategories =
    selectedCatId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCatId);

  const handleFilterClick = (id: string) => {
    triggerSound('tab');
    setSelectedCatId(id);
  };

  return (
    <section id="skills" className="py-20 lg:py-28 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-16" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>TECHNICAL STACK &amp; CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-heading text-slate-900 dark:text-white tracking-[-0.025em]">
            Tools &amp; Technologies <span className="gradient-text">I Ship With</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl">
            Interactive bento matrix organized by architectural layer—verified in live web deployments, APIs, and AI systems.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by discipline"
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCatId === 'all'}
            onClick={() => handleFilterClick('all')}
            className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedCatId === 'all'
                ? 'bg-gradient-to-r from-brand-500 to-neural-600 text-white shadow-glow-cyan'
                : 'bg-slate-200/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/[0.08] border border-slate-300/40 dark:border-white/[0.07]'
            }`}
          >
            All Disciplines
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            const isActive = selectedCatId === cat.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={cat.id}
                onClick={() => handleFilterClick(cat.id)}
                className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-500 to-neural-600 text-white shadow-glow-cyan'
                    : 'bg-slate-200/70 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-white/[0.08] border border-slate-300/40 dark:border-white/[0.07]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Compact High-Craft Bento Grid */}
        <div
          className={`grid gap-6 items-stretch ${
            filteredCategories.length === 1
              ? 'grid-cols-1 max-w-4xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-2'
          }`}
        >
          {filteredCategories.map((category, cIdx) => {
            const Icon = getCategoryIcon(category.icon);
            const accent = getCategoryAccent(category.id);
            const isFullSpanLast =
              selectedCatId === 'all' &&
              filteredCategories.length % 2 === 1 &&
              cIdx === filteredCategories.length - 1;

            return (
              <Reveal
                key={category.id}
                delay={cIdx * 0.05}
                className={`flex ${isFullSpanLast ? 'lg:col-span-2' : ''}`}
              >
                <SpotlightCard className="rounded-3xl p-6 sm:p-7 text-left flex flex-col justify-between w-full group/card">
                  <div className="relative z-10">
                    {/* Category Header */}
                    <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-slate-200 dark:border-white/[0.07]">
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2.5 rounded-xl bg-gradient-to-br border ${accent} shrink-0 transition-transform duration-300 group-hover/card:scale-105`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white tracking-tight">
                            {category.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-200/70 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300 border border-slate-300/40 dark:border-white/[0.06] shrink-0">
                        {category.skills.length} Stack
                      </span>
                    </div>

                    {/* 2-Column / 3-Column Interactive Skill Tiles */}
                    <div className={`grid gap-3 ${isFullSpanLast ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'}`}>
                      {category.skills.map((skill) => {
                        const SkillIcon = getSkillBadgeIcon(skill.name);
                        return (
                          <motion.div
                            key={skill.name}
                            whileHover={{ y: -2 }}
                            transition={{ duration: 0.16 }}
                            className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-white/[0.025] border border-slate-200/80 dark:border-white/[0.06] hover:border-brand-400/35 hover:bg-white dark:hover:bg-white/[0.05] transition-colors flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <div className="flex items-center gap-2 min-w-0">
                                  <SkillIcon className="w-3.5 h-3.5 text-brand-500 dark:text-brand-400 shrink-0" />
                                  <span className="font-heading font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                                    {skill.name}
                                  </span>
                                </div>
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-medium shrink-0 ${
                                    skill.proficiency === 'Production'
                                      ? 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25'
                                      : skill.proficiency === 'Advanced'
                                      ? 'bg-brand-500/12 text-brand-600 dark:text-brand-400 border border-brand-500/25'
                                      : 'bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {skill.proficiency}
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                                {skill.context}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};
