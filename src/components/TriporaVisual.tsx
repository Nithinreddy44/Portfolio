import React, { useEffect, useState } from 'react';

interface TriporaVisualProps {
  onOpenDetails?: () => void;
  className?: string;
}

const TRAVEL_STAGES = [
  {
    destination: 'Kyoto & Tokyo, Japan',
    tag: '3D GLOBE DISCOVERY',
    weather: '18°C Clear',
    budget: '$1,450 Est.',
    aiNote: 'AI Companion: 5-day cherry blossom + bullet train route ready',
    emoji: '⛩️',
  },
  {
    destination: 'Zermatt, Swiss Alps',
    tag: 'RAG ITINERARY BUILDER',
    weather: '4°C Crisp',
    budget: '$2,180 Est.',
    aiNote: 'MapLibre Route: Scenic Glacier Express + alpine pass alerts',
    emoji: '🏔️',
  },
  {
    destination: 'Paris & Riviera, France',
    tag: 'SMART TRIP PLANNER',
    weather: '21°C Sunny',
    budget: '$1,790 Est.',
    aiNote: 'Weather & Transit Sync: High-speed TGV slots verified',
    emoji: '✈️',
  },
];

export const TriporaVisual: React.FC<TriporaVisualProps> = ({
  onOpenDetails,
  className = '',
}) => {
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % TRAVEL_STAGES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const stage = TRAVEL_STAGES[stageIdx];

  return (
    <div
      onClick={onOpenDetails}
      className={`relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#091224] via-[#0d1832] to-[#060914] border border-sky-500/20 flex flex-col justify-between cursor-pointer group shadow-2xl transition-all duration-300 hover:border-sky-400/60 hover:shadow-[0_0_35px_rgba(56,189,248,0.25)] ${className}`}
      title="Click to view Tripora architecture, 3D portal & AI travel companion case study"
    >
      {/* Subtle Ambient Laser Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-25" aria-hidden="true">
        <div className="absolute -top-12 -left-12 w-[420px] h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent rotate-[-14deg] transform origin-left" />
        <div className="absolute -bottom-12 -right-12 w-[420px] h-0.5 bg-gradient-to-r from-transparent via-violet-500 to-transparent rotate-[-14deg] transform origin-right" />
      </div>

      {/* Browser Chrome Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-black/60 border-b border-white/10 backdrop-blur-md z-10">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
          <span className="text-[11px] font-mono text-sky-300/90 ml-2 font-medium tracking-tight">
            tripora-snowy-nu.vercel.app
          </span>
        </div>

        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>LIVE</span>
        </div>
      </div>

      {/* Main Animated Globe + Smart Itinerary Viewport */}
      <div className="relative p-3 sm:p-5 flex items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

        <svg
          viewBox="0 0 330 176"
          className="w-full max-w-[385px] h-auto drop-shadow-2xl"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="globeGlow" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
              <stop offset="65%" stopColor="#6366f1" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#090f1f" stopOpacity="0.9" />
            </radialGradient>
            <linearGradient id="flightPathGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#c084fc" />
            </linearGradient>
          </defs>

          {/* Left: Interactive 3D Journey Portal Globe */}
          <g transform="translate(68 86)">
            {/* Outer Orbital Trajectory Ring */}
            <ellipse
              cx="0"
              cy="0"
              rx="54"
              ry="20"
              fill="none"
              stroke="url(#flightPathGrad)"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              transform="rotate(-22)"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="-22 0 0"
                to="338 0 0"
                dur="18s"
                repeatCount="indefinite"
              />
            </ellipse>

            {/* Primary Wireframe Globe Sphere */}
            <circle
              cx="0"
              cy="0"
              r="38"
              fill="url(#globeGlow)"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />
            {/* Latitude & Meridian Ellipses */}
            <ellipse cx="0" cy="0" rx="18" ry="38" fill="none" stroke="#38bdf8" strokeWidth="0.7" opacity="0.45" />
            <ellipse cx="0" cy="0" rx="38" ry="14" fill="none" stroke="#818cf8" strokeWidth="0.7" opacity="0.45" />
            <line x1="-38" y1="0" x2="38" y2="0" stroke="#38bdf8" strokeWidth="0.6" opacity="0.35" />
            <line x1="0" y1="-38" x2="0" y2="38" stroke="#38bdf8" strokeWidth="0.6" opacity="0.35" />

            {/* Curved Flight Arc Across Globe */}
            <path
              d="M -22 10 Q -2 -26 24 -8"
              fill="none"
              stroke="#34d399"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />

            {/* Pulsing Waypoint Pins */}
            <circle cx="-22" cy="10" r="3" fill="#38bdf8">
              <animate attributeName="r" values="2.5;4.5;2.5" dur="1.8s" repeatCount="indefinite" />
            </circle>
            <circle cx="24" cy="-8" r="3.2" fill="#34d399">
              <animate attributeName="r" values="2.5;5;2.5" dur="1.6s" repeatCount="indefinite" />
            </circle>
            <circle cx="4" cy="20" r="2.5" fill="#c084fc" />

            {/* Caption Under Globe */}
            <text
              x="0"
              y="54"
              textAnchor="middle"
              fontSize="6"
              fontWeight="700"
              fill="#7dd3fc"
              fontFamily="monospace"
            >
              3D JOURNEY PORTAL
            </text>
          </g>

          {/* Right: Smart Trip Planner & RAG AI Companion Panel */}
          <g transform="translate(136 16)">
            <rect
              x="0"
              y="0"
              width="180"
              height="140"
              rx="8"
              fill="#0b1224"
              stroke="#38bdf8"
              strokeWidth="1.4"
              strokeOpacity="0.55"
            />

            {/* Panel Header */}
            <rect x="0" y="0" width="180" height="20" rx="8" fill="#131f3b" />
            <text x="10" y="12.5" fontSize="6" fontWeight="700" fill="#7dd3fc" fontFamily="monospace">
              {stage.tag}
            </text>
            <rect x="140" y="5" width="32" height="10" rx="3" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="0.6" />
            <text x="156" y="12" textAnchor="middle" fontSize="5" fontWeight="700" fill="#34d399" fontFamily="monospace">
              RAG AI
            </text>

            {/* Active Destination Card */}
            <g transform="translate(10 28)">
              <rect x="0" y="0" width="160" height="32" rx="5" fill="#0f1933" stroke="#334155" strokeWidth="0.8" />
              <text x="8" y="12" fontSize="5.5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">
                SELECTED DESTINATION {stage.emoji}
              </text>
              <text x="8" y="24" fontSize="8" fontWeight="800" fill="#f8fafc" fontFamily="sans-serif">
                {stage.destination}
              </text>
            </g>

            {/* Telemetry Metrics Row: Weather + Budget + Transport */}
            <g transform="translate(10 68)">
              <rect x="0" y="0" width="76" height="26" rx="4" fill="#0f1933" stroke="#06b6d4" strokeWidth="0.7" />
              <text x="6" y="9" fontSize="5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">
                WEATHER INSIGHT
              </text>
              <text x="6" y="20" fontSize="7" fontWeight="800" fill="#38bdf8" fontFamily="monospace">
                {stage.weather}
              </text>

              <rect x="84" y="0" width="76" height="26" rx="4" fill="#0f1933" stroke="#8b5cf6" strokeWidth="0.7" />
              <text x="90" y="9" fontSize="5" fontWeight="600" fill="#94a3b8" fontFamily="monospace">
                TRIP BUDGET
              </text>
              <text x="90" y="20" fontSize="7" fontWeight="800" fill="#c084fc" fontFamily="monospace">
                {stage.budget}
              </text>
            </g>

            {/* Interactive Map + AI Itinerary Action Bar */}
            <g transform="translate(10 102)">
              <rect x="0" y="0" width="160" height="28" rx="5" fill="#0d1e2b" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.6" />
              <circle cx="11" cy="14" r="3" fill="#10b981">
                <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" repeatCount="indefinite" />
              </circle>
              <text x="20" y="11" fontSize="5.5" fontWeight="700" fill="#34d399" fontFamily="monospace">
                LIVE ITINERARY SYNC
              </text>
              <text x="20" y="21" fontSize="5.6" fontWeight="600" fill="#e2e8f0" fontFamily="sans-serif">
                MapLibre GL + FastAPI Route Engine
              </text>
            </g>
          </g>
        </svg>
      </div>

      {/* Bottom Live Ticker */}
      <div className="px-4 py-2.5 bg-black/45 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-sky-300 truncate">
          <span>{stage.emoji}</span>
          <span className="font-semibold truncate">{stage.aiNote}</span>
        </span>
        <span className="text-[10px] text-slate-500 group-hover:text-sky-400 shrink-0 transition-colors">
          View Architecture →
        </span>
      </div>
    </div>
  );
};
