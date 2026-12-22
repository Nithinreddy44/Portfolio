import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { GithubIcon } from './Icons';
import { Reveal } from './MotionPrimitives';
import { ExternalLink } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-left">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Selected Work
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
            Projects
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.05} className="flex">
              <article className="glass-card rounded-2xl p-6 flex flex-col justify-between w-full text-left">
                <div>
                  <h3 className="text-xl font-bold font-heading text-zinc-950 dark:text-white mb-4">
                    {project.title}
                  </h3>

                  <div className="space-y-3 text-sm leading-relaxed mb-5">
                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-1">
                        Problem
                      </span>
                      <p className="text-zinc-600 dark:text-zinc-300">{project.problem}</p>
                    </div>

                    <div>
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 block mb-1">
                        What I Built
                      </span>
                      <p className="text-zinc-600 dark:text-zinc-300">{project.solution}</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-zinc-200 dark:border-white/[0.08]">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>GitHub</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
