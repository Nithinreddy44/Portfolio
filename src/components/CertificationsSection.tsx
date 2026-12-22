import React from 'react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';
import { Award, Building2 } from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certification"
      className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-left">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Credential
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
            Certification
          </h2>
        </Reveal>

        <div className="max-w-2xl">
          {CERTIFICATIONS.map((cert) => (
            <Reveal key={cert.id}>
              <div className="glass-card rounded-2xl p-6 text-left">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    {cert.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold font-heading text-zinc-950 dark:text-white">
                  {cert.title}
                </h3>

                <div className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400 mt-1 mb-3">
                  <Building2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{cert.issuer}</span>
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
