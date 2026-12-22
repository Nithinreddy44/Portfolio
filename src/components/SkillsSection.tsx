import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { Layers, Server, Brain, Database, Cpu } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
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

  return (
    <section
      id="skills"
      className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-left">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Capabilities
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
            Skills
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = getCategoryIcon(category.icon);
            return (
              <Reveal key={category.id} delay={idx * 0.04} className="flex">
                <div className="glass-card rounded-2xl p-6 w-full text-left flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-heading font-bold text-base text-zinc-950 dark:text-white">
                        {category.name}
                      </h3>
                    </div>

                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4 leading-relaxed">
                      {category.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <span
                          key={skill.name}
                          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-white/[0.05] text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.08]"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
