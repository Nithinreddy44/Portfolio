import React, { Suspense, lazy, useState, useEffect } from 'react';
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

const ResumeModal = lazy(() => import('./ResumeModal').then((m) => ({ default: m.ResumeModal })));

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
    { href: '#skills', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#certifications', label: 'Certifications' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const sections = [
        'hero',
        'about',
        'skills',
        'projects',
        'experience',
        'education',
        'certifications',
        'contact',
      ];
      const scrollPos = window.scrollY + 150;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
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
          ? 'glass-panel py-3 border-b border-zinc-200/40 dark:border-white/[0.07]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Higgsfield Brand Emblem */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Kamireddy Nithin Kumar Portfolio Home"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 dark:bg-none dark:bg-[#d1fe17]/15 dark:border dark:border-[#d1fe17]/45 text-white dark:text-[#d1fe17] flex items-center justify-center font-mono font-bold text-xs tracking-wider shadow-glow-indigo dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)] transition-transform duration-300 group-hover:scale-105">
            NK
          </div>
          <div className="flex flex-col text-left">
            <span className="font-heading font-bold tracking-tight text-zinc-950 dark:text-white text-sm sm:text-base flex items-center gap-1.5">
              <span>NITHIN REDDY</span>
            </span>
            <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-[0.2em] hidden sm:inline">
              SWE · Full-Stack · AI
            </span>
          </div>
        </a>

        {/* Desktop Monochrome Pill Bar */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-0.5 p-1 rounded-full bg-zinc-200/60 dark:bg-white/[0.03] border border-zinc-300/60 dark:border-white/[0.08] backdrop-blur-xl"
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
                    ? 'text-white dark:text-[#d1fe17] font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-indigo-600 dark:bg-[#d1fe17]/15 dark:border dark:border-[#d1fe17]/45 shadow-glow-indigo dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)] -z-10"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={() => {
              triggerSound('click');
              toggleTheme();
            }}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/60 dark:bg-white/[0.04] border border-zinc-300/60 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-[#d1fe17] transition-colors"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <ResumeButtonDropdown
            variant="nav"
            onOpenModal={() => setIsResumeModalOpen(true)}
          />

          <button
            type="button"
            onClick={() => {
              triggerSound('click');
              setMobileMenuOpen((prev) => !prev);
            }}
            className="lg:hidden min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl bg-zinc-200/60 dark:bg-white/[0.04] border border-zinc-300/60 dark:border-white/[0.08] text-zinc-800 dark:text-zinc-200"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden fixed inset-0 top-[68px] bg-black/70 backdrop-blur-sm z-30"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden relative z-40 glass-panel border-b border-zinc-200/40 dark:border-white/10 mt-3 mx-3 rounded-2xl px-4 py-5 shadow-2xl max-h-[82dvh] overflow-y-auto"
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
                          ? 'bg-indigo-600 text-white dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border dark:border-[#d1fe17]/40 font-semibold'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
                    </a>
                  );
                })}

                <div className="pt-4 mt-2 border-t border-zinc-200 dark:border-white/10 flex flex-col gap-2.5">
                  <div className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 px-1 uppercase tracking-wider text-left">
                    Download Targeted Resume:
                  </div>

                  <a
                    href="/resume-ai-engineer.pdf"
                    download="Nithin_Kumar_AI_Engineer_Resume.pdf"
                    onClick={() => {
                      triggerSound('success');
                      setMobileMenuOpen(false);
                    }}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-left text-xs text-zinc-800 dark:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-indigo-500/15 text-indigo-600 dark:bg-[#d1fe17]/15 dark:text-[#d1fe17]">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold">AI Engineer Resume</div>
                        <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                          GenAI · RAG · Python
                        </div>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-zinc-400" />
                  </a>

                  <a
                    href="/resume-software-engineer.pdf"
                    download="Nithin_Kumar_Software_Engineer_Resume.pdf"
                    onClick={() => {
                      triggerSound('success');
                      setMobileMenuOpen(false);
                    }}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-left text-xs text-zinc-800 dark:text-white"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-zinc-200 dark:bg-white/10 text-zinc-800 dark:text-white">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold">Software Engineer Resume</div>
                        <div className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400">
                          React · Next.js · Java · SQL
                        </div>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-zinc-400" />
                  </a>

                  <a
                    href={PERSONAL_INFO.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] flex items-center justify-center gap-2 w-full py-2.5 mt-1 rounded-xl text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-zinc-200/50 dark:bg-white/[0.04] border border-zinc-300/40 dark:border-white/[0.08]"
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

      {isResumeModalOpen && (
        <Suspense fallback={null}>
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </Suspense>
      )}
    </header>
  );
};
