import React, { useEffect } from 'react';
import { RESUME_PROFILES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { 
  X, 
  Download, 
  ExternalLink, 
  Bot, 
  Code2, 
  FolderOpen, 
  FileText,
  CheckCircle2
} from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultRole?: 'ai-engineer' | 'software-engineer';
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const { triggerSound } = useSound();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        triggerSound('click');
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, triggerSound]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={() => {
        triggerSound('click');
        onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div 
        className="relative w-full max-w-3xl glass-card rounded-2xl sm:rounded-3xl border border-slate-300/40 dark:border-white/15 bg-white/95 dark:bg-slate-900/95 shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            triggerSound('click');
            onClose();
          }}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-left mb-6 sm:mb-8 pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-600 dark:text-brand-400 text-xs font-mono font-medium mb-3">
            <FileText className="w-3.5 h-3.5" />
            <span>ROLE-TARGETED RESUMES</span>
          </div>
          <h2 id="resume-modal-title" className="text-2xl sm:text-3xl font-bold font-heading text-slate-900 dark:text-white">
            Select Role to <span className="gradient-text">Download Resume</span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Tailored resumes customized for specific engineering domains. Choose the profile that matches your open role.
          </p>
        </div>

        {/* Resume Profile Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 text-left">
          {RESUME_PROFILES.map((profile) => {
            const isAi = profile.iconType === 'ai';
            return (
              <div 
                key={profile.id}
                className="flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-white/10 hover:border-brand-500/40 dark:hover:border-brand-400/40 transition-all shadow-sm hover:shadow-glow-cyan"
              >
                <div>
                  {/* Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-500 dark:text-brand-400 border border-brand-500/20">
                      {isAi ? <Bot className="w-5 h-5" /> : <Code2 className="w-5 h-5" />}
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold border ${profile.badgeColor}`}>
                      {profile.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {profile.title}
                  </h3>
                  <p className="text-xs font-mono text-brand-600 dark:text-brand-400 mb-3">
                    {profile.subtitle}
                  </p>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
                    {profile.summary}
                  </p>

                  {/* Key Skills Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {profile.skills.slice(0, 6).map((skill) => (
                      <span 
                        key={skill}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-200/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-300/40 dark:border-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={profile.url}
                    download={profile.filename}
                    onClick={() => triggerSound('success')}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.5)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] transition-all transform active:scale-95 text-center"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </a>
                  
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => triggerSound('click')}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-200/60 dark:bg-white/5 hover:bg-slate-300/70 dark:hover:bg-white/10 border border-slate-300/50 dark:border-white/10 transition-colors"
                    title="Open PDF in new tab"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Updated with latest 2026 internships, research papers &amp; projects</span>
          </div>

          <a
            href="https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => triggerSound('tab')}
            className="inline-flex items-center gap-1.5 text-brand-600 dark:text-brand-400 hover:underline font-medium"
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>Open Google Drive Vault</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
