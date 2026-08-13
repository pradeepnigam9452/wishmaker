'use client';

import { 
  Cake, 
  Heart, 
  Sparkles, 
  Gem, 
  Flower2, 
  Users, 
  GraduationCap, 
  PartyPopper, 
  Wand2 
} from 'lucide-react';

export const OCCASIONS = [
  {
    id: 'Birthday',
    label: 'Birthday',
    emoji: '🎂',
    icon: Cake,
    color: 'from-pink-500 to-rose-500',
    border: 'border-pink-500/30',
    bg: 'bg-pink-500/10',
    defaultTemplate: 'Birthday',
    defaultTitle: 'Happy Birthday! 🎂🎉',
    defaultMessage: 'Wishing you a day filled with laughter, joy, and all the sweet moments you deserve!',
    animationStyle: 'Floating Balloons & Confetti'
  },
  {
    id: 'Love',
    label: 'Love',
    emoji: '❤️',
    icon: Heart,
    color: 'from-rose-600 to-red-500',
    border: 'border-rose-500/30',
    bg: 'bg-rose-500/10',
    defaultTemplate: 'LoveScrapbook',
    defaultTitle: 'You Are My Everything ❤️',
    defaultMessage: 'In a world full of billions of people, my heart will always choose you.',
    animationStyle: 'Floating Hearts & Soft Particles'
  },
  {
    id: 'Anniversary',
    label: 'Anniversary',
    emoji: '💍',
    icon: Gem,
    color: 'from-amber-500 to-yellow-600',
    border: 'border-amber-500/30',
    bg: 'bg-amber-500/10',
    defaultTemplate: 'Anniversary',
    defaultTitle: 'Happy Anniversary ❤️',
    defaultMessage: 'Every single moment with you is a memory I want to keep forever.',
    animationStyle: 'Golden Glow & Memory Timeline'
  },
  {
    id: 'Proposal',
    label: 'Proposal',
    emoji: '💐',
    icon: Flower2,
    color: 'from-fuchsia-600 to-pink-500',
    border: 'border-fuchsia-500/30',
    bg: 'bg-fuchsia-500/10',
    defaultTemplate: 'Romantic',
    defaultTitle: 'Will You Marry Me? 💍❤️',
    defaultMessage: 'I want to write every chapter of the rest of my life right beside you.',
    animationStyle: 'Rose Petals & Diamond Glow'
  },
  {
    id: 'Friendship',
    label: 'Friendship',
    emoji: '👫',
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
    border: 'border-emerald-500/30',
    bg: 'bg-emerald-500/10',
    defaultTemplate: 'Friendship',
    defaultTitle: 'Best Friends Forever! 👫✨',
    defaultMessage: 'Life is so much better with a friend like you around. Cheers to us!',
    animationStyle: 'Playful Stickers & Bright Grid'
  },
  {
    id: 'Graduation',
    label: 'Graduation',
    emoji: '🎓',
    icon: GraduationCap,
    color: 'from-blue-600 to-indigo-600',
    border: 'border-blue-500/30',
    bg: 'bg-blue-500/10',
    defaultTemplate: 'Graduation',
    defaultTitle: 'Congratulations Graduate! 🎓✨',
    defaultMessage: 'So proud of your dedication and hard work. The future is yours to conquer!',
    animationStyle: 'Confetti Explosions & Trophy Stars'
  },
  {
    id: 'Congratulations',
    label: 'Congratulations',
    emoji: '🎉',
    icon: PartyPopper,
    color: 'from-violet-600 to-purple-500',
    border: 'border-violet-500/30',
    bg: 'bg-violet-500/10',
    defaultTemplate: 'Birthday',
    defaultTitle: 'Huge Congratulations! 🎉',
    defaultMessage: 'Celebrating your milestone success! You earned every bit of this moment.',
    animationStyle: 'Sparkles & Party Streamers'
  },
  {
    id: 'Valentines',
    label: "Valentine's Day",
    emoji: '🌹',
    icon: Flower2,
    color: 'from-red-600 to-pink-600',
    border: 'border-red-500/30',
    bg: 'bg-red-500/10',
    defaultTemplate: 'Romantic',
    defaultTitle: "Happy Valentine's Day 💕",
    defaultMessage: 'You make every day feel like Valentine’s Day. Forever yours.',
    animationStyle: 'Rising Cupid Hearts & Soft Roses'
  },
  {
    id: 'Custom',
    label: 'Custom',
    emoji: '✨',
    icon: Wand2,
    color: 'from-slate-600 to-slate-800',
    border: 'border-slate-500/30',
    bg: 'bg-slate-500/10',
    defaultTemplate: 'Minimal',
    defaultTitle: 'A Special Wish For You ✨',
    defaultMessage: 'Created with love and care for someone truly extraordinary.',
    animationStyle: 'Customizable Dynamics'
  }
];

export default function OccasionSelector({ selectedOccasion, onSelect }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Choose Your Occasion</span>
          <span className="text-sm font-normal text-slate-400">(Select to set auto-theme)</span>
        </h3>
        <p className="text-sm text-slate-400">
          Selecting an occasion will automatically apply tailored colors, templates, and suggested messages.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3">
        {OCCASIONS.map((occ) => {
          const Icon = occ.icon;
          const isSelected = selectedOccasion === occ.id;

          return (
            <button
              key={occ.id}
              type="button"
              onClick={() => onSelect(occ)}
              className={`relative group text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer overflow-hidden ${
                isSelected
                  ? `bg-slate-800/90 ${occ.border} ring-2 ring-rose-500 shadow-xl shadow-rose-500/10 scale-[1.02]`
                  : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-800/40'
              }`}
            >
              {/* Subtle top glow */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${occ.color} opacity-${
                  isSelected ? '100' : '40 group-hover:opacity-100'
                } transition-opacity`}
              />

              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl bg-gradient-to-br ${occ.color} text-white shadow-md group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-base flex items-center gap-1.5">
                    <span>{occ.label}</span>
                    <span className="text-sm">{occ.emoji}</span>
                  </h4>
                  <p className="text-[11px] text-slate-400 font-medium">
                    {occ.animationStyle}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="absolute top-2 right-2">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
