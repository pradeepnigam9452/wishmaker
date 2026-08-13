'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, Lock, Sparkles, ChevronDown } from 'lucide-react';

export default function SecretMessageCard({ title = '💌 One More Thing...', content }) {
  const [isOpen, setIsOpen] = useState(false);

  if (!content) return null;

  return (
    <div className="max-w-2xl mx-auto my-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-slate-800 shadow-2xl p-6 sm:p-8 text-center space-y-4"
      >
        {/* Top Glow */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400" />

        <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-rose-500/20 to-pink-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400 shadow-inner">
          <Mail className="w-7 h-7 animate-bounce" style={{ animationDuration: '2.5s' }} />
        </div>

        <div>
          <h3 className="text-xl font-black text-white flex items-center justify-center gap-2">
            <span>{title || '💌 Secret Message'}</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isOpen ? 'Tap again to fold the secret note' : 'There is a private secret note waiting inside...'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-extrabold text-sm shadow-lg shadow-rose-500/25 transition-all hover:scale-105 inline-flex items-center gap-2"
        >
          <Heart className="w-4 h-4 fill-white" />
          <span>{isOpen ? 'Close Secret Note' : 'Open Secret Message ❤️'}</span>
          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden pt-4"
            >
              <div className="p-6 rounded-2xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-pink-950/40 border border-rose-500/30 text-rose-100 text-sm sm:text-base leading-relaxed font-serif italic relative">
                <Sparkles className="w-4 h-4 text-amber-400 absolute top-3 right-3 opacity-60" />
                <p className="whitespace-pre-line">{content}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
