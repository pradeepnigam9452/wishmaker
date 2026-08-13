'use client';

import { motion } from 'framer-motion';
import { Sparkles, Quote } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';

export default function MinimalTemplate({ wish }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <ParticleCanvas type="Minimal" />

      <main className="max-w-3xl mx-auto px-4 py-20 relative z-20 space-y-16">
        
        {/* Recipient Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-3"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
            For {wish.recipientName}
          </span>

          <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
            {wish.title}
          </h1>

          <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
            From {wish.senderName}
          </p>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 sm:p-12 shadow-xl space-y-6 text-center"
        >
          <p className="text-lg sm:text-xl font-light leading-relaxed text-slate-200 whitespace-pre-line">
            "{wish.message}"
          </p>
        </motion.div>

        {/* Photos */}
        {wish.images && wish.images.length > 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wish.images.map((img, idx) => (
                <div key={idx} className="rounded-xl overflow-hidden border border-slate-800 bg-slate-900 aspect-video">
                  <img src={img} alt={`Photo ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Story */}
        {wish.story && wish.story.length > 0 && (
          <div className="space-y-6">
            {wish.story.map((s, idx) => (
              <div key={idx} className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-2">
                <span className="text-[10px] font-mono uppercase text-slate-400">#{idx + 1}</span>
                <h4 className="text-base font-medium text-white">{s.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Secret Message */}
        {wish.secretMessage?.enabled && (
          <SecretMessageCard
            title={wish.secretMessage.title}
            content={wish.secretMessage.content}
          />
        )}

        <div className="text-center pt-12 border-t border-slate-900 text-[10px] font-mono text-slate-600 uppercase tracking-widest">
          WishMakerz Digital Experience
        </div>
      </main>
    </div>
  );
}
