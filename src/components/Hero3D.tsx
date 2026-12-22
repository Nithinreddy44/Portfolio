import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, Cpu, ExternalLink, Layers, Sparkles, Terminal } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { useTheme } from '../context/ThemeContext';

interface SpotlightSystem {
  id: string;
  tag: string;
  title: string;
  stack: string;
  impact: string;
  metricValue: string;
  metricLabel: string;
  liveUrl?: string;
}

const SPOTLIGHT_SYSTEMS: SpotlightSystem[] = [
  {
    id: 'tripora',
    tag: 'AI · 3D MONOREPO',
    title: 'TRIPORA — AI Travel & 3D Globe',
    stack: 'Next.js · R3F 3D · FastAPI · RAG · PostgreSQL',
    impact: 'Interactive 3D destination globe, semantic itinerary synthesis & RBAC console.',
    metricValue: 'Live',
    metricLabel: 'Full-Stack AI App',
    liveUrl: 'https://tripora-snowy-nu.vercel.app/',
  },
  {
    id: 'cutzix',
    tag: 'PRODUCTION SAAS · LEXONIT',
    title: 'CUTZIX — Barber Booking Platform',
    stack: 'React · TypeScript · Next.js · Node.js',
    impact: 'Real-time station telemetry, zero-conflict slot booking & merchant console.',
    metricValue: 'SaaS',
    metricLabel: 'Live Production',
    liveUrl: 'https://black-box-peach.vercel.app/',
  },
  {
    id: 'autohiru',
    tag: 'EDGE WORKERS · CHROME EXT',
    title: 'AutoHirU — Job Automation Engine',
    stack: 'Next.js · Clerk · Cloudflare Workers · PostgreSQL',
    impact: 'Automated multi-portal form fill, Gmail reply alerts & applicant tracking.',
    metricValue: 'Edge',
    metricLabel: 'Workers Deployed',
    liveUrl: 'https://app.autohiru.workers.dev/',
  },
  {
    id: 'ai-ml',
    tag: 'RESEARCH & PREDICTIVE ML',
    title: '9 Papers · Enterprise RAG & XGBoost',
    stack: 'Python · PyTorch · LangChain · XGBoost · FastAPI',
    impact: '96.24% predictive failure recall across 5,000+ industrial telemetry rows.',
    metricValue: '96.2%',
    metricLabel: 'Model Recall',
  },
];

