import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const Hero3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setHasWebGL(false);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 1000);
    camera.position.z = 8.4;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      container.appendChild(renderer.domElement);
    } catch {
      setHasWebGL(false);
      return;
    }

    const group = new THREE.Group();
    scene.add(group);

    // 1. Subtle Orbital Rings
    const innerTorusGeom = new THREE.TorusGeometry(1.75, 0.016, 16, 96);
    const innerTorusMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55,
    });
    const innerTorus = new THREE.Mesh(innerTorusGeom, innerTorusMat);
    group.add(innerTorus);

    const outerTorusGeom = new THREE.TorusGeometry(2.45, 0.012, 16, 96);
    const outerTorusMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.4,
    });
    const outerTorus = new THREE.Mesh(outerTorusGeom, outerTorusMat);
    outerTorus.rotation.x = Math.PI / 3;
    outerTorus.rotation.y = Math.PI / 6;
    group.add(outerTorus);

    // 2. Crisp Wireframe Neural Polyhedron
    const icosaGeom = new THREE.IcosahedronGeometry(2.0, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const icosaMesh = new THREE.Mesh(icosaGeom, wireframeMat);
    group.add(icosaMesh);

    // 3. Core Glowing Octahedron Centerpiece
    const coreGeom = new THREE.OctahedronGeometry(0.85, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    group.add(coreMesh);

    // 4. Synaptic Vertex Nodes
    const posAttribute = icosaGeom.attributes.position;
    const vertexCount = posAttribute.count;
    const particlesGeom = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(vertexCount * 3);
    for (let i = 0; i < vertexCount * 3; i++) {
      particlePositions[i] = posAttribute.array[i];
    }
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particlesMat = new THREE.PointsMaterial({
      color: 0x7dd3fc,
      size: 0.075,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const pointsMesh = new THREE.Points(particlesGeom, particlesMat);
    group.add(pointsMesh);

    // 5. Minimal Ambient Orbiting Dust
    const cloudCount = 48;
    const cloudGeom = new THREE.BufferGeometry();
    const cloudPositions = new Float32Array(cloudCount * 3);
    for (let i = 0; i < cloudCount * 3; i += 3) {
      const radius = 2.7 + Math.random() * 1.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      cloudPositions[i] = radius * Math.sin(phi) * Math.cos(theta);
      cloudPositions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
      cloudPositions[i + 2] = radius * Math.cos(phi);
    }
    cloudGeom.setAttribute('position', new THREE.BufferAttribute(cloudPositions, 3));

    const cloudMat = new THREE.PointsMaterial({
      color: 0xc084fc,
      size: 0.065,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const cloudMesh = new THREE.Points(cloudGeom, cloudMat);
    group.add(cloudMesh);

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = x * 0.9;
      targetY = y * 0.9;
    };

    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || 320;
      const newH = container.clientHeight || 320;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mouseX += (targetX - mouseX) * 0.045;
      mouseY += (targetY - mouseY) * 0.045;

      group.rotation.y = elapsedTime * 0.14 + mouseX;
      group.rotation.x = Math.sin(elapsedTime * 0.1) * 0.16 + mouseY;

      coreMesh.rotation.y = -elapsedTime * 0.35;
      coreMesh.rotation.x = elapsedTime * 0.25;
      innerTorus.rotation.z = elapsedTime * 0.3;
      outerTorus.rotation.y = -elapsedTime * 0.22;
      cloudMesh.rotation.y = -elapsedTime * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      icosaGeom.dispose();
      coreGeom.dispose();
      particlesGeom.dispose();
      cloudGeom.dispose();
      innerTorusGeom.dispose();
      outerTorusGeom.dispose();
    };
  }, []);

  const floatingChips = [
    { label: 'Next.js · React', dot: 'bg-cyan-400', pos: 'top-4 left-4' },
    { label: 'FastAPI · Python', dot: 'bg-emerald-400', pos: 'top-4 right-4' },
    { label: 'RAG · LLMs', dot: 'bg-violet-400', pos: 'bottom-4 left-4' },
    { label: 'Cloud · Live SaaS', dot: 'bg-amber-400', pos: 'bottom-4 right-4' },
  ];

  return (
    <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-3xl glass-card border border-slate-300/40 dark:border-white/[0.08] overflow-hidden flex items-center justify-center">
      {/* Subtle inner coordinate ticks & radial focus */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent pointer-events-none" aria-hidden="true" />

      <div ref={mountRef} className="w-full h-full relative z-10" />

      {!hasWebGL && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-dashed border-brand-400/35 bg-gradient-to-tr from-brand-500/5 via-transparent to-neural-500/10 flex items-center justify-center animate-spin-slow">
            <span className="absolute -top-1.5 left-1/2 w-2.5 h-2.5 rounded-full bg-brand-400 shadow-glow-cyan" />
            <span className="absolute -bottom-1.5 left-1/2 w-2 h-2 rounded-full bg-violet-400 shadow-glow-violet" />
          </div>
          <div className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full border border-neural-400/35 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl rotate-45 border border-brand-400/50 bg-gradient-to-br from-brand-500/15 to-neural-500/15 backdrop-blur-md flex items-center justify-center shadow-glow-cyan">
              <span className="-rotate-45 font-mono text-[11px] font-bold text-brand-300 tracking-wider">AI CORE</span>
            </div>
          </div>
        </div>
      )}

      {/* Corner Floating Architecture Badges inside the Stage */}
      {floatingChips.map((chip) => (
        <div
          key={chip.label}
          className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-[11px] font-mono text-slate-700 dark:text-slate-200 absolute z-20 ${chip.pos}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${chip.dot}`} />
          <span>{chip.label}</span>
        </div>
      ))}

      {/* Ambient radial lighting behind 3D sculpture */}
      <div className="absolute -z-0 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-brand-500/12 blur-3xl pointer-events-none" />
      <div className="absolute -z-0 w-48 h-48 rounded-full bg-violet-500/12 blur-3xl pointer-events-none translate-x-10 translate-y-10" />
    </div>
  );
};
