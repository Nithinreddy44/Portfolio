import React, { useState, useEffect } from 'react';

interface AutoHirUVisualProps {
  onOpenDetails?: () => void;
  className?: string;
}

const STATUS_STAGES = [
  { text: 'Hmm… 🤔', sub: 'Manual applying takes hours...', phase: 'manual', emoji: '⏱️' },
  { text: 'Oh! 💡', sub: 'AutoHirU can auto-fill this!', phase: 'detect', emoji: '⚡' },
  { text: 'Move aside! 🚀', sub: 'Auto-filling application fields...', phase: 'filling', emoji: '✨' },
  { text: 'APPLIED ✓ ⚡', sub: 'Application sent in 2.4s!', phase: 'applied', emoji: '🎉' }
];

export const AutoHirUVisual: React.FC<AutoHirUVisualProps> = ({ onOpenDetails, className = '' }) => {
  const [currentStageIdx, setCurrentStageIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStageIdx((prev) => (prev + 1) % STATUS_STAGES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const currentStage = STATUS_STAGES[currentStageIdx];
  const isApplied = currentStageIdx === 3;
  const isFilling = currentStageIdx >= 2;

  return (
    <div
      onClick={onOpenDetails}
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#090e1c] via-[#0d152a] to-[#070b14] border border-cyan-500/20 flex flex-col justify-between cursor-pointer group shadow-2xl transition-all duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(6,182,212,0.25)] ${className}`}
      title="Click to view AutoHirU platform architecture and case study"
    >
      {/* Background Neon Accent Laser Lines (matching user's reference screenshot) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-12 -left-12 w-[420px] h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rotate-[-15deg] transform origin-left" />
        <div className="absolute -bottom-12 -right-12 w-[420px] h-0.5 bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent rotate-[-15deg] transform origin-right" />
      </div>

      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/60 border-b border-white/10 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          <span className="text-[11px] font-mono text-cyan-300/90 ml-2 font-medium tracking-tight">
            app.autohiru.workers.dev
          </span>
        </div>

        {/* Live Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      {/* Main Animated SVG Visual */}
      <div className="relative p-3 sm:p-5 flex items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden">
        {/* Subtle background tech grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

        <svg viewBox="0 0 330 180" className="w-full max-w-[380px] h-auto drop-shadow-2xl" aria-hidden="true">
          <defs>
            <linearGradient id="neonCyan" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="neonGreen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="screenBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#13192f" />
              <stop offset="100%" stopColor="#0a0f1d" />
            </linearGradient>
            <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Computer / Application Form Monitor (Right Side) */}
          <g transform="translate(132 16)">
            {/* Monitor Outer Shell */}
            <rect
              x="0"
              y="0"
              width="186"
              height="124"
              rx="8"
              fill="url(#screenBg)"
              stroke={isApplied ? '#10b981' : '#38bdf8'}
              strokeWidth="1.6"
              className="transition-colors duration-500"
            />

            {/* Monitor Stand */}
            <rect x="80" y="124" width="26" height="10" fill="#1e293b" />
            <rect x="62" y="134" width="62" height="4" rx="2" fill="#334155" />

            {/* Monitor Top Title Bar */}
            <rect x="0" y="0" width="186" height="18" rx="8" fill="#16203a" />
            <circle cx="9" cy="9" r="2.2" fill="#ef4444" />
            <circle cx="16" cy="9" r="2.2" fill="#f59e0b" />
            <circle cx="23" cy="9" r="2.2" fill="#10b981" />
            <text x="32" y="12" fontSize="6" fontWeight="700" fill="#94a3b8" fontFamily="monospace">
              AUTOHIRU // JOB-APPLY ENGINE
            </text>

            {/* Extension Sync Badge */}
            <rect x="136" y="4" width="44" height="10" rx="3" fill="#0f172a" stroke="#06b6d4" strokeWidth="0.6" />
            <text x="140" y="11" fontSize="5" fontWeight="700" fill="#38bdf8" fontFamily="monospace">
              ⚡ EXTENSION
            </text>

            {/* Form Input 1: Candidate Name & Email */}
            <g transform="translate(10 26)">
              <text x="0" y="6" fontSize="5" fontWeight="600" fill="#64748b" fontFamily="sans-serif">CANDIDATE INFO</text>
              <rect
                x="0"
                y="8"
                width="166"
                height="15"
                rx="3.5"
                fill="#0f172a"
                stroke={isFilling ? '#10b981' : '#334155'}
                strokeWidth="0.8"
              />
              <text x="6" y="18.5" fontSize="5.8" fontWeight="600" fill={isFilling ? '#e2e8f0' : '#475569'} fontFamily="sans-serif">
                {isFilling ? 'Nithin Kumar • AI & Full-Stack Engineer' : 'Auto-detecting input fields...'}
              </text>
              {isFilling && (
                <text x="148" y="19" fontSize="6" fill="#10b981" fontWeight="bold">✓</text>
              )}
            </g>

            {/* Form Input 2: Tailored Resume & Skills */}
            <g transform="translate(10 52)">
              <text x="0" y="6" fontSize="5" fontWeight="600" fill="#64748b" fontFamily="sans-serif">TAILORED RESUME & SKILLS</text>
              <rect
                x="0"
                y="8"
                width="166"
                height="15"
                rx="3.5"
                fill="#0f172a"
                stroke={isFilling ? '#06b6d4' : '#334155'}
                strokeWidth="0.8"
              />
              <text x="6" y="18.5" fontSize="5.8" fontWeight="600" fill={isFilling ? '#38bdf8' : '#475569'} fontFamily="sans-serif">
                {isFilling ? 'Python • PyTorch • React • Next.js • SQL' : 'Tailoring resume to role requirements...'}
              </text>
              {isFilling && (
                <text x="148" y="19" fontSize="6" fill="#06b6d4" fontWeight="bold">✓</text>
              )}
            </g>

            {/* Form Input 3 / ATS Match & Submit Row */}
            <g transform="translate(10 78)">
              {/* ATS Match Meter */}
              <rect x="0" y="8" width="76" height="20" rx="4" fill="#0f172a" stroke="#8b5cf6" strokeWidth="0.8" />
              <text x="6" y="16" fontSize="5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">ATS MATCH</text>
              <text x="6" y="24" fontSize="7.5" fontWeight="800" fill="#a78bfa" fontFamily="monospace">
                {isFilling ? '99% MATCH 🎯' : 'SCANNING...'}
              </text>

              {/* Glowing SUBMIT / APPLIED Button */}
              <g transform="translate(86 8)">
                <rect
                  x="0"
                  y="0"
                  width="80"
                  height="20"
                  rx="4"
                  fill={isApplied ? '#10b981' : '#6366f1'}
                  className="transition-colors duration-300"
                >
                  {isApplied && (
                    <animate attributeName="opacity" values="0.9;1;0.9" dur="1s" repeatCount="indefinite" />
                  )}
                </rect>
                <text
                  x="40"
                  y="13"
                  textAnchor="middle"
                  fontSize="6.8"
                  fontWeight="800"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                  letterSpacing="0.5"
                >
                  {isApplied ? 'APPLIED ✓' : 'SUBMIT…'}
                </text>
              </g>
            </g>

            {/* Confetti / Particle bursts when Applied */}
            {isApplied && (
              <g>
                <circle cx="130" cy="90" r="1.5" fill="#38bdf8">
                  <animate attributeName="r" values="1;3;1" dur="1s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.2;1" dur="1s" repeatCount="indefinite" />
                </circle>
                <circle cx="170" cy="85" r="1.8" fill="#10b981">
                  <animate attributeName="r" values="1;3.5;1" dur="0.8s" repeatCount="indefinite" />
                </circle>
                <circle cx="150" cy="112" r="1.4" fill="#f59e0b">
                  <animate attributeName="r" values="1;2.8;1" dur="1.2s" repeatCount="indefinite" />
                </circle>
              </g>
            )}
          </g>

          {/* Animated Green Stickman Character (Left Side, directly matching reference screenshot) */}
          <g transform="translate(56 86)">
            {/* Dynamic Mood & Status Bubble Above Character */}
            <g transform="translate(-24 -58)">
              {/* Bubble body */}
              <rect
                x="0"
                y="0"
                width="84"
                height="22"
                rx="6"
                fill={isApplied ? '#10b981' : '#6366f1'}
                className="transition-colors duration-300"
              >
                <animate attributeName="transform" type="translate" values="0 0; 0 -2.5; 0 0" dur="2s" repeatCount="indefinite" />
              </rect>
              {/* Bubble pointer triangle */}
              <polygon points="26,22 34,22 30,27" fill={isApplied ? '#10b981' : '#6366f1'} />

              {/* Emoji & Text inside Bubble */}
              <text
                x="42"
                y="14"
                textAnchor="middle"
                fontSize="7.5"
                fontWeight="800"
                fill="#ffffff"
                fontFamily="sans-serif"
              >
                {currentStage.text}
              </text>
            </g>

            {/* Character Head */}
            <circle cx="10" cy="-22" r="12" fill="#0b1329" stroke="#10b981" strokeWidth="2.5" />

            {/* Happy Smiling Eyes and Mouth */}
            <circle cx="6.5" cy="-24" r="1.3" fill="#10b981" />
            <circle cx="13.5" cy="-24" r="1.3" fill="#10b981" />
            <path
              d="M 6.5 -19 Q 10 -14 13.5 -19"
              stroke="#10b981"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            >
              <animate
                attributeName="d"
                values="M 6.5 -19 Q 10 -14 13.5 -19; M 6.5 -19 Q 10 -11 13.5 -19; M 6.5 -19 Q 10 -14 13.5 -19"
                dur="1.2s"
                repeatCount="indefinite"
              />
            </path>

            {/* Body */}
            <line x1="10" y1="-10" x2="10" y2="28" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

            {/* Left Arm: Standing relaxed or on hip */}
            <polyline points="10,-2 0,10 2,24" stroke="#10b981" strokeWidth="2.4" fill="none" strokeLinecap="round" />

            {/* Right Arm: Pointing / Connecting directly to the Submit button on the screen */}
            <polyline
              points="10,-2 32,8 74,18"
              stroke="#10b981"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            >
              <animate
                attributeName="points"
                values="10,-2 32,8 74,18; 10,-2 34,6 76,16; 10,-2 32,8 74,18"
                dur="1.5s"
                repeatCount="indefinite"
              />
            </polyline>

            {/* Energy Particle from hand to monitor */}
            <circle cx="74" cy="18" r="2.5" fill="#38bdf8">
              <animate attributeName="opacity" values="0.3;1;0.3" dur="0.8s" repeatCount="indefinite" />
              <animate attributeName="r" values="2;4;2" dur="0.8s" repeatCount="indefinite" />
            </circle>

            {/* Legs */}
            <line x1="10" y1="28" x2="-2" y2="58" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="10" y1="28" x2="22" y2="58" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Speed Comparison Banner Across the Bottom */}
          <g transform="translate(18 152)">
            <rect x="0" y="0" width="294" height="20" rx="4" fill="#080d1a" stroke="#1e293b" strokeWidth="0.8" />
            
            {/* Manual Slow Pill */}
            <text x="12" y="13" fontSize="5.5" fontWeight="700" fill="#f87171" fontFamily="monospace">
              MANUAL · SLOW (15 Mins ⏱️)
            </text>

            {/* Arrow */}
            <text x="135" y="13" fontSize="6.5" fontWeight="800" fill="#94a3b8" fontFamily="monospace">
              ➔ 100x FASTER
            </text>

            {/* AutoHirU Seconds Pill */}
            <text x="195" y="13" fontSize="5.5" fontWeight="800" fill="#34d399" fontFamily="monospace">
              AUTOHIRU · SECONDS ⚡
            </text>
          </g>
        </svg>
      </div>

      {/* Card Bottom Bar */}
      <div className="px-4 py-2.5 bg-black/40 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <span>{currentStage.emoji}</span>
          <span className="font-semibold">{currentStage.sub}</span>
        </span>
        <span className="text-[10px] text-slate-500 group-hover:text-cyan-400 flex items-center gap-1 transition-colors">
          <span>🔍 View full details & architecture</span>
        </span>
      </div>
    </div>
  );
};
