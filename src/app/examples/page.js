'use client';

import { useState } from 'react';
import Link from 'next/link';
import { sampleWishes } from '@/lib/sampleWishes';
import { Gift, Sparkles, ArrowRight, Eye, Heart, Cake, Gem, GraduationCap } from 'lucide-react';

export default function ExamplesPage() {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const categories = ['All', 'Anniversary', 'Birthday', 'Graduation', 'Love', 'Friendship'];

  const filtered = selectedFilter === 'All'
    ? sampleWishes
    : sampleWishes.filter(w => w.occasion.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-300 text-xs font-semibold uppercase tracking-widest">
            <Gift className="w-4 h-4 text-pink-400" />
            <span>Interactive Inspiration Gallery</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            Explore Example <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">Wishes ❤️</span>
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            See how WishMakerz transforms simple personal messages into magical digital surprises for birthdays, anniversaries, graduations, and love confessions.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                selectedFilter === cat
                  ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/25 scale-105'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Example Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((sample) => (
            <div
              key={sample.slug}
              className="group bg-slate-900/80 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:border-slate-700 transition-all hover:scale-[1.02] flex flex-col justify-between"
            >
              <div>
                {/* Image Cover */}
                <div className="aspect-video bg-slate-950 relative overflow-hidden">
                  <img
                    src={sample.images?.[0] || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80'}
                    alt={sample.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-rose-300 text-xs font-bold">
                    {sample.occasion}
                  </div>
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-slate-800 text-amber-300 text-[10px] font-mono">
                    {sample.template} Template
                  </div>
                </div>

                {/* Body Details */}
                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="font-semibold text-slate-300">{sample.senderName}</span>
                    <span>➔</span>
                    <span className="font-semibold text-rose-400">{sample.recipientName}</span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors">
                    {sample.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                    "{sample.message}"
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-0 grid grid-cols-2 gap-3">
                <Link
                  href={`/wish/${sample.slug}`}
                  className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Example</span>
                </Link>

                <Link
                  href={`/create?occasion=${sample.occasion}`}
                  className="py-2.5 px-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs shadow-md shadow-rose-500/20 transition-all flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Create Similar</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center pt-10">
          <Link
            href="/create"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-extrabold text-base shadow-xl shadow-rose-500/30 hover:scale-105 transition-all"
          >
            <span>✨ Design Your Custom Surprise Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
