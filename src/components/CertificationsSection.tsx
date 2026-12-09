import React, { useEffect, useState } from 'react';
import { CERTIFICATIONS, PERSONAL_INFO } from '../data/portfolioData';
import type { Certification } from '../types';
import { useSound } from '../context/SoundContext';
import { Reveal, CursorHeading } from './MotionPrimitives';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  Building2, 
  Terminal, 
  FolderOpen,
  X
} from 'lucide-react';

export const CertificationsSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedCert) {
        triggerSound('click');
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert, triggerSound]);

  const handleCertClick = (cert: Certification) => {
    triggerSound('modal');
    setSelectedCert(cert);
  };

  return (
    <section id="certifications" className="py-10 lg:py-14 relative bg-zinc-50/70 dark:bg-[#0d0d11] border-t border-zinc-200/70 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-9">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-3">
            <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>INDUSTRY CERTIFICATIONS</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]">
            Verified Credentials &amp; <span className="gradient-text">Certifications</span>
          </CursorHeading>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Certified tracks and simulation achievements backed by verified certificates in the Google Drive credential vault.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={Math.min(idx * 0.04, 0.2)} className="flex">
              <button
                type="button"
                onClick={() => handleCertClick(cert)}
                className="w-full glass-card rounded-2xl p-6 border border-zinc-200 dark:border-white/[0.08] hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 cursor-pointer transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-indigo-500/20 dark:border-[#d1fe17]/20">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-white/[0.05] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08] font-semibold">
                      {cert.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-base text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#d1fe17] transition-colors">
                    {cert.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1.5">
                    <Building2 className="w-3 h-3 text-indigo-600 dark:text-[#d1fe17]" />
                    <span>{cert.issuer}</span>
                  </div>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed line-clamp-3">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-zinc-200 dark:border-white/[0.06] flex items-center justify-between text-xs w-full">
                  <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.issueDate}</span>
                  </span>

                  <span className="font-semibold text-indigo-600 dark:text-[#d1fe17] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-[11px]">
                    <span>Details</span>
                    <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Access Full Drive Vault Banner */}
        <div className="mt-8 text-center">
          <a
            href={PERSONAL_INFO.resumeDriveUrl || PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSound('success')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-xs sm:text-sm bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] border border-zinc-200 dark:border-white/10 text-zinc-900 dark:text-white transition-all transform hover:-translate-y-0.5"
          >
            <FolderOpen className="w-4 h-4 text-indigo-600 dark:text-[#d1fe17]" />
            <span>Open Complete Google Drive Certificate &amp; Resume Vault</span>
            <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>

      </div>

      {/* Certification Details Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
          onClick={() => {
            triggerSound('click');
            setSelectedCert(null);
          }}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative w-full max-w-lg glass-panel rounded-2xl p-6 sm:p-8 border border-slate-300/40 dark:border-white/10 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                triggerSound('click');
                setSelectedCert(null);
              }}
              aria-label="Close certification modal"
              className="absolute top-4 right-4 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg bg-slate-200/70 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 mb-4 pr-10">
              <div className="p-3 rounded-xl bg-brand-500/15 text-brand-400 border border-brand-500/30">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-brand-500 dark:text-brand-400">
                  {selectedCert.category}
                </span>
                <h3 className="text-xl font-heading font-bold text-slate-900 dark:text-white">
                  {selectedCert.title}
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 font-mono mb-4">
              Issuer: <strong className="text-slate-900 dark:text-white">{selectedCert.issuer}</strong> • Date: {selectedCert.issueDate}
            </p>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-5">
              {selectedCert.description}
            </p>

            <div className="mb-6">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-2">
                Demonstrated Competencies:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedCert.skills.map((s, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-brand-500/10 text-brand-700 dark:text-brand-300 border border-brand-500/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
              <button
                type="button"
                onClick={() => {
                  triggerSound('click');
                  setSelectedCert(null);
                }}
                className="min-h-[40px] px-4 py-2 rounded-xl text-xs font-semibold bg-slate-200 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-300 dark:hover:bg-white/20 transition-colors"
              >
                Close
              </button>
              <a
                href={selectedCert.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerSound('success')}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.28)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_20px_-6px_rgba(209,254,23,0.3)] transition-all"
              >
                <span>View Certificate PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
