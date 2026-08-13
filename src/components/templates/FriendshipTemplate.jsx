'use client';

import { motion } from 'framer-motion';
import { Users, Smile, Sparkles, Heart } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';

export default function FriendshipTemplate({ wish }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <ParticleCanvas type="Friendship" />

      {/* Ambient Teal/Emerald Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-teal-950/40 via-emerald-950/20 to-transparent pointer-events-none" />

      <main className="max-w-4xl mx-auto px-4 py-16 relative z-20 space-y-16">
        
        {/* Recipient Title Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-widest">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>Best Friends Tribute 👫</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            {wish.title}
          </h1>

          <p className="text-sm font-bold text-slate-300">
            For <span className="text-emerald-400">{wish.recipientName}</span> from <span className="text-teal-300">{wish.senderName}</span> ✨
          </p>
        </motion.div>

        {/* Personal Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-slate-900/90 border-2 border-emerald-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 text-center"
        >
          <Smile className="w-10 h-10 text-emerald-400 mx-auto" />
          <p className="text-lg sm:text-2xl font-bold leading-relaxed text-slate-100 whitespace-pre-line">
            "{wish.message}"
          </p>
        </motion.div>

        {/* Photo Gallery Grid */}
        {wish.images && wish.images.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-white text-center">Friendship Memories 📸</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wish.images.map((img, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-xl aspect-square">
                  <img src={img} alt={`Friendship memory ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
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
          Created with ❤️ on WishMakerz
        </div>
      </main>
    </div>
  );
}
