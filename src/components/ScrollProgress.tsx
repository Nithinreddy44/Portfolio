import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-indigo-600 dark:bg-indigo-400 origin-left"
        style={{ scaleX }}
      />
    </div>
  );
};
