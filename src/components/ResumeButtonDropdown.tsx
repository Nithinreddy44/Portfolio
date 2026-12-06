import React, { useState, useRef, useEffect } from 'react';
import { RESUME_PROFILES } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { 
  Download, 
  ChevronDown, 
  Bot, 
  Code2, 
  ExternalLink,
  Layers
} from 'lucide-react';

interface ResumeButtonDropdownProps {
  variant?: 'hero' | 'nav' | 'compact';
  onOpenModal?: () => void;
  className?: string;
}

export const ResumeButtonDropdown: React.FC<ResumeButtonDropdownProps> = ({
  variant = 'hero',
  onOpenModal,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { triggerSound } = useSound();

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  const toggleDropdown = () => {
    triggerSound('tab');
    setIsOpen((prev) => !prev);
  };

  const isNav = variant === 'nav';
  const isCompact = variant === 'compact';

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      {/* Trigger Button */}
      {isNav ? (
        <button
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-500 to-neural-600 hover:from-brand-400 hover:to-neural-500 text-white shadow-glow-cyan transition-all transform active:scale-95"
          title="Select Role Resume to Download"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Resume</span>
          <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      ) : isCompact ? (
        <button
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs bg-slate-200/70 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] border border-slate-300/60 dark:border-white/[0.1] text-slate-800 dark:text-white transition-all shadow-sm"
        >
          <Download className="w-3.5 h-3.5 text-brand-400" />
          <span>Download Resume</span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      ) : (
        <button
          type="button"
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl font-semibold text-sm bg-slate-200/70 dark:bg-white/[0.05] hover:bg-slate-300/80 dark:hover:bg-white/[0.1] border border-slate-300/60 dark:border-white/[0.1] text-slate-800 dark:text-white transition-all shadow-sm whitespace-nowrap"
        >
          <Download className="w-4 h-4 text-brand-400" />
          <span>Download Resume</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-brand-500/20 text-brand-400 border border-brand-500/30 hidden sm:inline">
            2 Roles
          </span>
          <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      )}

      {/* Floating Dropdown Menu */}
      {isOpen && (
        <div 
          className={`absolute z-50 mt-2 w-80 sm:w-96 rounded-2xl glass-panel bg-white/95 dark:bg-slate-900/95 border border-slate-300/60 dark:border-white/15 shadow-2xl p-3 animate-fadeIn max-h-[85vh] overflow-y-auto ${
            isNav ? 'right-0 top-full' : 'left-0 sm:left-0 top-full'
          }`}
        >
          {/* Header */}
          <div className="px-3 py-2 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
            <span className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Select Resume Role:
            </span>
            {onOpenModal && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenModal();
                }}
                className="text-[11px] text-brand-500 dark:text-brand-400 hover:underline flex items-center gap-1 font-medium"
              >
                <span>Compare</span>
                <Layers className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Role Cards List */}
          <div className="p-1 space-y-2 mt-1">
            {RESUME_PROFILES.map((profile) => {
              const isAi = profile.iconType === 'ai';
              return (
                <div
                  key={profile.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.07] border border-slate-200/70 dark:border-white/5 transition-all text-left group"
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-brand-500/10 text-brand-500 dark:text-brand-400 border border-brand-500/20">
                        {isAi ? <Bot className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                          {profile.title}
                        </div>
                        <div className="text-[11px] font-mono text-brand-600 dark:text-brand-400">
                          {profile.subtitle}
                        </div>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-mono border ${profile.badgeColor} shrink-0`}>
                      {profile.badge}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-600 dark:text-slate-400 line-clamp-2 my-2 leading-relaxed">
                    {profile.summary}
                  </p>

                  {/* Actions for this role */}
                  <div className="flex items-center gap-2 pt-1 border-t border-slate-200/50 dark:border-white/5">
                    <a
                      href={profile.url}
                      download={profile.filename}
                      onClick={() => {
                        triggerSound('success');
                        setIsOpen(false);
                      }}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold bg-gradient-to-r from-brand-500 to-neural-600 hover:from-brand-400 hover:to-neural-500 text-white shadow-sm text-center"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download PDF</span>
                    </a>

                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        triggerSound('click');
                        setIsOpen(false);
                      }}
                      className="inline-flex items-center justify-center gap-1 py-1.5 px-2.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-200/70 dark:bg-white/5 hover:bg-slate-300/80 dark:hover:bg-white/10 border border-slate-300/50 dark:border-white/10"
                      title="Open in new tab"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>View</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Drive Vault link */}
          <div className="pt-2 px-2 mt-1 border-t border-slate-200 dark:border-white/10 text-center">
            <a
              href="https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                triggerSound('click');
                setIsOpen(false);
              }}
              className="text-[11px] text-slate-500 dark:text-slate-400 hover:text-brand-400 inline-flex items-center gap-1 transition-colors"
            >
              <span>Need all certificates & docs? Open Drive Vault</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
