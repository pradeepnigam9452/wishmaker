'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Trophy, Sparkles, Award } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';

export default function GraduationTemplate({ wish }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <ParticleCanvas type="Graduation" />

      {/* Royal Academic Navy Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-blue-950/60 via-indigo-950/20 to-transparent pointer-events-none" />

      <main className="max-w-4xl mx-auto px-4 py-16 relative z-20 space-y-16">
        
        {/* Recipient Title Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-300 text-xs font-black uppercase tracking-widest shadow-md">
            <GraduationCap className="w-4 h-4 text-amber-400" />
            <span>Honoring Graduate {wish.recipientName} 🎓</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            {wish.title}
          </h1>

          <p className="text-sm font-bold text-amber-400">
            Presented by {wish.senderName} 🏆
          </p>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-slate-900/90 border-2 border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-center"
        >
          <Award className="w-12 h-12 text-amber-400 mx-auto" />
          <p className="text-xl sm:text-2xl font-semibold leading-relaxed text-slate-100 whitespace-pre-line">
            "{wish.message}"
          </p>
        </motion.div>

        {/* Story / Timeline */}
        {wish.timeline && wish.timeline.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-white text-center">Academic Milestones 🎓</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {wish.timeline.map((t, idx) => (
                <div key={idx} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-1">
                  <span className="text-xs font-bold text-amber-400 uppercase">{t.date}</span>
                  <h4 className="text-base font-bold text-white">{t.title}</h4>
                  <p className="text-xs text-slate-300">{t.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Photos */}
        {wish.images && wish.images.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {wish.images.map((img, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 aspect-square">
                <img src={img} alt={`Graduation ${idx + 1}`} className="w-full h-full object-cover" />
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

        <div className="text-center pt-8 border-t border-slate-900 text-xs text-slate-500">
          Congratulations! ❤️ WishMakerz
        </div>
      </main>
    </div>
  );
}
