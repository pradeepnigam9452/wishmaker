'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Quote, Calendar } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';
import CountdownTimer from '@/components/CountdownTimer';

export default function RomanticTemplate({ wish }) {
  const primaryColor = wish.customColors?.primary || '#e11d48';
  const secondaryColor = wish.customColors?.secondary || '#f43f5e';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-sans">
      <ParticleCanvas type="Romantic" />

      {/* Hero Ambient Background Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-rose-950/60 via-pink-950/20 to-transparent pointer-events-none" />

      <main className="max-w-4xl mx-auto px-4 py-16 relative z-20 space-y-16">
        
        {/* Recipient Title Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold uppercase tracking-widest shadow-inner">
            <Heart className="w-3.5 h-3.5 fill-rose-400 animate-pulse" />
            <span>Dedicated To {wish.recipientName}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            {wish.title}
          </h1>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-300/80">
            From {wish.senderName} ❤️
          </p>
        </motion.div>

        {/* Personal Message Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative bg-slate-900/80 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 text-center"
        >
          <Quote className="w-10 h-10 text-rose-500/40 mx-auto" />
          <p className="text-lg sm:text-2xl font-serif leading-relaxed text-slate-100 italic whitespace-pre-line">
            "{wish.message}"
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        {/* Countdown Component if enabled */}
        {wish.countdown?.enabled && wish.countdown?.targetDate && (
          <CountdownTimer targetDate={wish.countdown.targetDate} title={wish.countdown.title} />
        )}

        {/* Photo Presentation - Romantic Polaroid Gallery */}
        {wish.images && wish.images.length > 0 && (
          <div className="space-y-8">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-bold text-white flex items-center justify-center gap-2">
                <span>Our Moments & Memories</span>
                <Sparkles className="w-5 h-5 text-amber-400" />
              </h2>
              <p className="text-xs text-slate-400">Captured with love ❤️</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wish.images.map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="bg-slate-900 border border-slate-800 p-3 pt-3 pb-8 rounded-2xl shadow-xl space-y-3 transform transition-all duration-300"
                  style={{
                    rotate: `${(idx % 3 === 0 ? -3 : idx % 3 === 1 ? 2 : -1)}deg`
                  }}
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-slate-950">
                    <img src={img} alt={`Memory ${idx + 1}`} className="w-full h-full object-cover" />
                  </div>
                  <div className="text-center">
                    <span className="text-xs font-serif italic text-rose-300">Memory #{idx + 1}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Story Mode Section */}
        {wish.story && wish.story.length > 0 && (
          <div className="space-y-10 pt-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black text-white">Our Story Mode ❤️</h2>
              <p className="text-xs text-slate-400">Walk through our unforgettable chapters</p>
            </div>

            <div className="space-y-8">
              {wish.story.map((item, idx) => (
                <motion.div
                  key={item.id || idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-slate-900/90 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
                >
                  {item.image && (
                    <div className="aspect-video md:aspect-auto bg-slate-950 overflow-hidden">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className={`p-6 sm:p-8 flex flex-col justify-center space-y-3 ${!item.image ? 'md:col-span-2' : ''}`}>
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">Chapter #{idx + 1}</span>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 leading-relaxed font-serif italic">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Memory Timeline Section */}
        {wish.timeline && wish.timeline.length > 0 && (
          <div className="space-y-8 pt-6">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-white">Memory Timeline 💍</h2>
              <p className="text-xs text-slate-400">Key milestones along our journey</p>
            </div>

            <div className="relative border-l-2 border-rose-500/40 ml-4 sm:ml-32 space-y-8 pl-6 sm:pl-8">
              {wish.timeline.map((t, idx) => (
                <motion.div
                  key={t.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative group"
                >
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-rose-500 border-4 border-slate-950 shadow-md" />
                  <div className="sm:absolute sm:-left-36 sm:top-1 text-xs font-bold text-amber-400 uppercase tracking-wider mb-1 sm:mb-0">
                    {t.date}
                  </div>
                  <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-1.5">
                    <h4 className="font-bold text-white text-base">{t.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{t.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Secret Message Envelope */}
        {wish.secretMessage?.enabled && (
          <SecretMessageCard
            title={wish.secretMessage.title}
            content={wish.secretMessage.content}
          />
        )}

        {/* Closing Footer Badge */}
        <div className="text-center pt-12 space-y-2 border-t border-slate-900">
          <p className="text-sm font-semibold text-rose-300">
            Made with all my love for {wish.recipientName} ❤️
          </p>
          <p className="text-[11px] text-slate-500 uppercase tracking-widest">
            Generated with WishMakerz
          </p>
        </div>

      </main>
    </div>
  );
}
