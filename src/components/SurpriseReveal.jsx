'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function SurpriseReveal({
  senderName = 'Someone',
  recipientName = 'You',
  boxText = 'Someone created a special digital surprise for you...',
  buttonText = 'Open Your Surprise ❤️',
  onReveal
}) {
  const [stage, setStage] = useState('box'); // 'box' | 'countdown' | 'revealed'
  const [count, setCount] = useState(3);

  const startRevealFlow = () => {
    setStage('countdown');
    setCount(3);

    const timer1 = setTimeout(() => setCount(2), 1000);
    const timer2 = setTimeout(() => setCount(1), 2000);
    const timer3 = setTimeout(() => {
      // Trigger Confetti Explosion!
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (e) {
        console.error('Confetti error:', e);
      }

      setStage('revealed');
      if (onReveal) onReveal();
    }, 3000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  };

  if (stage === 'revealed') return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/95 backdrop-blur-xl text-white p-4"
      >
        <div className="max-w-md w-full text-center space-y-8 relative z-20">
          {stage === 'box' && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="space-y-6"
            >
              {/* Gift Icon / Box with pulse animation */}
              <div className="relative inline-block">
                <motion.div
                  animate={{
                    y: [0, -12, 0],
                    rotate: [0, -3, 3, 0]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                  className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-tr from-rose-500 via-pink-500 to-amber-400 p-1 shadow-2xl shadow-rose-500/40 flex items-center justify-center cursor-pointer"
                  onClick={startRevealFlow}
                >
                  <div className="w-full h-full bg-slate-950/40 backdrop-blur-md rounded-[22px] flex items-center justify-center">
                    <Gift className="w-14 h-14 text-white drop-shadow-md animate-pulse" />
                  </div>
                </motion.div>
                <div className="absolute -top-2 -right-2 bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full shadow-lg flex items-center gap-1">
                  <Sparkles className="w-3 h-3 fill-slate-950" /> FOR YOU
                </div>
              </div>

              {/* Title & Message */}
              <div className="space-y-2">
                <h2 className="text-2xl font-black tracking-tight text-white">
                  Hey {recipientName} <span className="inline-block animate-bounce">❤️</span>
                </h2>
                <p className="text-slate-300 text-sm leading-relaxed max-w-xs mx-auto">
                  {boxText || `${senderName} made something heartfelt just for you.`}
                </p>
              </div>

              {/* Reveal Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={startRevealFlow}
                className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-extrabold text-base shadow-xl shadow-rose-500/30 hover:shadow-rose-500/50 transition-all flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 fill-white animate-pulse" />
                <span>{buttonText || 'Open Your Surprise ❤️'}</span>
              </motion.button>
            </motion.div>
          )}

          {stage === 'countdown' && (
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="space-y-6"
            >
              <div className="text-sm font-semibold uppercase tracking-widest text-amber-300">
                Get Ready...
              </div>

              <motion.div
                key={count}
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="text-8xl font-black bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent drop-shadow-2xl"
              >
                {count}
              </motion.div>

              <p className="text-xs text-slate-400">Unwrapping surprise with love ❤️</p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
