'use client';

import { Wand2, Heart, Cake, Gem, Users, GraduationCap, Sparkles, Check } from 'lucide-react';

export const TEMPLATES = [
  {
    id: 'Custom',
    name: '3D Studio Custom 🔥',
    icon: Wand2,
    color: 'from-amber-400 via-rose-500 to-indigo-500',
    description: 'Dynamic 3D glassmorphic stage, custom ambient light halos, tailored colors & custom typography.',
    features: ['3D Glassmorphic Stage', 'Dynamic Light Halos', 'Full Studio Styling']
  },
  {
    id: 'LoveScrapbook',
    name: 'Love Scrapbook 💖',
    icon: Heart,
    color: 'from-amber-400 via-rose-500 to-pink-500',
    description: 'Aesthetic vintage parchment collage, paper quotes, taped polaroid, kiss marks & sunflowers.',
    features: ['Scrapbook Collage', 'Paper Tape Polaroid', 'Cute Love Badges']
  },
  {
    id: 'Romantic',
    name: 'Romantic ❤️',
    icon: Heart,
    color: 'from-rose-500 to-pink-600',
    description: 'Floating hearts, soft romantic typography, rose polaroid cards, and warm glow.',
    features: ['Floating Hearts', 'Polaroid Frame', 'Rose Palette']
  },
  {
    id: 'Birthday',
    name: 'Birthday 🎂',
    icon: Cake,
    color: 'from-pink-500 via-purple-500 to-amber-500',
    description: 'Festive balloons, celebratory confetti bursts, bright party colors & playful fonts.',
    features: ['Party Balloons', 'Confetti Bursts', 'Bright Vibrant Colors']
  },
  {
    id: 'Anniversary',
    name: 'Anniversary 💍',
    icon: Gem,
    color: 'from-amber-500 to-rose-600',
    description: 'Luxury gold & rose visual style, elegant serif typography, and memory timeline.',
    features: ['Gold Luxury Glow', 'Timeline Centerpiece', 'Serif Elegance']
  },
  {
    id: 'Friendship',
    name: 'Friendship 👫',
    icon: Users,
    color: 'from-emerald-500 via-teal-500 to-cyan-500',
    description: 'Playful animations, sticker-style badges, fun transitions, and bright photo gallery.',
    features: ['Sticker Badges', 'Masonry Grid', 'Playful Vibes']
  },
  {
    id: 'Graduation',
    name: 'Graduation 🎓',
    icon: GraduationCap,
    color: 'from-blue-600 via-indigo-600 to-amber-500',
    description: 'Royal academic navy & gold theme, trophy stars, confetti, and achievement cards.',
    features: ['Academic Honor Theme', 'Confetti Cannon', 'Milestone Showcase']
  },
  {
    id: 'Minimal',
    name: 'Minimal ✨',
    icon: Sparkles,
    color: 'from-slate-700 to-slate-900',
    description: 'Sleek dark/light minimalist layout, modern editorial typography, and smooth transitions.',
    features: ['Editorial Aesthetics', 'Clean Lines', 'Subtle Fade Effects']
  }
];

export default function TemplateSelector({ selectedTemplate, onSelect }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Choose Celebration Template</span>
          <span className="text-xs font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">Step 5</span>
        </h3>
        <p className="text-sm text-slate-400">
          Each template offers unique visual aesthetics, particle effects, typography, and photo cards.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEMPLATES.map((tmpl) => {
          const Icon = tmpl.icon;
          const isSelected = selectedTemplate === tmpl.id;

          return (
            <button
              key={tmpl.id}
              type="button"
              onClick={() => onSelect(tmpl.id)}
              className={`relative text-left p-5 rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-slate-800/90 border-rose-500 ring-2 ring-rose-500 shadow-xl shadow-rose-500/10 scale-[1.02]'
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              {/* Header Gradient */}
              <div className={`h-2 w-full absolute top-0 left-0 bg-gradient-to-r ${tmpl.color}`} />

              <div className="flex items-center justify-between mb-3 pt-1">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${tmpl.color} flex items-center justify-center text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                {isSelected && (
                  <span className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </span>
                )}
              </div>

              <h4 className="font-bold text-white text-base mb-1">{tmpl.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">{tmpl.description}</p>

              <div className="flex flex-wrap gap-1.5">
                {tmpl.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700/50"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
