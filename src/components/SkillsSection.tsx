import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { Reveal, SpotlightCard, CursorHeading } from './MotionPrimitives';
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
    if (n.includes('react') || n.includes('next') || n.includes('html') || n.includes('tailwind') || n.includes('typescript') || n.includes('javascript') || n.includes('vite') || n.includes('chrome')) {
      return Code2;
    }
    if (n.includes('ai') || n.includes('llm') || n.includes('rag') || n.includes('prompt') || n.includes('pytorch')) {
      return Brain;
    }
    if (n.includes('aws') || n.includes('vercel') || n.includes('docker') || n.includes('cloudflare') || n.includes('render')) {
      return Cloud;
    }
    if (n.includes('sql') || n.includes('mongo') || n.includes('pinecone') || n.includes('prisma')) {
      return Database;
    }
    if (n.includes('linux') || n.includes('cli')) {
      return Terminal;
    }
    if (n.includes('git')) {
      return GitBranch;
    }
    return Wrench;
  };

  const getCategoryAccent = (id: string) => {
    switch (id) {
      case 'frontend':
      case 'ai-data':
        return 'bg-indigo-500/10 border-indigo-500/25 text-indigo-600 dark:bg-[#d1fe17]/10 dark:border-[#d1fe17]/25 dark:text-[#d1fe17]';
      default:
        return 'bg-zinc-100 dark:bg-white/[0.06] border-zinc-200 dark:border-white/[0.1] text-zinc-900 dark:text-zinc-100';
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
    <section id="skills" className="py-10 lg:py-12 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-6" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-7">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>TECHNICAL STACK &amp; CAPABILITIES</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]">
            Tools &amp; Technologies <span className="gradient-text">I Ship With</span>
          </CursorHeading>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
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
            className={`min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
              selectedCatId === 'all'
                ? 'bg-indigo-600 text-white shadow-glow-indigo dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border dark:border-[#d1fe17]/45 dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)]'
                : 'bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/[0.08] border border-zinc-200 dark:border-white/[0.08]'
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
                className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-glow-indigo dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border dark:border-[#d1fe17]/45 dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)]'
                    : 'bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/[0.08] border border-zinc-200 dark:border-white/[0.08]'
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
                <SpotlightCard className="rounded-2xl p-6 sm:p-7 text-left flex flex-col justify-between w-full group/card">
                  <div className="relative z-10">
                    {/* Category Header */}
                    <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-zinc-200 dark:border-white/[0.08]">
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2.5 rounded-xl border ${accent} shrink-0 transition-transform duration-300 group-hover/card:scale-105`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white tracking-tight">
                            {category.name}
                          </h3>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed">
                            {category.description}
                          </p>
                        </div>
                      </div>
                      <span className="hidden sm:inline-flex text-[11px] font-mono px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08] shrink-0">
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
                            className="p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.025] border border-zinc-200 dark:border-white/[0.06] hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 hover:bg-white dark:hover:bg-white/[0.05] transition-colors flex flex-col justify-between"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <div className="flex items-center gap-2 min-w-0">
                                  <SkillIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17] shrink-0" />
                                  <span className="font-heading font-bold text-xs sm:text-sm text-zinc-950 dark:text-white truncate">
                                    {skill.name}
                                  </span>
                                </div>
                                <span
                                  className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-medium shrink-0 ${
                                    skill.proficiency === 'Production'
                                      ? 'bg-indigo-600/10 text-indigo-700 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] border border-indigo-500/25 dark:border-[#d1fe17]/25'
                                      : 'bg-zinc-200/70 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300 border border-zinc-300/40 dark:border-white/[0.08]'
                                  }`}
                                >
                                  {skill.proficiency}
                                </span>
                              </div>
                              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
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
