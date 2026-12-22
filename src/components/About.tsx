import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './MotionPrimitives';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.12] shrink-0 bg-zinc-900">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                width={112}
                height={112}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-3">
                About
              </h2>
              <div className="space-y-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {PERSONAL_INFO.aboutSentences.map((sentence, idx) => (
                  <p key={idx}>{sentence}</p>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
