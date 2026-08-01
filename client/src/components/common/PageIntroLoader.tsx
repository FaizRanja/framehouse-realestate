import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film } from 'lucide-react';

export const PageIntroLoader: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Only run intro once per session
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro_framehouse');
    if (hasSeenIntro) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('hasSeenIntro_framehouse', 'true');
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-obsidian-950 text-white select-none pointer-events-none"
        >
          {/* Logo & Brand Wordmark Reveal */}
          <div className="flex flex-col items-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-gold-600 via-gold-500 to-amber-300 flex items-center justify-center shadow-glow-gold-lg"
            >
              <Film className="w-7 h-7 text-obsidian-950 stroke-[2.5]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-center space-y-1"
            >
              <span className="font-serif text-3xl font-bold tracking-[0.3em] uppercase text-white">
                FRAMEHOUSE
              </span>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400 font-semibold">
                Real Estate Visuals Studio
              </p>
            </motion.div>

            {/* Expanding Gold Line Mask */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-32 h-[1.5px] bg-gradient-to-r from-transparent via-gold-400 to-transparent origin-center mt-2"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
