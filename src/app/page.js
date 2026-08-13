'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Sparkles, 
  Gift, 
  Music, 
  Lock, 
  Clock, 
  BookOpen, 
  Share2, 
  ArrowRight, 
  CheckCircle2, 
  Cake, 
  Gem, 
  Users, 
  GraduationCap 
} from 'lucide-react';
import { OCCASIONS } from '@/components/OccasionSelector';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 overflow-hidden relative">
      
      {/* Background Decorative Glow Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-gradient-to-tr from-rose-600/20 via-pink-600/20 to-amber-500/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-96 right-0 w-[400px] h-[400px] bg-indigo-600/10 blur-[100px] pointer-events-none rounded-full" />

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 max-w-4xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider shadow-xl shadow-rose-500/10 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Digital Celebration Experience Creator</span>
          </div>

          {/* Hero Main Heading */}
          <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-white leading-tight sm:leading-none">
            Make Every Wish A <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">Memory ❤️</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-2xl text-slate-300 font-light max-w-2xl mx-auto leading-relaxed">
            Create a beautiful digital surprise for the people who mean the most to you.
          </p>

          {/* Primary & Secondary Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/create"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-extrabold text-lg shadow-xl shadow-rose-500/30 hover:shadow-rose-500/50 hover:scale-105 transition-all flex items-center justify-center gap-2 group"
            >
              <Sparkles className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>✨ Create Your Wish</span>
            </Link>

            <Link
              href="/examples"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white font-bold text-base transition-all flex items-center justify-center gap-2"
            >
              <Gift className="w-5 h-5 text-pink-400" />
              <span>Explore Examples</span>
            </Link>
          </div>
        </motion.div>

        {/* Visually Attractive Animated Wish Card Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-16 max-w-3xl mx-auto relative group"
        >
          {/* Card Border Glow */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 opacity-30 group-hover:opacity-50 blur-xl transition duration-500" />

          <div className="relative rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-2xl text-left space-y-6 overflow-hidden">
            {/* Header row */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 font-bold">
                  P
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Pradeep ➔ Priya</h4>
                  <span className="text-[11px] text-slate-400">Happy Anniversary ❤️</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-1">
                <Heart className="w-3 h-3 fill-rose-400" /> Romantic Template
              </span>
            </div>

            {/* Mock Surprise Quote */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-2">
              <p className="text-base sm:text-lg font-serif italic text-rose-100">
                "Every single moment with you is a memory I want to keep forever..."
              </p>
              <div className="flex justify-center gap-2 pt-1 text-xs text-amber-400">
                <span>🎵 Playing: Romantic Acoustic Guitar</span>
              </div>
            </div>

            {/* Mock Photos */}
            <div className="grid grid-cols-3 gap-3">
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800 transform -rotate-2 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80"
                  alt="Preview 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800 transform rotate-1 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=400&q=80"
                  alt="Preview 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-square rounded-xl overflow-hidden bg-slate-950 border border-slate-800 transform -rotate-1 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
                  alt="Preview 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Live Interactive Teaser Bar */}
            <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
              <span>🎁 Interactive Surprise Reveal Active</span>
              <span className="text-rose-400 font-semibold flex items-center gap-1">
                Try Live Creation <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Occasions Showcase Section */}
      <section className="py-16 bg-slate-900/40 border-y border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-extrabold text-white">Celebrate Every Milestone</h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Select an occasion and WishMakerz automatically applies tailored color palettes, default templates, and background particle effects.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
            {OCCASIONS.map((occ) => {
              const Icon = occ.icon;
              return (
                <Link
                  key={occ.id}
                  href={`/create?occasion=${occ.id}`}
                  className="group p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-rose-500/50 hover:bg-slate-800/80 transition-all text-left space-y-3 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${occ.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-lg">{occ.emoji}</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-rose-400 transition-colors">
                      {occ.label}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {occ.animationStyle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Why WishMakerz Feels Like A Gift</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Designed To Be An Emotional Experience
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl mx-auto">
            Not just a static webpage, but an interactive journey filled with music, motion, and memories.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: BookOpen,
              color: 'text-rose-400',
              title: 'Story Mode Editor',
              desc: 'Guide your recipient through sequential chapters of your relationship, complete with photos, titles, and personal memories.'
            },
            {
              icon: Gift,
              color: 'text-pink-400',
              title: 'Surprise Reveal Box',
              desc: 'Recipient is presented with a floating wrapped gift or envelope. Tapping starts a 3.. 2.. 1.. countdown with confetti explosions!'
            },
            {
              icon: Music,
              color: 'text-amber-400',
              title: 'Floating Sound Track',
              desc: 'Upload custom MP3 audio or choose curated acoustic tracks with a non-intrusive floating vinyl player.'
            },
            {
              icon: Clock,
              color: 'text-blue-400',
              title: 'Memory Timeline',
              desc: 'Chart out key dates, milestone years, and cherished memories on an elegant visual vertical timeline.'
            },
            {
              icon: Lock,
              color: 'text-indigo-400',
              title: 'Password Security & Secret Note',
              desc: 'Keep private wishes locked behind bcrypt password protection, and include unfoldable secret envelope notes.'
            },
            {
              icon: Share2,
              color: 'text-emerald-400',
              title: 'Instant QR & WhatsApp Share',
              desc: 'Generate unique short URLs, formatted WhatsApp surprise messages, and downloadable QR code image cards.'
            }
          ].map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 hover:border-slate-700 transition-all hover:scale-[1.02]"
              >
                <div className={`w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center ${feat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="relative rounded-3xl bg-gradient-to-r from-rose-900/60 via-pink-900/60 to-purple-900/60 border border-rose-500/30 p-10 sm:p-16 text-center space-y-6 shadow-2xl overflow-hidden">
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Ready To Surprise Someone Special? ❤️
            </h2>
            <p className="text-slate-200 text-sm sm:text-base">
              It takes less than 2 minutes to create a digital memory they will keep forever.
            </p>
            <div className="pt-2">
              <Link
                href="/create"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-slate-950 font-black text-lg shadow-2xl hover:bg-slate-100 hover:scale-105 transition-all gap-2"
              >
                <Sparkles className="w-5 h-5 text-rose-600" />
                <span>Create Your Digital Surprise ✨</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
