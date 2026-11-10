import React from 'react';

interface SpeakingGymVisualProps {
  onOpenDetails?: () => void;
  className?: string;
}

export const SpeakingGymVisual: React.FC<SpeakingGymVisualProps> = ({ onOpenDetails, className = '' }) => {
  return (
    <div 
      onClick={onOpenDetails}
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0c1024] via-[#0f172a] to-[#070b14] border border-cyan-500/20 flex flex-col justify-between cursor-pointer group shadow-2xl transition-all duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] ${className}`}
      title="Click to view Speaking Gym case study & speech telemetry"
    >
      {/* Background Neon Accent Laser Lines (matching modern portfolio aesthetic) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-10 -left-10 w-96 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent rotate-[30deg] transform origin-left" />
        <div className="absolute -bottom-10 -right-10 w-96 h-0.5 bg-gradient-to-r from-transparent via-pink-500 to-transparent rotate-[30deg] transform origin-right" />
      </div>

      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/50 border-b border-white/10 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          <span className="text-[11px] font-mono text-cyan-300/80 ml-2 font-medium tracking-tight">
            speaking-gym-eta.vercel.app
          </span>
        </div>

        {/* Live Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      {/* Main Animated SVG Illustration Frame */}
      <div className="relative p-3 sm:p-5 flex items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

        <svg viewBox="0 0 320 170" className="w-full max-w-[360px] h-auto drop-shadow-2xl" aria-hidden="true">
          <defs>
            <linearGradient id="sgGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
            <linearGradient id="screenGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1e1e38" />
              <stop offset="100%" stopColor="#0d111e" />
            </linearGradient>
            <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Practice Station Desk/Monitor (Right Side) */}
          <g transform="translate(130 18)">
            {/* Monitor Frame */}
            <rect x="0" y="0" width="176" height="116" rx="8" fill="url(#screenGrad)" stroke="#06b6d4" strokeWidth="1.8" />
            
            {/* Monitor Stand */}
            <rect x="76" y="116" width="24" height="12" fill="#1e293b" />
            <rect x="58" y="128" width="60" height="5" rx="2" fill="#334155" />

            {/* Monitor Top Bar */}
            <rect x="0" y="0" width="176" height="18" rx="8" fill="#151a30" />
            <circle cx="10" cy="9" r="2.5" fill="#ef4444" />
            <circle cx="18" cy="9" r="2.5" fill="#f59e0b" />
            <circle cx="26" cy="9" r="2.5" fill="#10b981" />
            <text x="36" y="12" fontSize="6.5" fontWeight="700" fill="#94a3b8" fontFamily="monospace">INTERVIEW SIMULATION</text>
            
            {/* Live Recording Badge on screen */}
            <circle cx="148" cy="9" r="3" fill="#ef4444">
              <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
            </circle>
            <text x="154" y="11.5" fontSize="6" fontWeight="700" fill="#ef4444" fontFamily="monospace">REC</text>

            {/* Prompt Question Box */}
            <rect x="8" y="24" width="160" height="24" rx="5" fill="#0f172a" stroke="#334155" strokeWidth="0.8" />
            <text x="14" y="34" fontSize="6.5" fontWeight="600" fill="#94a3b8" fontFamily="sans-serif">PROMPT 01 // INTRODUCE YOURSELF</text>
            <text x="14" y="43" fontSize="7" fontWeight="700" fill="#38bdf8" fontFamily="sans-serif">"Tell me about your technical journey..."</text>

            {/* Animated Equalizer Sound Wave */}
            <g transform="translate(10 56)">
              <rect x="0" y="0" width="156" height="24" rx="4" fill="#0b0f19" stroke="#1e293b" strokeWidth="0.8" />
              
              {/* Waveform Bars */}
              {[
                { x: 8, h1: 6, h2: 18, d: '0.8s' },
                { x: 18, h1: 12, h2: 20, d: '0.6s' },
                { x: 28, h1: 8, h2: 16, d: '0.9s' },
                { x: 38, h1: 16, h2: 22, d: '0.7s' },
                { x: 48, h1: 10, h2: 19, d: '0.5s' },
                { x: 58, h1: 14, h2: 21, d: '0.8s' },
                { x: 68, h1: 7, h2: 17, d: '0.6s' },
                { x: 78, h1: 15, h2: 22, d: '0.7s' },
                { x: 88, h1: 11, h2: 18, d: '0.5s' },
                { x: 98, h1: 16, h2: 20, d: '0.9s' },
                { x: 108, h1: 9, h2: 17, d: '0.7s' },
                { x: 118, h1: 13, h2: 21, d: '0.6s' },
                { x: 128, h1: 8, h2: 15, d: '0.8s' },
                { x: 138, h1: 14, h2: 20, d: '0.5s' },
              ].map((bar, i) => (
                <rect key={i} x={bar.x} y={12 - bar.h1 / 2} width="4" height={bar.h1} rx="2" fill="url(#sgGradient)">
                  <animate 
                    attributeName="height" 
                    values={`${bar.h1};${bar.h2};${bar.h1}`} 
                    dur={bar.d} 
                    repeatCount="indefinite" 
                  />
                  <animate 
                    attributeName="y" 
                    values={`${12 - bar.h1 / 2};${12 - bar.h2 / 2};${12 - bar.h1 / 2}`} 
                    dur={bar.d} 
                    repeatCount="indefinite" 
                  />
                </rect>
              ))}
            </g>

            {/* Live Metrics Row */}
            <g transform="translate(8 86)">
              {/* Metric 1: WPM */}
              <rect x="0" y="0" width="50" height="22" rx="4" fill="#0f172a" stroke="#06b6d4" strokeWidth="0.8" />
              <text x="6" y="8" fontSize="5.5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">PACING</text>
              <text x="6" y="18" fontSize="8" fontWeight="800" fill="#06b6d4" fontFamily="monospace">138 WPM</text>

              {/* Metric 2: Fluency */}
              <rect x="55" y="0" width="50" height="22" rx="4" fill="#0f172a" stroke="#10b981" strokeWidth="0.8" />
              <text x="61" y="8" fontSize="5.5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">FLUENCY</text>
              <text x="61" y="18" fontSize="8" fontWeight="800" fill="#10b981" fontFamily="monospace">98% OPT</text>

              {/* Metric 3: Fillers */}
              <rect x="110" y="0" width="50" height="22" rx="4" fill="#0f172a" stroke="#a855f7" strokeWidth="0.8" />
              <text x="116" y="8" fontSize="5.5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">FILLERS</text>
              <text x="116" y="18" fontSize="8" fontWeight="800" fill="#c084fc" fontFamily="monospace">0 DETECT</text>
            </g>
          </g>

          {/* Animated Stickman Character & Microphone (Left Side) */}
          <g transform="translate(50 78)">
            {/* Animated Floating Speech Bubble Above Character */}
            <g transform="translate(-16 -50)">
              <rect x="-6" y="-12" width="68" height="18" rx="6" fill="#06b6d4">
                <animate attributeName="transform" type="translate" values="0 0; 0 -3; 0 0" dur="2.5s" repeatCount="indefinite" />
              </rect>
              {/* Bubble pointer triangle */}
              <polygon points="12,6 20,6 16,11" fill="#06b6d4" />
              <text x="28" y="-1" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#090d16" fontFamily="sans-serif">
                "Ready to interview! 🚀"
                <animate attributeName="opacity" values="0.9;1;0.9" dur="1.5s" repeatCount="indefinite" />
              </text>
            </g>

            {/* Character Head */}
            <circle cx="10" cy="-22" r="12" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
            
            {/* Smiling Eyes and Mouth */}
            <circle cx="6.5" cy="-24" r="1.3" fill="#22d3ee" />
            <circle cx="13.5" cy="-24" r="1.3" fill="#22d3ee" />
            <path d="M 6.5 -19 Q 10 -15 13.5 -19" stroke="#22d3ee" strokeWidth="1.6" fill="none" strokeLinecap="round">
              <animate attributeName="d" values="M 6.5 -19 Q 10 -15 13.5 -19; M 6.5 -19 Q 10 -12 13.5 -19; M 6.5 -19 Q 10 -15 13.5 -19" dur="1.2s" repeatCount="indefinite" />
            </path>

            {/* Headphone Band & Ear Cups */}
            <path d="M -2 -22 A 12 12 0 0 1 22 -22" stroke="#a855f7" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <rect x="-4" y="-25" width="4" height="8" rx="2" fill="#c084fc" />
            <rect x="20" y="-25" width="4" height="8" rx="2" fill="#c084fc" />

            {/* Body */}
            <line x1="10" y1="-10" x2="10" y2="28" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />

            {/* Left Arm: Relaxed at side */}
            <polyline points="10,-2 0,10 -2,22" stroke="#22d3ee" strokeWidth="2.4" fill="none" strokeLinecap="round" />

            {/* Right Arm: Pointing excitedly toward monitor / mic */}
            <polyline points="10,-2 26,4 42,-4" stroke="#22d3ee" strokeWidth="2.4" fill="none" strokeLinecap="round">
              <animate attributeName="points" values="10,-2 26,4 42,-4; 10,-2 28,2 44,-8; 10,-2 26,4 42,-4" dur="1.8s" repeatCount="indefinite" />
            </polyline>

            {/* Legs */}
            <line x1="10" y1="28" x2="-2" y2="58" stroke="#22d3ee" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="10" y1="28" x2="22" y2="58" stroke="#22d3ee" strokeWidth="2.8" strokeLinecap="round" />

            {/* Studio Condenser Mic on Boom Arm */}
            <g transform="translate(56 -12)">
              {/* Mic Stand */}
              <line x1="0" y1="4" x2="0" y2="40" stroke="#64748b" strokeWidth="2" />
              <rect x="-8" y="40" width="16" height="3" rx="1.5" fill="#475569" />
              {/* Mic Capsule */}
              <rect x="-5" y="-8" width="10" height="15" rx="5" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
              <line x1="-3" y1="-2" x2="3" y2="-2" stroke="#38bdf8" strokeWidth="1" />
              <line x1="-3" y1="1" x2="3" y2="1" stroke="#38bdf8" strokeWidth="1" />
              
              {/* Sound waves emitted from mic */}
              <path d="M 8 -8 A 8 8 0 0 1 8 6" stroke="#22d3ee" strokeWidth="1.5" fill="none" opacity="0.8">
                <animate attributeName="opacity" values="0.2;1;0.2" dur="1s" repeatCount="indefinite" />
              </path>
              <path d="M 12 -12 A 14 14 0 0 1 12 10" stroke="#06b6d4" strokeWidth="1.2" fill="none" opacity="0.6">
                <animate attributeName="opacity" values="0.1;0.8;0.1" dur="1s" begin="0.3s" repeatCount="indefinite" />
              </path>
            </g>
          </g>

          {/* Floating animated stickers & badges */}
          {/* Sticker 1: 🎙️ Mic Badge */}
          <g transform="translate(16 34)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#1e1e38" stroke="#06b6d4" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">🎙️</text>
            <animateTransform attributeName="transform" type="translate" values="16 34; 16 30; 16 34" dur="3s" repeatCount="indefinite" />
          </g>

          {/* Sticker 2: ⚡ Speed Badge */}
          <g transform="translate(18 120)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#1e1e38" stroke="#f59e0b" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">⚡</text>
            <animateTransform attributeName="transform" type="translate" values="18 120; 18 124; 18 120" dur="2.6s" repeatCount="indefinite" />
          </g>

          {/* Sticker 3: 🎯 Target Interview Ready */}
          <g transform="translate(290 85)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#1e1e38" stroke="#10b981" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">🎯</text>
            <animateTransform attributeName="transform" type="translate" values="290 85; 290 81; 290 85" dur="3.2s" repeatCount="indefinite" />
          </g>

          {/* Dynamic Bottom Status Pill inside visual */}
          <g transform="translate(160 162)">
            <text x="0" y="0" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#38bdf8" fontFamily="sans-serif" letterSpacing="0.8">
              PRACTICE DAILY · CRACK TECHNICAL & HR INTERVIEWS 🚀
            </text>
          </g>
        </svg>
      </div>

      {/* Card Footer with "View full details" */}
      <div className="flex items-center justify-center py-2.5 bg-black/40 border-t border-white/5 backdrop-blur-sm group-hover:bg-cyan-500/10 transition-colors">
        <span className="flex items-center gap-2 text-[11px] font-mono font-medium text-slate-300 group-hover:text-cyan-300 transition-colors">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 group-hover:animate-ping" />
          View full details &amp; architecture
        </span>
      </div>
    </div>
  );
};

