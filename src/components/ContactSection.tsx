import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useSound } from '../context/SoundContext';
import { LinkedinIcon, GithubIcon } from './Icons';
import { MagneticWrapper, Reveal, CursorHeading } from './MotionPrimitives';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ExternalLink,
  Bot,
  Code2,
  Sparkles,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {
    name: touched.name && !formData.name.trim() ? 'Please enter your name or company.' : '',
    email: touched.email && !emailRegex.test(formData.email.trim()) ? 'Please enter a valid email address.' : '',
    message: touched.message && formData.message.trim().length < 5 ? 'Please include a short message (at least 5 characters).' : '',
  };

  const handleCopyEmail = async () => {
    triggerSound('success');
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });

    if (!formData.name.trim() || !emailRegex.test(formData.email.trim()) || formData.message.trim().length < 5) {
      return;
    }

    triggerSound('click');
    setStatus('sending');

    setTimeout(() => {
      setStatus('success');
      triggerSound('success');

      try {
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          confetti({
            particleCount: 65,
            spread: 58,
            origin: { y: 0.72 },
          });
        }
      } catch {
        // Ignore confetti failures
      }

      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=Opportunity Inquiry from ${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
      window.location.href = mailtoUrl;

      setFormData({ name: '', email: '', message: '' });
      setTouched({});
      setTimeout(() => setStatus('idle'), 4500);
    }, 550);
  };

  return (
    <section id="contact" className="py-10 lg:py-14 relative bg-zinc-50/70 dark:bg-[#0d0d11] overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Header */}
        <Reveal className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>GET IN TOUCH</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em] max-w-3xl leading-[1.08]">
            Have an idea? <span className="gradient-text">Let's build something great.</span>
          </CursorHeading>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Open to Software Engineering, AI Engineering, and Full-Stack roles—or collaborating on high-impact digital products.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">

          {/* LEFT: Contact Channels, Resumes & Socials */}
          <Reveal delay={0.08} className="lg:col-span-5 flex flex-col gap-6 text-left">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-zinc-200 dark:border-white/[0.08] space-y-6">
              <h3 className="font-heading font-bold text-xl text-zinc-950 dark:text-white">
                Direct Channels
              </h3>

              {/* Email Item with Accessible Quick Copy */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-600 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-indigo-500/20 dark:border-[#d1fe17]/20 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Email</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-sm font-semibold text-zinc-950 dark:text-white hover:text-zinc-700 dark:hover:text-[#d1fe17] truncate block mt-0.5 animated-underline w-fit max-w-full"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-2 min-h-[32px] inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-[#d1fe17] hover:underline"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                        <span className="text-emerald-600 dark:text-emerald-400">Copied to clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-zinc-100 dark:bg-white/[0.05] text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.08] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Phone / WhatsApp</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/[^0-9+]/g, '')}`}
                    className="font-mono text-sm font-semibold text-zinc-950 dark:text-white hover:text-zinc-700 dark:hover:text-[#d1fe17] block mt-0.5"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-zinc-100 dark:bg-white/[0.05] text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.08] flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Location</div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                    {PERSONAL_INFO.location}
                  </p>
                </div>
              </div>

              {/* Targeted Resume Downloads */}
              <div className="pt-5 border-t border-slate-200 dark:border-white/[0.08] space-y-3">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Download Resume:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="/resume-ai-engineer.pdf"
                    download="Nithin_Kumar_AI_Engineer_Resume.pdf"
                    onClick={() => triggerSound('success')}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.09] border border-slate-200 dark:border-white/[0.08] text-left transition-all hover:border-brand-500/40 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-brand-500/10 text-brand-500 dark:text-brand-400">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">AI Engineer</div>
                        <div className="text-[10px] font-mono text-brand-600 dark:text-brand-400">GenAI · RAG · Python</div>
                      </div>
                    </div>
                    <Download className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-400 transition-colors" />
                  </a>

                  <a
                    href="/resume-software-engineer.pdf"
                    download="Nithin_Kumar_Software_Engineer_Resume.pdf"
                    onClick={() => triggerSound('success')}
                    className="min-h-[48px] flex items-center justify-between p-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.09] border border-slate-200 dark:border-white/[0.08] text-left transition-all hover:border-violet-500/40 group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-violet-500/10 text-violet-500 dark:text-violet-400">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900 dark:text-white leading-tight">Software Eng.</div>
                        <div className="text-[10px] font-mono text-violet-600 dark:text-violet-400">Full Stack · Java</div>
                      </div>
                    </div>
                    <Download className="w-3.5 h-3.5 text-slate-400 group-hover:text-violet-400 transition-colors" />
                  </a>
                </div>
              </div>
            </div>

            {/* Magnetic Social Cards */}
            <div className="grid grid-cols-2 gap-3">
              <MagneticWrapper strength={0.18} className="w-full">
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-h-[48px] flex items-center justify-center gap-2 p-3.5 rounded-2xl glass-card text-xs font-semibold text-slate-800 dark:text-white hover:border-brand-400/50 transition-all w-full"
                >
                  <LinkedinIcon className="w-4 h-4 text-brand-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper strength={0.18} className="w-full">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => triggerSound('click')}
                  className="min-h-[48px] flex items-center justify-center gap-2 p-3.5 rounded-2xl glass-card text-xs font-semibold text-slate-800 dark:text-white hover:border-brand-400/50 transition-all w-full"
                >
                  <GithubIcon className="w-4 h-4 text-slate-400" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </MagneticWrapper>
            </div>
          </Reveal>

          {/* RIGHT: Accessible Contact Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-white/[0.08] text-left">
              <h3 id="contact-form-title" className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
                Fill out the form below to discuss a role, freelance build, or engineering collaboration.
              </p>

              <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title" className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                    Your Name / Company <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={formData.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Technical Recruiter @ Company"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/[0.1] text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-400 transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-rose-400 mt-1.5 font-mono" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                    Your Email <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={formData.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/[0.1] text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-400 transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs text-rose-400 mt-1.5 font-mono" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300 block mb-2">
                    Project / Role Details <span className="text-rose-400" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={4}
                    enterKeyHint="done"
                    value={formData.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your team, role, or project..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] border border-slate-300 dark:border-white/[0.1] text-base sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-brand-400 transition-colors"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-rose-400 mt-1.5 font-mono" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <MagneticWrapper strength={0.12} className="w-full">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full min-h-[48px] py-3.5 px-6 rounded-full text-sm font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-glow-indigo dark:shadow-[inset_0_1px_0_#ffffff,0_10px_26px_-6px_rgba(209,254,23,0.35)] transition-all flex items-center justify-center gap-2 disabled:opacity-60 active:scale-[0.99]"
                  >
                    {status === 'sending' ? (
                      <span>Preparing Message...</span>
                    ) : status === 'success' ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Opening Email Client...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </MagneticWrapper>

                <div role="status" aria-live="polite" className="text-xs font-mono text-emerald-500 dark:text-emerald-400 min-h-[18px]">
                  {status === 'success' ? 'Your inquiry is ready in your email client.' : ''}
                </div>
              </form>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};
