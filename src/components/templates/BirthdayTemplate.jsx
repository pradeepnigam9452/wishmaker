'use client';

import { motion } from 'framer-motion';
import { Cake, PartyPopper, Sparkles, Gift } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';
import CountdownTimer from '@/components/CountdownTimer';

export default function BirthdayTemplate({ wish }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <ParticleCanvas type="Birthday" />

      {/* Hero Ambient Background Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-pink-900/40 via-purple-950/20 to-transparent pointer-events-none" />

      <main className="max-w-4xl mx-auto px-4 py-16 relative z-20 space-y-16">
        
        {/* Recipient Title Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-500/40 text-pink-300 text-xs font-black uppercase tracking-widest shadow-lg">
            <Cake className="w-4 h-4 text-pink-400" />
            <span>It's {wish.recipientName}'s Special Day! 🎂</span>
          </div>

          <h1 className="text-4xl sm:text-7xl font-black tracking-tight bg-gradient-to-r from-pink-400 via-purple-300 to-amber-300 bg-clip-text text-transparent leading-tight drop-shadow-2xl">
            {wish.title}
          </h1>

          <p className="text-sm sm:text-base font-bold text-slate-300">
            Sent with extra love & party cheer by <span className="text-pink-400">{wish.senderName}</span> 🎉
          </p>
        </motion.div>

        {/* Personal Message Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-slate-900/90 border-2 border-pink-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 text-center"
        >
          <PartyPopper className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
          <p className="text-lg sm:text-2xl font-bold leading-relaxed text-slate-100 whitespace-pre-line">
            "{wish.message}"
          </p>
        </motion.div>

        {/* Countdown Component if enabled */}
        {wish.countdown?.enabled && wish.countdown?.targetDate && (
          <CountdownTimer targetDate={wish.countdown.targetDate} title={wish.countdown.title} />
        )}

        {/* Photo Gallery Grid */}
        {wish.images && wish.images.length > 0 && (
          <div className="space-y-8">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-white flex items-center justify-center gap-2">
                <span>Party Gallery 📸</span>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wish.images.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-xl aspect-square"
                >
                  <img src={img} alt={`Birthday photo ${idx + 1}`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Story Mode */}
        {wish.story && wish.story.length > 0 && (
          <div className="space-y-8 pt-4">
            <div className="text-center space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Birthday Stories 🥳</h2>
            </div>

            <div className="space-y-6">
              {wish.story.map((item, idx) => (
                <div key={item.id || idx} className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row gap-6 items-center">
                  {item.image && (
                    <div className="w-full md:w-48 aspect-video md:aspect-square rounded-2xl overflow-hidden bg-slate-950 shrink-0">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="space-y-2">
                    <span className="text-xs font-extrabold text-pink-400 uppercase tracking-widest">Memory #{idx + 1}</span>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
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

        {/* Footer */}
        <div className="text-center pt-8 border-t border-slate-900 text-xs text-slate-500">
          Created with ❤️ on WishMakerz
        </div>
      </main>
    </div>
  );
}
