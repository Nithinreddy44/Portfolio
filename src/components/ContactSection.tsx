import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LinkedinIcon, GithubIcon } from './Icons';
import { Reveal } from './MotionPrimitives';
import { Mail, Copy, Check, Send, CheckCircle2, ExternalLink } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean; message?: boolean }>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {
    name: touched.name && !formData.name.trim() ? 'Please enter your name or company.' : '',
    email: touched.email && !emailRegex.test(formData.email.trim()) ? 'Please enter a valid email address.' : '',
    message: touched.message && formData.message.trim().length < 5 ? 'Please include a short message (at least 5 characters).' : '',
  };

  const handleCopyEmail = async () => {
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

    setStatus('sending');
    setTimeout(() => {
      setStatus('success');
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=Role / Project Inquiry from ${encodeURIComponent(
        formData.name
      )}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
      window.location.href = mailtoUrl;

      setFormData({ name: '', email: '', message: '' });
      setTouched({});
      setTimeout(() => setStatus('idle'), 4000);
    }, 300);
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-16 relative overflow-x-clip border-t border-zinc-200/70 dark:border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-8 text-left">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
            Connect
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
            Contact
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Direct Links */}
          <Reveal delay={0.04} className="lg:col-span-5 flex flex-col gap-4 text-left">
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Email</div>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-mono text-sm font-semibold text-zinc-950 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 break-all block mt-0.5"
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="mt-2 min-h-[32px] inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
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

              <div className="pt-4 border-t border-zinc-200 dark:border-white/[0.08] grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.08] transition-colors"
                >
                  <GithubIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.08] transition-colors"
                >
                  <LinkedinIcon className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Accessible Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 text-left">
              <h3 id="contact-form-title" className="font-heading font-bold text-lg text-zinc-950 dark:text-white mb-4">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} noValidate aria-labelledby="contact-form-title" className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 block mb-1.5">
                    Name / Company <span className="text-indigo-600 dark:text-indigo-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name or organization"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/[0.1] text-sm text-zinc-950 dark:text-white placeholder-zinc-400 focus:border-indigo-500 transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="text-xs text-rose-500 mt-1 font-mono" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 block mb-1.5">
                    Email <span className="text-indigo-600 dark:text-indigo-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/[0.1] text-sm text-zinc-950 dark:text-white placeholder-zinc-400 focus:border-indigo-500 transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="text-xs text-rose-500 mt-1 font-mono" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 block mb-1.5">
                    Message <span className="text-indigo-600 dark:text-indigo-400" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={3}
                    value={formData.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share details about the role or opportunity..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-300 dark:border-white/[0.1] text-sm text-zinc-950 dark:text-white placeholder-zinc-400 focus:border-indigo-500 transition-colors"
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="text-xs text-rose-500 mt-1 font-mono" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full min-h-[44px] py-2.5 px-5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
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
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
