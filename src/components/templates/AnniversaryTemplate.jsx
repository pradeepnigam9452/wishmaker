'use client';

import { motion } from 'framer-motion';
import { Gem, Sparkles, Quote, Calendar } from 'lucide-react';
import ParticleCanvas from '@/components/ParticleCanvas';
import SecretMessageCard from '@/components/SecretMessageCard';
import CountdownTimer from '@/components/CountdownTimer';

export default function AnniversaryTemplate({ wish }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-hidden font-serif">
      <ParticleCanvas type="Anniversary" />

      {/* Gold Ambient Glow */}
      <div className="absolute top-0 inset-x-0 h-96 bg-gradient-to-b from-amber-950/40 via-rose-950/20 to-transparent pointer-events-none" />

      <main className="max-w-4xl mx-auto px-4 py-16 relative z-20 space-y-16">
        
        {/* Recipient Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Gem className="w-4 h-4 text-amber-400" />
            <span>Celebrating {wish.recipientName} & {wish.senderName}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-amber-100 tracking-tight leading-tight">
            {wish.title}
          </h1>

          <p className="text-sm font-sans uppercase tracking-widest text-amber-400">
            A Celebration of Endless Love ❤️
          </p>
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-slate-900/90 border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6 text-center"
        >
          <Quote className="w-10 h-10 text-amber-500/40 mx-auto" />
          <p className="text-xl sm:text-2xl italic leading-relaxed text-amber-50 whitespace-pre-line">
            "{wish.message}"
          </p>
        </motion.div>

        {/* Countdown */}
        {wish.countdown?.enabled && wish.countdown?.targetDate && (
          <CountdownTimer targetDate={wish.countdown.targetDate} title={wish.countdown.title} />
        )}

        {/* Memory Timeline Centerpiece */}
        {wish.timeline && wish.timeline.length > 0 && (
          <div className="space-y-8 pt-4">
            <div className="text-center space-y-1">
              <h2 className="text-3xl font-black text-amber-200 font-serif">Memory Timeline 💍</h2>
              <p className="text-xs text-amber-400/80 font-sans">Our journey through the years</p>
            </div>

            <div className="relative border-l-2 border-amber-500/40 ml-4 sm:ml-32 space-y-8 pl-6 sm:pl-8">
              {wish.timeline.map((t, idx) => (
                <motion.div
                  key={t.id || idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full bg-amber-400 border-4 border-slate-950 shadow-md" />
                  <div className="sm:absolute sm:-left-36 sm:top-1 text-xs font-bold text-amber-300 font-sans uppercase tracking-wider mb-1 sm:mb-0">
                    {t.date}
                  </div>
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-1.5">
                    <h4 className="font-bold text-white text-lg">{t.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{t.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Photos */}
        {wish.images && wish.images.length > 0 && (
          <div className="space-y-8">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-black text-amber-100">Cherished Photos 📸</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wish.images.map((img, idx) => (
                <div key={idx} className="rounded-2xl overflow-hidden border border-amber-500/20 bg-slate-900 shadow-xl aspect-square">
                  <img src={img} alt={`Anniversary ${idx + 1}`} className="w-full h-full object-cover" />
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

        <div className="text-center pt-8 border-t border-slate-900 text-xs font-sans text-amber-500/60">
          Happy Anniversary ❤️ WishMakerz
        </div>
      </main>
    </div>
  );
}