export const Hero3D: React.FC = () => {
  const { triggerSound } = useSound();
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const stageRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasWebGL, setHasWebGL] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      const canvas = document.createElement('canvas');
      return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      return false;
    }
  });

  // Auto-cycle shipped systems showcase unless hovered or reduced-motion
  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SPOTLIGHT_SYSTEMS.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Refs to update Three.js palette cleanly without rebuilding WebGL context
  const themeRefs = useRef<{
    keyLight?: THREE.DirectionalLight;
    fillLight?: THREE.PointLight;
    rimLight?: THREE.PointLight;
    coreMat?: THREE.MeshStandardMaterial;
    cageMat?: THREE.MeshBasicMaterial;
    ring1Mat?: THREE.MeshStandardMaterial;
    ring2Mat?: THREE.MeshStandardMaterial;
    satMat1?: THREE.MeshBasicMaterial;
    satMat2?: THREE.MeshBasicMaterial;
  }>({});

  // Illuminated Three.js 3D Crystal Core & Orbital Satellites (lazy lifecycle + IntersectionObserver pause)
  useEffect(() => {
    if (!hasWebGL) return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 200;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 6.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      container.replaceChildren(renderer.domElement);
    } catch {
      queueMicrotask(() => setHasWebGL(false));
      return;
    }

    const darkNow = document.documentElement.classList.contains('dark');

    // Studio 3-Point Lighting for genuine 3D metallic facet shading
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.15);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(darkNow ? 0xd1fe17 : 0x38bdf8, 2.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(darkNow ? 0xe2ff66 : 0x818cf8, 3.2, 20);
    fillLight.position.set(-4, -3, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(darkNow ? 0xa3e635 : 0xa855f7, 2.4, 18);
    rimLight.position.set(3, -4, -3);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Sculpted 3D Faceted Neural Core
    const coreGeom = new THREE.IcosahedronGeometry(1.06, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: darkNow ? 0x27272a : 0x4f46e5,
      emissive: darkNow ? 0x2f3b0b : 0x2e2a7a,
      emissiveIntensity: 0.72,
      roughness: 0.24,
      metalness: 0.75,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    group.add(coreMesh);

    // 2. Crisp Wireframe Cage around Core
    const cageGeom = new THREE.IcosahedronGeometry(1.26, 0);
    const cageMat = new THREE.MeshBasicMaterial({
      color: darkNow ? 0xd1fe17 : 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const cageMesh = new THREE.Mesh(cageGeom, cageMat);
    group.add(cageMesh);

    // 3. Tilted 3D Orbital Rings
    const ring1Geom = new THREE.TorusGeometry(1.78, 0.025, 16, 80);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: darkNow ? 0xd1fe17 : 0x38bdf8,
      emissive: darkNow ? 0xa5ce05 : 0x0ea5e9,
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI / 2.4;
    ring1.rotation.y = Math.PI / 8;
    group.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.08, 0.018, 16, 80);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: darkNow ? 0xd4d4d8 : 0xa855f7,
      emissive: darkNow ? 0x3f3f46 : 0x7e22ce,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.x = -Math.PI / 3;
    ring2.rotation.y = -Math.PI / 5;
    group.add(ring2);

    // 4. Orbiting 3D Node Satellites
    const satGeom = new THREE.SphereGeometry(0.085, 16, 16);
    const satMat1 = new THREE.MeshBasicMaterial({ color: darkNow ? 0xd1fe17 : 0x38bdf8 });
    const satMat2 = new THREE.MeshBasicMaterial({ color: darkNow ? 0xfafafa : 0xa5b4fc });
    const sat1 = new THREE.Mesh(satGeom, satMat1);
    const sat2 = new THREE.Mesh(satGeom, satMat2);
    group.add(sat1, sat2);

    themeRefs.current = { keyLight, fillLight, rimLight, coreMat, cageMat, ring1Mat, ring2Mat, satMat1, satMat2 };

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let isVisible = true;
    let animId: number | null = null;
    const clock = new THREE.Clock();

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.9;
    };

    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 196;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const animate = () => {
      if (!isVisible || document.hidden) {
        animId = null;
        return;
      }
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      mouseX += (targetX - mouseX) * 0.05;
      mouseY += (targetY - mouseY) * 0.05;

      coreMesh.rotation.y = t * 0.38 + mouseX;
      coreMesh.rotation.x = t * 0.22 + mouseY;
      cageMesh.rotation.y = -t * 0.24 + mouseX * 0.7;
      cageMesh.rotation.x = t * 0.16 + mouseY * 0.7;

      ring1.rotation.z = t * 0.45;
      ring2.rotation.z = -t * 0.32;

      sat1.position.set(Math.cos(t * 1.1) * 1.78, Math.sin(t * 1.1) * 0.65, Math.sin(t * 1.1) * 1.5);
      sat2.position.set(Math.cos(-t * 0.85 + 2) * 2.05, Math.sin(-t * 0.85 + 2) * 1.1, Math.cos(t * 0.85) * 1.2);

      renderer.render(scene, camera);
    };

    const startIfReady = () => {
      if (isVisible && !document.hidden && animId === null) {
        clock.start();
        animate();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startIfReady();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibility = () => {
      if (!document.hidden) startIfReady();
    };
    document.addEventListener('visibilitychange', onVisibility);

    animate();

    return () => {
      if (animId !== null) cancelAnimationFrame(animId);
      document.removeEventListener('visibilitychange', onVisibility);
      intersectionObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      coreGeom.dispose();
      coreMat.dispose();
      cageGeom.dispose();
      cageMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      satGeom.dispose();
      satMat1.dispose();
      satMat2.dispose();
      renderer.dispose();
      themeRefs.current = {};
    };
  }, [hasWebGL]);

  // Sync light & material colors cleanly in-place when switching Dark/Light themes
  useEffect(() => {
    const r = themeRefs.current;
    r.keyLight?.color.setHex(isDark ? 0xd1fe17 : 0x38bdf8);
    r.fillLight?.color.setHex(isDark ? 0xe2ff66 : 0x818cf8);
    r.rimLight?.color.setHex(isDark ? 0xa3e635 : 0xa855f7);
    r.coreMat?.color.setHex(isDark ? 0x27272a : 0x4f46e5);
    r.coreMat?.emissive.setHex(isDark ? 0x2f3b0b : 0x2e2a7a);
    r.cageMat?.color.setHex(isDark ? 0xd1fe17 : 0x38bdf8);
    r.ring1Mat?.color.setHex(isDark ? 0xd1fe17 : 0x38bdf8);
    r.ring1Mat?.emissive.setHex(isDark ? 0xa5ce05 : 0x0ea5e9);
    r.ring2Mat?.color.setHex(isDark ? 0xd4d4d8 : 0xa855f7);
    r.ring2Mat?.emissive.setHex(isDark ? 0x3f3f46 : 0x7e22ce);
    r.satMat1?.color.setHex(isDark ? 0xd1fe17 : 0x38bdf8);
    r.satMat2?.color.setHex(isDark ? 0xfafafa : 0xa5b4fc);
  }, [isDark]);

  const handleStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    stageRef.current.style.setProperty('--tilt-x', `${(nx * 2.5).toFixed(2)}deg`);
    stageRef.current.style.setProperty('--tilt-y', `${(-ny * 2.0).toFixed(2)}deg`);
  };

  const handleStageLeave = () => {
    setIsPaused(false);
    if (stageRef.current) {
      stageRef.current.style.setProperty('--tilt-x', '0deg');
      stageRef.current.style.setProperty('--tilt-y', '0deg');
    }
  };

  const activeSystem = SPOTLIGHT_SYSTEMS[activeIndex];

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleStageMove}
      onMouseLeave={handleStageLeave}
      className={`tilt-3d relative w-full rounded-2xl bg-gradient-to-b from-[#13141d] via-[#0b0c12] to-[#09090b] text-white border border-white/[0.12] overflow-hidden ${
        isDark
          ? 'shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_70px_-15px_rgba(0,0,0,0.75),0_12px_32px_-12px_rgba(209,254,23,0.18)]'
          : 'shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_30px_70px_-15px_rgba(0,0,0,0.65),0_12px_32px_-10px_rgba(99,102,241,0.3)]'
      }`}
    >
      {/* Top 3D Specular Rim */}
      <div
        className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent pointer-events-none ${
          isDark ? 'via-[#d1fe17]/80' : 'via-sky-400/80'
        }`}
        aria-hidden="true"
      />

      {/* Studio Window Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-5 py-3 border-b border-white/[0.08] bg-white/[0.025]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-2 h-2 rounded-full animate-pulse shrink-0 ${
              isDark
                ? 'bg-[#d1fe17] shadow-[0_0_8px_rgba(209,254,23,0.8)]'
                : 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]'
            }`}
          />
          <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-200 truncate">
            3D_ARCHITECTURE · LIVE_PRODUCTION
          </span>
        </div>
        <span
          className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full border shrink-0 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] ${
            isDark
              ? 'bg-[#d1fe17]/15 text-[#d1fe17] border-[#d1fe17]/30'
              : 'bg-indigo-500/20 text-indigo-300 border-indigo-400/35'
          }`}
        >
          HIRE-READY · 2026
        </span>
      </div>

      {/* Dedicated Illuminated 3D Interactive Viewport */}
      <div
        className={`relative h-[176px] sm:h-[196px] w-full overflow-hidden border-b border-white/[0.07] ${
          isDark
            ? 'bg-[radial-gradient(circle_at_50%_45%,rgba(209,254,23,0.12),transparent_72%)]'
            : 'bg-[radial-gradient(circle_at_50%_45%,rgba(99,102,241,0.22),transparent_72%)]'
        }`}
      >
        {/* 3D Perspective Studio Floor Platform */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-10 h-32 pointer-events-none flex items-center justify-center"
          style={{ perspective: '500px' }}
        >
          <div
            className={`w-64 h-64 rounded-full border ${
              isDark
                ? 'border-[#d1fe17]/25 bg-[radial-gradient(circle,rgba(209,254,23,0.12)_0%,transparent_70%)] shadow-[0_0_40px_rgba(209,254,23,0.16)]'
                : 'border-indigo-400/30 bg-[radial-gradient(circle,rgba(56,189,248,0.14)_0%,transparent_70%)] shadow-[0_0_40px_rgba(99,102,241,0.28)]'
            }`}
            style={{ transform: 'rotateX(72deg)' }}
          />
        </div>

        <div ref={mountRef} className="w-full h-full relative z-10" />

        {/* Rich 3D Isometric Stacked Glass Architecture Fallback if WebGL unavailable */}
        {!hasWebGL && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ perspective: '800px' }}>
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div
                className={`absolute w-24 h-24 rounded-2xl border backdrop-blur-sm shadow-[0_14px_30px_rgba(0,0,0,0.6)] ${
                  isDark ? 'border-[#d1fe17]/30 bg-[#d1fe17]/[0.06]' : 'border-indigo-400/40 bg-indigo-500/15'
                }`}
                style={{ transform: 'translateY(18px) rotateX(60deg) rotateZ(-40deg)' }}
              />
              <div
                className={`absolute w-24 h-24 rounded-2xl border backdrop-blur-md ${
                  isDark
                    ? 'border-[#d1fe17]/50 bg-gradient-to-br from-[#d1fe17]/20 to-zinc-800/40 shadow-[0_12px_28px_rgba(209,254,23,0.16)]'
                    : 'border-sky-400/55 bg-gradient-to-br from-indigo-500/30 to-sky-400/20 shadow-[0_12px_28px_rgba(56,189,248,0.25)]'
                }`}
                style={{ transform: 'translateY(0px) rotateX(60deg) rotateZ(-40deg)' }}
              />
              <div
                className={`absolute w-20 h-20 rounded-xl border backdrop-blur-md flex items-center justify-center ${
                  isDark
                    ? 'border-[#d1fe17]/80 bg-gradient-to-br from-[#d1fe17]/30 to-zinc-900/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_rgba(209,254,23,0.28)]'
                    : 'border-white/40 bg-gradient-to-br from-sky-400/35 to-indigo-600/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_24px_rgba(99,102,241,0.45)]'
                }`}
                style={{ transform: 'translateY(-18px) rotateX(60deg) rotateZ(-40deg)' }}
              >
                <span className={`font-mono text-[10px] font-bold tracking-widest ${isDark ? 'text-[#d1fe17]' : 'text-white'}`}>
                  3D · AI
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating 3D Depth Stack Chips */}
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0d0e15]/85 border border-white/[0.12] shadow-[0_8px_16px_rgba(0,0,0,0.45)] backdrop-blur-md text-[10px] font-mono text-zinc-200 absolute top-3 left-4 z-20">
          <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-[#d1fe17]' : 'bg-sky-400'}`} />
          <span>Three.js / WebGL</span>
        </div>
        <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0d0e15]/85 border border-white/[0.12] shadow-[0_8px_16px_rgba(0,0,0,0.45)] backdrop-blur-md text-[10px] font-mono text-zinc-200 absolute bottom-3 right-4 z-20">
          <span className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-[#d1fe17]' : 'bg-indigo-400'}`} />
          <span>RAG · Full-Stack</span>
        </div>
      </div>

      {/* Main Interactive Proof Cockpit */}
      <div className="relative z-10 p-4 sm:p-5 space-y-3.5">
        {/* Interactive System Selector Tabs */}
        <div
          role="tablist"
          aria-label="Featured deployed systems"
          className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-white/[0.03] border border-white/[0.07] shadow-inner"
        >
          {SPOTLIGHT_SYSTEMS.map((sys, idx) => {
            const active = idx === activeIndex;
            const shortNames = ['Tripora', 'Cutzix', 'AutoHirU', '9 Papers'];
            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  triggerSound('tab');
                  setActiveIndex(idx);
                }}
                className={`py-1.5 px-2 rounded-lg text-[11px] font-mono font-semibold transition-all truncate ${
                  active
                    ? isDark
                      ? 'bg-[#d1fe17]/15 text-[#d1fe17] border border-[#d1fe17]/45 shadow-[inset_0_1px_0_rgba(209,254,23,0.28),0_4px_12px_rgba(209,254,23,0.18)]'
                      : 'bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_12px_rgba(79,70,229,0.45)]'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {shortNames[idx]}
              </button>
            );
          })}
        </div>

        {/* Beveled 3D System Details Panel */}
        <div className="p-4 rounded-xl bg-gradient-to-b from-[#171822] to-[#111218] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_12px_28px_-10px_rgba(0,0,0,0.75)]">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold tracking-wider uppercase mb-0.5 ${isDark ? 'text-[#d1fe17]' : 'text-sky-400'}`}>
                <Sparkles className="w-3 h-3" />
                <span>{activeSystem.tag}</span>
              </span>
              <h3 className="font-heading font-bold text-sm sm:text-base text-white leading-snug">
                {activeSystem.title}
              </h3>
            </div>

            <div className={`text-right shrink-0 px-2.5 py-1.5 rounded-lg border shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] ${
              isDark ? 'bg-[#d1fe17]/10 border-[#d1fe17]/30' : 'bg-indigo-500/15 border-indigo-400/30'
            }`}>
              <div className={`font-heading font-bold text-sm leading-none ${isDark ? 'text-[#d1fe17]' : 'text-indigo-300'}`}>
                {activeSystem.metricValue}
              </div>
              <div className="font-mono text-[9px] text-zinc-400 mt-1">
                {activeSystem.metricLabel}
              </div>
            </div>
          </div>

          <p className="text-xs text-zinc-300 leading-relaxed mb-3">
            {activeSystem.impact}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/[0.08]">
            <span className="font-mono text-[10px] text-zinc-400 min-w-0">
              {activeSystem.stack}
            </span>

            {activeSystem.liveUrl ? (
              <a
                href={activeSystem.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => triggerSound('success')}
                className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold hover:underline shrink-0 ${isDark ? 'text-[#d1fe17]' : 'text-sky-400 hover:text-sky-300'}`}
              >
                <span>Open Live App</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            ) : (
              <a
                href="#projects"
                onClick={() => triggerSound('click')}
                className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold hover:underline shrink-0 ${isDark ? 'text-[#d1fe17]' : 'text-sky-400 hover:text-sky-300'}`}
              >
                <span>Inspect Case Studies</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* 3 Raised 3D Capability Tiles */}
        <div className="grid grid-cols-3 gap-2">
          <div className="p-2.5 rounded-xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mb-0.5">
              <Layers className={`w-3 h-3 ${isDark ? 'text-[#d1fe17]' : 'text-indigo-400'}`} />
              <span>FULL-STACK</span>
            </div>
            <div className="font-heading font-bold text-xs sm:text-sm text-white">11 Live Apps</div>
          </div>

          <div className="p-2.5 rounded-xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mb-0.5">
              <Cpu className={`w-3 h-3 ${isDark ? 'text-[#d1fe17]' : 'text-sky-400'}`} />
              <span>RESEARCH</span>
            </div>
            <div className="font-heading font-bold text-xs sm:text-sm text-white">9 Papers</div>
          </div>

          <div className="p-2.5 rounded-xl bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-400 mb-0.5">
              <Terminal className={`w-3 h-3 ${isDark ? 'text-[#d1fe17]' : 'text-emerald-400'}`} />
              <span>TRACK</span>
            </div>
            <div className="font-heading font-bold text-xs sm:text-sm text-white">LexonIT</div>
          </div>
        </div>
      </div>
    </div>
  );
};
