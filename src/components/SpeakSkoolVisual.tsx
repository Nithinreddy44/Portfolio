import React from 'react';

interface SpeakSkoolVisualProps {
  onOpenDetails?: () => void;
  className?: string;
}

export const SpeakSkoolVisual: React.FC<SpeakSkoolVisualProps> = ({ onOpenDetails, className = '' }) => {
  return (
    <div 
      onClick={onOpenDetails}
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0a141d] via-[#0f172a] to-[#0d1f2d] border border-emerald-500/20 flex flex-col justify-between cursor-pointer group shadow-2xl transition-all duration-300 hover:border-emerald-400/60 hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] ${className}`}
      title="Click to view SpeakSkool case study & coaching curriculum"
    >
      {/* Background Neon Accent Laser Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <div className="absolute -top-10 -right-10 w-96 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent rotate-[-30deg] transform origin-right" />
        <div className="absolute -bottom-10 -left-10 w-96 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent rotate-[-30deg] transform origin-left" />
      </div>

      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/50 border-b border-white/10 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          <span className="text-[11px] font-mono text-emerald-300/80 ml-2 font-medium tracking-tight">
            speakskool.vercel.app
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
            <linearGradient id="skoolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="skoolScreen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#13232c" />
              <stop offset="100%" stopColor="#0c131a" />
            </linearGradient>
          </defs>

          {/* Diagnostic Assessment Radar & Workbook HUD (Right Side) */}
          <g transform="translate(130 18)">
            {/* Monitor Frame */}
            <rect x="0" y="0" width="176" height="116" rx="8" fill="url(#skoolScreen)" stroke="#10b981" strokeWidth="1.8" />
            
            {/* Monitor Stand */}
            <rect x="76" y="116" width="24" height="12" fill="#1e293b" />
            <rect x="58" y="128" width="60" height="5" rx="2" fill="#334155" />

            {/* Monitor Top Bar */}
            <rect x="0" y="0" width="176" height="18" rx="8" fill="#111f28" />
            <circle cx="10" cy="9" r="2.5" fill="#ef4444" />
            <circle cx="18" cy="9" r="2.5" fill="#f59e0b" />
            <circle cx="26" cy="9" r="2.5" fill="#10b981" />
            <text x="36" y="12" fontSize="6.5" fontWeight="700" fill="#a7f3d0" fontFamily="monospace">8-PARAMETER DIAGNOSTIC</text>
            
            {/* Session Indicator */}
            <rect x="124" y="4" width="46" height="10" rx="3" fill="#10b981" opacity="0.2" />
            <text x="147" y="11" textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#34d399" fontFamily="monospace">1-ON-1 LIVE</text>

            {/* Assessment Parameter Meters */}
            <g transform="translate(10 24)">
              {/* Parameter 1: Spoken Fluency */}
              <text x="0" y="8" fontSize="6" fontWeight="700" fill="#94a3b8" fontFamily="monospace">FLUENCY</text>
              <rect x="55" y="3" width="95" height="6" rx="2" fill="#1e293b" />
              <rect x="55" y="3" width="88" height="6" rx="2" fill="#10b981">
                <animate attributeName="width" values="60;88;60" dur="4s" repeatCount="indefinite" />
              </rect>
              <text x="154" y="8" fontSize="6" fontWeight="800" fill="#34d399" fontFamily="monospace">94%</text>

              {/* Parameter 2: Pronunciation */}
              <text x="0" y="20" fontSize="6" fontWeight="700" fill="#94a3b8" fontFamily="monospace">PRONUNCIATION</text>
              <rect x="55" y="15" width="95" height="6" rx="2" fill="#1e293b" />
              <rect x="55" y="15" width="84" height="6" rx="2" fill="#06b6d4">
                <animate attributeName="width" values="50;84;50" dur="3.5s" repeatCount="indefinite" />
              </rect>
              <text x="154" y="20" fontSize="6" fontWeight="800" fill="#38bdf8" fontFamily="monospace">90%</text>

              {/* Parameter 3: Vocabulary */}
              <text x="0" y="32" fontSize="6" fontWeight="700" fill="#94a3b8" fontFamily="monospace">VOCABULARY</text>
              <rect x="55" y="27" width="95" height="6" rx="2" fill="#1e293b" />
              <rect x="55" y="27" width="82" height="6" rx="2" fill="#3b82f6">
                <animate attributeName="width" values="55;82;55" dur="3.8s" repeatCount="indefinite" />
              </rect>
              <text x="154" y="32" fontSize="6" fontWeight="800" fill="#60a5fa" fontFamily="monospace">88%</text>

              {/* Parameter 4: Confidence */}
              <text x="0" y="44" fontSize="6" fontWeight="700" fill="#94a3b8" fontFamily="monospace">CONFIDENCE</text>
              <rect x="55" y="39" width="95" height="6" rx="2" fill="#1e293b" />
              <rect x="55" y="39" width="92" height="6" rx="2" fill="#a855f7">
                <animate attributeName="width" values="70;92;70" dur="4.2s" repeatCount="indefinite" />
              </rect>
              <text x="154" y="44" fontSize="6" fontWeight="800" fill="#c084fc" fontFamily="monospace">97%</text>
            </g>

            {/* Dynamic Weekly Workbook Card on screen */}
            <g transform="translate(8 76)">
              <rect x="0" y="0" width="160" height="32" rx="4" fill="#0c171f" stroke="#1e3a47" strokeWidth="0.8" />
              <text x="8" y="10" fontSize="6" fontWeight="700" fill="#34d399" fontFamily="sans-serif">WEEK 04 WORKBOOK // CORPORATE CASE DEFENSE</text>
              <text x="8" y="19" fontSize="6.5" fontWeight="600" fill="#f1f5f9" fontFamily="sans-serif">"Pitching a strategic migration to tech leadership"</text>
              
              {/* Progress Bar */}
              <rect x="8" y="23" width="144" height="4" rx="2" fill="#1e293b" />
              <rect x="8" y="23" width="115" height="4" rx="2" fill="url(#skoolGrad)" />
            </g>
          </g>

          {/* Animated 1-on-1 Coach & Student Avatars (Left Side) */}
          <g transform="translate(48 76)">
            {/* Animated Speech Bubble Above Coach */}
            <g transform="translate(-14 -48)">
              <rect x="-6" y="-12" width="76" height="18" rx="6" fill="#10b981">
                <animate attributeName="transform" type="translate" values="0 0; 0 -3; 0 0" dur="2.4s" repeatCount="indefinite" />
              </rect>
              <polygon points="12,6 20,6 16,11" fill="#10b981" />
              <text x="32" y="-1" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#06281e" fontFamily="sans-serif">
                "Great articulation! 🌟"
                <animate attributeName="opacity" values="0.9;1;0.9" dur="1.5s" repeatCount="indefinite" />
              </text>
            </g>

            {/* Coach Character Head */}
            <circle cx="10" cy="-20" r="12" fill="#0f172a" stroke="#10b981" strokeWidth="2.5" />
            
            {/* Coach Eyes and Smile */}
            <circle cx="6.5" cy="-22" r="1.3" fill="#10b981" />
            <circle cx="13.5" cy="-22" r="1.3" fill="#10b981" />
            <path d="M 6.5 -17 Q 10 -13 13.5 -17" stroke="#10b981" strokeWidth="1.6" fill="none" strokeLinecap="round" />

            {/* Coach Body */}
            <line x1="10" y1="-8" x2="10" y2="28" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />

            {/* Left Arm: Holding workbook clipboard */}
            <polyline points="10,-2 -2,8 -8,6" stroke="#10b981" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <rect x="-16" y="0" width="10" height="13" rx="1.5" fill="#1e293b" stroke="#34d399" strokeWidth="1" />
            <line x1="-14" y1="4" x2="-8" y2="4" stroke="#34d399" strokeWidth="0.8" />
            <line x1="-14" y1="7" x2="-8" y2="7" stroke="#34d399" strokeWidth="0.8" />

            {/* Right Arm: Pointing toward assessment HUD */}
            <polyline points="10,-2 26,4 42,-4" stroke="#10b981" strokeWidth="2.4" fill="none" strokeLinecap="round">
              <animate attributeName="points" values="10,-2 26,4 42,-4; 10,-2 28,1 44,-7; 10,-2 26,4 42,-4" dur="2s" repeatCount="indefinite" />
            </polyline>

            {/* Legs */}
            <line x1="10" y1="28" x2="-2" y2="58" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="10" y1="28" x2="22" y2="58" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Floating animated stickers & badges */}
          {/* Sticker 1: 🎙️ Mic Badge */}
          <g transform="translate(14 36)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#13232c" stroke="#10b981" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">🎙️</text>
            <animateTransform attributeName="transform" type="translate" values="14 36; 14 32; 14 36" dur="3s" repeatCount="indefinite" />
          </g>

          {/* Sticker 2: 📚 Workbook Badge */}
          <g transform="translate(18 120)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#13232c" stroke="#06b6d4" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">📚</text>
            <animateTransform attributeName="transform" type="translate" values="18 120; 18 124; 18 120" dur="2.8s" repeatCount="indefinite" />
          </g>

          {/* Sticker 3: 🏆 Goal Badge */}
          <g transform="translate(290 85)">
            <rect x="0" y="0" width="22" height="22" rx="6" fill="#13232c" stroke="#f59e0b" strokeWidth="1" />
            <text x="11" y="15" textAnchor="middle" fontSize="11">🏆</text>
            <animateTransform attributeName="transform" type="translate" values="290 85; 290 81; 290 85" dur="3.4s" repeatCount="indefinite" />
          </g>

          {/* Dynamic Bottom Status Pill inside visual */}
          <g transform="translate(160 162)">
            <text x="0" y="0" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#34d399" fontFamily="sans-serif" letterSpacing="0.8">
              8-PARAMETER DIAGNOSTIC · 2-MONTH 1-ON-1 PROGRAMME 🎯
            </text>
          </g>
        </svg>
      </div>

      {/* Card Footer with "View full details" */}
      <div className="flex items-center justify-center py-2.5 bg-black/40 border-t border-white/5 backdrop-blur-sm group-hover:bg-emerald-500/10 transition-colors">
        <span className="flex items-center gap-2 text-[11px] font-mono font-medium text-slate-300 group-hover:text-emerald-300 transition-colors">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 group-hover:animate-ping" />
          View full details &amp; architecture
        </span>
      </div>
    </div>
  );
};

