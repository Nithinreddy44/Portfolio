import React from 'react';
import { EDUCATION } from '../data/portfolioData';
import { Reveal, SpotlightCard, CursorHeading } from './MotionPrimitives';
import { GraduationCap, Award, BookOpen, MapPin, Calendar, Sparkles } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="py-10 lg:py-14 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center text-center mb-9">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-3">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <CursorHeading
            as="h2"
            className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]"
          >
            Education &amp; <span className="gradient-text">Research Honors</span>
          </CursorHeading>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Computer Science &amp; Engineering degree track, academic performance, and published machine learning research.
          </p>
        </Reveal>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Primary B.Tech Degree Card */}
          <Reveal delay={0.05} className="md:col-span-7 flex">
            <SpotlightCard className="p-6 sm:p-8 rounded-2xl w-full flex flex-col justify-between text-left">
              <div className="relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-indigo-500/20 dark:border-[#d1fe17]/25 font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{EDUCATION.period}</span>
                  </span>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1]">
                    CGPA: 8.3 / 10
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
                  {EDUCATION.degree}
                </h3>

                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-2">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                    {EDUCATION.institution}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
                    {EDUCATION.location}
                  </span>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed p-3.5 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06]">
                  <strong className="text-zinc-950 dark:text-white">Core Focus:</strong> {EDUCATION.focus}
                </p>
              </div>

              <div className="relative z-10 mt-5 pt-4 border-t border-zinc-200 dark:border-white/[0.08]">
                <ul className="space-y-2">
                  {EDUCATION.highlights.slice(0, 2).map((item, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 flex items-start gap-2 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-[#d1fe17] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* Verified Research & Academic Highlights */}
          <Reveal delay={0.1} className="md:col-span-5 flex">
            <SpotlightCard className="p-6 sm:p-8 rounded-2xl w-full flex flex-col justify-between text-left">
              <div className="relative z-10">
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-indigo-500/20 dark:border-[#d1fe17]/25">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg text-zinc-950 dark:text-white">
                      Honors &amp; Research
                    </h3>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                      Academic &amp; Technical Track
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {EDUCATION.highlights.slice(2).map((highlight, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/[0.06] text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 flex items-start gap-2.5 leading-relaxed"
                    >
                      {idx === 0 ? (
                        <BookOpen className="w-4 h-4 text-indigo-600 dark:text-[#d1fe17] mt-0.5 shrink-0" />
                      ) : (
                        <Sparkles className="w-4 h-4 text-indigo-600 dark:text-[#d1fe17] mt-0.5 shrink-0" />
                      )}
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
