import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 600);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="higgsfield-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#09090b] text-white pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4 px-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#d1fe17] shadow-[0_0_12px_rgba(209,254,23,0.7)]" />
              <span className="font-heading text-lg sm:text-xl font-bold tracking-[0.22em] text-zinc-100 uppercase">
                Kamireddy Nithin Kumar
              </span>
            </motion.div>

            <div className="w-44 h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="w-full h-full bg-[#d1fe17]"
              />
            </div>

            <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-zinc-500">
              AI · Software · Full-Stack
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
