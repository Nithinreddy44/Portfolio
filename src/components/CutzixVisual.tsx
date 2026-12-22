import React from 'react';

interface CutzixVisualProps {
  onOpenDetails?: () => void;
  className?: string;
}

export const CutzixVisual: React.FC<CutzixVisualProps> = ({ onOpenDetails, className = '' }) => {
  return (
    <div 
      onClick={onOpenDetails}
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1528] via-[#0f172a] to-[#0a0f1d] border border-white/10 flex flex-col justify-between cursor-pointer group shadow-2xl transition-all duration-300 hover:border-amber-400/50 hover:shadow-glow-cyan ${className}`}
      title="Click to view Cutzix case study & live telemetry"
    >
      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/40 border-b border-white/10 backdrop-blur-sm z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="text-[11px] font-mono text-slate-400 ml-2 hidden sm:inline">
            black-box-peach.vercel.app
          </span>
        </div>

        {/* Live Badge */}
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      {/* Main Animated SVG Illustration Frame */}
      <div className="relative p-4 sm:p-6 flex items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

        <svg viewBox="0 0 300 160" className="w-full max-w-[340px] h-auto drop-shadow-xl" aria-hidden="true">
          {/* Barber Shop Storefront Terminal */}
          <rect x="110" y="14" width="180" height="122" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="2"/>
          <line x1="110" y1="32" x2="290" y2="32" stroke="#f59e0b" strokeWidth="1" opacity="0.4"/>
          
          {/* Salon Chair 1 Status Card */}
          <rect x="120" y="42" width="72" height="42" rx="6" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.2"/>
          <text x="126" y="54" fontSize="7.5" fontWeight="700" fill="#38bdf8" fontFamily="monospace">CHAIR 01</text>
          <text x="126" y="66" fontSize="8" fontWeight="700" fill="#ec4899" fontFamily="sans-serif">Fade & Sculpt</text>
          
          {/* Dynamic Status Indicator */}
          <rect x="126" y="71" width="60" height="9" rx="3" fill="#ef4444" opacity="0.3">
            <animate attributeName="fill" values="#ef4444;#10b981;#10b981;#ef4444" keyTimes="0;0.5;0.8;1" dur="8s" repeatCount="indefinite" />
          </rect>
          <text x="156" y="78" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#ef4444" fontFamily="monospace">
            BUSY 12m
            <animate attributeName="fill" values="#ef4444;#10b981;#10b981;#ef4444" keyTimes="0;0.5;0.8;1" dur="8s" repeatCount="indefinite" />
          </text>

          {/* Salon Chair 2 Status Card */}
          <rect x="200" y="42" width="80" height="42" rx="6" fill="#1e293b" stroke="#10b981" strokeWidth="1.2"/>
          <text x="206" y="54" fontSize="7.5" fontWeight="700" fill="#10b981" fontFamily="monospace">CHAIR 02</text>
          <text x="206" y="66" fontSize="8" fontWeight="700" fill="#f8fafc" fontFamily="sans-serif">Hot Towel Shave</text>
          
          <rect x="206" y="71" width="68" height="9" rx="3" fill="#10b981" opacity="0.3"/>
          <text x="240" y="78" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#10b981" fontFamily="monospace">
            READY · BOOK NOW
          </text>

          {/* Instant Reserve CTA button */}
          <rect x="135" y="94" width="130" height="24" rx="7" fill="#f59e0b">
            <animate attributeName="opacity" values="0.85;1;0.85" dur="2s" repeatCount="indefinite" />
          </rect>
          <text x="200" y="109" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#0f172a" fontFamily="sans-serif">
            ⚡ LOCK CHAIR APPOINTMENT
          </text>

          {/* Barber Pole (Rotating animation on left) */}
          <g transform="translate(48 80)">
            {/* Pole mount */}
            <rect x="-14" y="-55" width="28" height="6" rx="2" fill="#94a3b8"/>
            <rect x="-14" y="50" width="28" height="6" rx="2" fill="#94a3b8"/>
            <rect x="-10" y="-49" width="20" height="100" rx="10" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8"/>
            
            {/* Spinning stripes inside barber pole */}
            <g clipPath="url(#poleClip)">
              <defs>
                <clipPath id="poleClip">
                  <rect x="-9" y="-48" width="18" height="98" rx="9"/>
                </clipPath>
              </defs>
              <g>
                <animateTransform attributeName="transform" type="translate" values="0 -40; 0 0" dur="2s" repeatCount="indefinite"/>
                <line x1="-20" y1="-50" x2="20" y2="-30" stroke="#ef4444" strokeWidth="8"/>
                <line x1="-20" y1="-30" x2="20" y2="-10" stroke="#f8fafc" strokeWidth="8"/>
                <line x1="-20" y1="-10" x2="20" y2="10" stroke="#3b82f6" strokeWidth="8"/>
                <line x1="-20" y1="10" x2="20" y2="30" stroke="#ef4444" strokeWidth="8"/>
                <line x1="-20" y1="30" x2="20" y2="50" stroke="#f8fafc" strokeWidth="8"/>
                <line x1="-20" y1="50" x2="20" y2="70" stroke="#3b82f6" strokeWidth="8"/>
                <line x1="-20" y1="70" x2="20" y2="90" stroke="#ef4444" strokeWidth="8"/>
              </g>
            </g>
          </g>

          {/* Animated Scissors icon snipping above */}
          <g transform="translate(48 20)">
            <g>
              <text x="0" y="0" textAnchor="middle" fontSize="16" fill="#f59e0b">
                ✂️
                <animateTransform attributeName="transform" type="rotate" values="-15 0 0; 15 0 0; -15 0 0" dur="1s" repeatCount="indefinite" />
              </text>
            </g>
          </g>

          {/* Bottom Captions */}
          <text x="200" y="152" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#ef4444" fontFamily="sans-serif" letterSpacing="1" opacity="1">
            WALK-IN · 45 MIN WAIT
            <animate attributeName="opacity" values="1;1;0;0;1" keyTimes="0;0.4;0.45;0.95;1" dur="8s" repeatCount="indefinite" />
          </text>
          <text x="200" y="152" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#10b981" fontFamily="sans-serif" letterSpacing="1" opacity="0">
            CUTZIX · 0 MIN WAIT 💈
            <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.45;0.5;0.95;1" dur="8s" repeatCount="indefinite" />
          </text>
        </svg>
      </div>

      {/* View Hint Footer */}
      <div className="py-2.5 px-4 text-center text-[11px] font-medium text-slate-400 bg-black/40 border-t border-white/5 group-hover:text-amber-300 transition-colors flex items-center justify-center gap-1.5">
        <span>💈</span>
        <span>View live platform & chair telemetry</span>
      </div>
    </div>
  );
};

