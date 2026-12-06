import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-gradient-to-r from-brand-400 via-neural-400 to-violet-500 origin-left shadow-glow-cyan"
        style={{ scaleX }}
      />
    </div>
  );
};
