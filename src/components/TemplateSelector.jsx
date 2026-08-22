'use client';

import { Wand2, Heart, Cake, Gem, Users, GraduationCap, Sparkles, Check } from 'lucide-react';

export const TEMPLATES = [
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
    id: 'LoveScrapbook',
    name: 'Love Scrapbook 💖',
    icon: Heart,
    color: 'from-amber-400 via-rose-500 to-pink-500',
    description: 'Aesthetic vintage parchment collage, paper quotes, taped polaroid, kiss marks & sunflowers.',
    features: ['Scrapbook Collage', 'Paper Tape Polaroid', 'Cute Love Badges']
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
    id: 'Custom',
    name: '3D Studio Custom ✨',
    icon: Wand2,
    color: 'from-indigo-600 to-purple-600',
    description: 'Dynamic 3D glassmorphic stage, ambient light halos, tailored colors & custom typography.',
    features: ['3D Glassmorphic Stage', 'Dynamic Light Halos', 'Full Studio Styling']
  },
  {
    id: 'Minimal',
    name: 'Minimal Clean 🌟',
    icon: Sparkles,
    color: 'from-slate-600 to-slate-800',
    description: 'Sleek modern minimalist layout, clean typography, and smooth transitions.',
    features: ['Editorial Aesthetics', 'Clean Lines', 'Subtle Fade Effects']
  }
];

export default function TemplateSelector({ selectedTemplate, onSelect }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span>Choose Celebration Template</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Each template offers unique visual aesthetics, animations, typography, and card designs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {TEMPLATES.map((tmpl) => {
          const Icon = tmpl.icon;
          const isSelected = selectedTemplate === tmpl.id;

          return (
            <button
              key={tmpl.id}
              type="button"
              onClick={() => onSelect(tmpl.id)}
              className={`relative text-left p-4 rounded-2xl border transition-all cursor-pointer overflow-hidden ${
                isSelected
                  ? 'bg-rose-50/50 border-rose-500 ring-2 ring-rose-500/30 shadow-md scale-[1.01]'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-2xs'
              }`}
            >
              {/* Header Gradient */}
              <div className={`h-1.5 w-full absolute top-0 left-0 bg-gradient-to-r ${tmpl.color}`} />

              <div className="flex items-center justify-between mb-2.5 pt-1">
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${tmpl.color} flex items-center justify-center text-white shadow-xs`}>
                  <Icon className="w-4 h-4" />
                </div>
                {isSelected && (
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </span>
                )}
              </div>

              <h4 className="font-bold text-slate-900 text-sm mb-1">{tmpl.name}</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-3">{tmpl.description}</p>

              <div className="flex flex-wrap gap-1">
                {tmpl.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200"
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
