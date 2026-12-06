import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 650);

    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05060a] text-white pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4 px-6">
            <motion.div
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3"
            >
              <span className="font-heading text-xl sm:text-2xl font-extrabold tracking-[0.18em] text-white">
                NITHIN KUMAR <span className="text-brand-400">REDDY</span>
              </span>
            </motion.div>

            <div className="w-40 h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'left' }}
                className="w-full h-full bg-gradient-to-r from-brand-400 via-neural-400 to-violet-400"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="text-[11px] font-mono uppercase tracking-[0.25em] text-slate-400"
            >
              Software · AI · Full-Stack
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
