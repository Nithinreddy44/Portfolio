import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useSound } from '../context/SoundContext';
import { PERSONAL_INFO } from '../data/portfolioData';
import {
  Sun,
  Moon,
  Menu,
  X,
  Download,
  Code2,
  ExternalLink,
  Bot,
} from 'lucide-react';
import { ResumeButtonDropdown } from './ResumeButtonDropdown';
import { ResumeModal } from './ResumeModal';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { triggerSound } = useSound();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#playground', label: 'Lab' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const sections = [
        'hero',
        'about',
        'projects',
        'skills',
        'experience',
        'code-suite',
        'playground',
        'terminal',
        'certifications',
        'github',
        'contact',
      ];
      const scrollPos = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          const id = sections[i];
          if (id === 'code-suite' || id === 'terminal') setActiveSection('playground');
          else if (id === 'certifications' || id === 'github') setActiveSection('certifications');
          else setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (href: string) => {
    triggerSound('tab');
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-panel py-3 shadow-card-dark dark:shadow-black/50 border-b border-slate-200/40 dark:border-white/[0.06]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      {/* Skip to content link for keyboard navigation accessibility */}
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Nithin Kumar Reddy Portfolio Home"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-neural-600 flex items-center justify-center font-mono font-bold text-white shadow-glow-cyan text-sm tracking-wider transition-transform duration-300 group-hover:scale-105">
            NK
          </div>
          <div className="flex flex-col text-left">
            <span className="font-heading font-extrabold tracking-tight text-slate-900 dark:text-white text-sm sm:text-base flex items-center gap-1">
              <span>NITHIN</span>
              <span className="text-brand-400">KUMAR</span>
            </span>
            <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] hidden sm:inline">
              Software · AI
            </span>
          </div>
        </a>

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-slate-200/60 dark:bg-white/[0.03] border border-slate-300/50 dark:border-white/[0.08] backdrop-blur-xl"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-2.5 xl:px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 whitespace-nowrap ${
                  isActive
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.1] border border-slate-300/60 dark:border-white/[0.14] shadow-sm -z-10"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions (Theme, Resume, Mobile Toggle) */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Theme Switcher */}
          <button
            type="button"
            onClick={() => {
              triggerSound('click');
              toggleTheme();
            }}
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Download Resume Dropdown */}
          <ResumeButtonDropdown
            variant="nav"
            onOpenModal={() => setIsResumeModalOpen(true)}
          />

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => {
              triggerSound('click');
              setMobileMenuOpen((prev) => !prev);
            }}
            className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-slate-200/60 dark:bg-white/[0.05] border border-slate-300/40 dark:border-white/[0.08] text-slate-800 dark:text-slate-200"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-[68px] bg-black/60 backdrop-blur-sm z-30"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden relative z-40 glass-panel border-b border-slate-200/40 dark:border-white/10 mt-3 mx-3 rounded-2xl px-4 py-5 shadow-2xl max-h-[82dvh] overflow-y-auto"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  const isActive = activeSection === link.href.substring(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-brand-500/15 text-brand-500 dark:text-brand-300 font-semibold border border-brand-500/30'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />}
                    </a>
                  );
                })}

                <div className="pt-4 mt-2 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2.5">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 px-1 uppercase tracking-wider text-left">
                    Download Targeted Resume:
                  </div>

                  <a
                    href="/resume-ai-engineer.pdf"
                    download="Nithin_Kumar_AI_Engineer_Resume.pdf"
                    onClick={() => {
                      triggerSound('success');
                      setMobileMenuOpen(false);
                    }}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-left text-xs text-slate-800 dark:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-brand-500/10 text-brand-500 dark:text-brand-400">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold">AI Engineer Resume</div>
                        <div className="text-[10px] font-mono text-brand-500 dark:text-brand-400">
                          GenAI · RAG · Python
                        </div>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href="/resume-software-engineer.pdf"
                    download="Nithin_Kumar_Software_Engineer_Resume.pdf"
                    onClick={() => {
                      triggerSound('success');
                      setMobileMenuOpen(false);
                    }}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-left text-xs text-slate-800 dark:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-500 dark:text-violet-400">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold">Software Engineer Resume</div>
                        <div className="text-[10px] font-mono text-violet-500 dark:text-violet-400">
                          React · Next.js · Java · SQL
                        </div>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-slate-400" />
                  </a>

                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center justify-center gap-2 w-full py-2.5 mt-1 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-300 bg-slate-200/50 dark:bg-white/[0.04] border border-slate-300/40 dark:border-white/[0.08]"
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>GitHub Profile (@Nithinreddy44)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Role Comparison & Resume Download Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </header>
  );
};
