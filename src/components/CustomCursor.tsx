import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

type CursorVariant = 'default' | 'pointer' | 'project' | 'text';

export const CustomCursor: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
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

  const ringX = useSpring(mouseX, { stiffness: 300, damping: 28, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 300, damping: 28, mass: 0.35 });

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

      const textBlock = target.closest('h1, h2, [data-cursor="heading"]');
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
  const isHeading = variant === 'text';

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[90] flex items-center justify-center rounded-full"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          filter: isHeading ? 'blur(10px)' : 'none',
        }}
        animate={{
          width: isHeading ? 82 : isProject ? 74 : isPointer ? 40 : 26,
          height: isHeading ? 82 : isProject ? 32 : isPointer ? 40 : 26,
          backgroundColor: isHeading
            ? (isDark ? 'rgba(209, 254, 23, 0.24)' : 'rgba(79, 70, 229, 0.2)')
            : isProject
            ? (isDark ? '#d1fe17' : '#4f46e5')
            : isPointer
            ? (isDark ? 'rgba(209, 254, 23, 0.14)' : 'rgba(79, 70, 229, 0.12)')
            : 'rgba(255, 255, 255, 0)',
          borderColor: isHeading
            ? 'rgba(255, 255, 255, 0)'
            : isProject
            ? (isDark ? '#d1fe17' : '#6366f1')
            : isPointer
            ? (isDark ? 'rgba(209, 254, 23, 0.72)' : 'rgba(99, 102, 241, 0.7)')
            : 'rgba(161, 161, 170, 0.4)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
      >
        <div
          className={`w-full h-full rounded-full border flex items-center justify-center ${
            isProject
              ? isDark
                ? 'border-[#d1fe17] shadow-[0_0_24px_-4px_rgba(209,254,23,0.45)]'
                : 'border-indigo-400/80 shadow-glow-indigo'
              : 'border-inherit'
          }`}
        >
          {isProject && (
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider select-none ${isDark ? 'text-zinc-950' : 'text-white'}`}>
              {cursorLabel}
            </span>
          )}
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[90] rounded-full ${isDark ? 'bg-[#d1fe17]' : 'bg-indigo-600'}`}
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isProject ? 0 : 5,
          height: isProject ? 0 : 5,
          opacity: isProject ? 0 : isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
};
