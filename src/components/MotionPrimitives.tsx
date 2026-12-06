import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
}

/**
 * Scroll-triggered editorial reveal using compositor-friendly transforms & opacity.
 * Automatically renders static final state when prefers-reduced-motion is enabled.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  y = 22,
  blur = true,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        filter: blur ? 'blur(8px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerWordsProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
}

/**
 * Staggered cinematic word reveal for display headlines.
 */
export const StaggerWords: React.FC<StaggerWordsProps> = ({
  text,
  className = '',
  highlightWords = [],
  highlightClassName = 'gradient-text gradient-text-animated',
  delay = 0,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');

  return (
    <span className={className}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
        );

        if (shouldReduceMotion) {
          return (
            <span key={index} className={isHighlighted ? highlightClassName : undefined}>
              {word}
              {index < words.length - 1 ? ' ' : ''}
            </span>
          );
        }

        return (
          <React.Fragment key={index}>
            <motion.span
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.6,
                delay: delay + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`inline-block ${isHighlighted ? highlightClassName : ''}`}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Subtle desktop-only magnetic attraction on hover for primary CTAs.
 * Automatically disables on coarse touch pointers and reduced-motion.
 */
export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  className = '',
  strength = 0.25,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(pointer: fine)').matches : false
  );

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  if (shouldReduceMotion || !isDesktop) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedStatValueProps {
  value: string;
  className?: string;
}

/**
 * Animates verified numerical stats smoothly when scrolled into view
 * while preserving suffixes like "+", ",", etc.
 */
export const AnimatedStatValue: React.FC<AnimatedStatValueProps> = ({
  value,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();

  const match = value.match(/^([\d,]+)(.*)$/);
  const numericTarget = match ? parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';
  const hasComma = match ? match[1].includes(',') : false;

  const [displayNum, setDisplayNum] = useState(numericTarget ?? 0);

  useEffect(() => {
    if (shouldReduceMotion || numericTarget === null || !isInView) return;

    let frameId: number;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * numericTarget));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, numericTarget, shouldReduceMotion]);

  if (numericTarget === null || shouldReduceMotion) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    );
  }

  const formatted = hasComma ? displayNum.toLocaleString('en-US') : String(displayNum);

  return (
    <span ref={ref} className={className}>
      {isInView ? `${formatted}${suffix}` : value}
    </span>
  );
};

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Linear/Raycast-inspired Bento surface card with cursor-following radial spotlight sheen.
 * Updates CSS custom properties directly on the DOM node with zero React re-renders.
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  onMouseMove,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      cardRef.current.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
      cardRef.current.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
    }
    onMouseMove?.(e);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`glass-card spotlight-surface ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
