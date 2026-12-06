import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'project' | 'text';

export const CustomCursor: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 1024
      : false
  );
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [cursorLabel, setCursorLabel] = useState('View');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Inner dot tracks closely; outer ring follows with smooth spring inertia
  const ringX = useSpring(mouseX, { stiffness: 280, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 280, damping: 26, mass: 0.4 });

  useEffect(() => {
    const checkDesktopFinePointer = () => {
      const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
      const isWideEnough = window.innerWidth >= 1024;
      setEnabled(!shouldReduceMotion && hasFinePointer && isWideEnough);
    };

    window.addEventListener('resize', checkDesktopFinePointer);
    return () => window.removeEventListener('resize', checkDesktopFinePointer);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseLeave = () => setVisible(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectTarget = target.closest('[data-cursor="project"]') as HTMLElement | null;
      if (projectTarget) {
        setVariant('project');
        setCursorLabel(projectTarget.dataset.cursorText || 'Explore');
        return;
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"], .interactive-element');
      if (interactive) {
        setVariant('pointer');
        return;
      }

      const textBlock = target.closest('h1, h2');
      if (textBlock) {
        setVariant('text');
        return;
      }

      setVariant('default');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isProject = variant === 'project';
  const isPointer = variant === 'pointer';

  return (
    <>
      {/* Outer Follower Ring / Project Explore Pill */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[90] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 74 : isPointer ? 42 : 28,
          height: isProject ? 34 : isPointer ? 42 : 28,
          backgroundColor: isProject
            ? 'rgba(56, 189, 248, 0.92)'
            : isPointer
            ? 'rgba(56, 189, 248, 0.14)'
            : 'rgba(56, 189, 248, 0)',
          borderColor: isProject
            ? 'rgba(255, 255, 255, 0.5)'
            : isPointer
            ? 'rgba(56, 189, 248, 0.7)'
            : 'rgba(148, 163, 184, 0.35)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
      >
        <div
          className={`w-full h-full rounded-full border flex items-center justify-center ${
            isProject ? 'border-white/30 shadow-glow-cyan' : 'border-inherit'
          }`}
        >
          {isProject && (
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-950 select-none">
              {cursorLabel}
            </span>
          )}
        </div>
      </motion.div>

      {/* Precision Inner Dot */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[90] rounded-full bg-brand-400"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 0 : 6,
          height: isProject ? 0 : 6,
          opacity: isProject ? 0 : isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
      />
    </>
  );
};
