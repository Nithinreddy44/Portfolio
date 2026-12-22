import React from 'react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-left">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Background
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
            Experience &amp; Education
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Experience */}
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.05} className="flex">
              <div className="glass-card rounded-2xl p-6 w-full text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      <Briefcase className="w-4 h-4" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                      <Calendar className="w-3 h-3" />
                      <span>{exp.period}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-heading text-zinc-950 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 mb-3">
                    {exp.company}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                    {exp.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-zinc-200 dark:border-white/[0.08]">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          {/* Education */}
          <Reveal delay={0.08} className="flex">
            <div className="glass-card rounded-2xl p-6 w-full text-left flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    <Calendar className="w-3 h-3" />
                    <span>{EDUCATION.period}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold font-heading text-zinc-950 dark:text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mt-0.5 flex items-center gap-1.5">
                  <span>{EDUCATION.institution}</span>
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{EDUCATION.location}</span>
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-white/[0.08]">
                <span className="inline-block text-xs font-mono font-semibold px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-white/[0.05] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.08]">
                  {EDUCATION.focus}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
