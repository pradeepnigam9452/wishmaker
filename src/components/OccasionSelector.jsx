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
  Wand2,
  Check
} from 'lucide-react';

export const OCCASIONS = [
  {
    id: 'Birthday',
    label: 'Birthday',
    emoji: '🎂',
    icon: Cake,
    color: 'from-pink-500 to-rose-500',
    border: 'border-pink-500/30',
    defaultTemplate: 'Birthday',
    defaultTitle: 'Happy Birthday! 🎂🎉',
    defaultMessage: 'Wishing you a day filled with laughter, joy, and all the sweet moments you deserve!',
    animationStyle: 'Balloons & Confetti'
  },
  {
    id: 'Love',
    label: 'Love',
    emoji: '❤️',
    icon: Heart,
    color: 'from-rose-600 to-red-500',
    border: 'border-rose-500/30',
    defaultTemplate: 'LoveScrapbook',
    defaultTitle: 'You Are My Everything ❤️',
    defaultMessage: 'In a world full of billions of people, my heart will always choose you.',
    animationStyle: 'Hearts & Scrapbook'
  },
  {
    id: 'Anniversary',
    label: 'Anniversary',
    emoji: '💍',
    icon: Gem,
    color: 'from-amber-500 to-yellow-600',
    border: 'border-amber-500/30',
    defaultTemplate: 'Anniversary',
    defaultTitle: 'Happy Anniversary ❤️',
    defaultMessage: 'Every single moment with you is a memory I want to keep forever.',
    animationStyle: 'Golden Glow & Timeline'
  },
  {
    id: 'Proposal',
    label: 'Proposal',
    emoji: '💐',
    icon: Flower2,
    color: 'from-fuchsia-600 to-pink-500',
    border: 'border-fuchsia-500/30',
    defaultTemplate: 'Romantic',
    defaultTitle: 'Will You Marry Me? 💍❤️',
    defaultMessage: 'I want to write every chapter of the rest of my life right beside you.',
    animationStyle: 'Rose Petals & Glow'
  },
  {
    id: 'Friendship',
    label: 'Friendship',
    emoji: '👫',
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
    border: 'border-emerald-500/30',
    defaultTemplate: 'Friendship',
    defaultTitle: 'Best Friends Forever! 👫✨',
    defaultMessage: 'Life is so much better with a friend like you around. Cheers to us!',
    animationStyle: 'Playful Stickers & Grid'
  },
  {
    id: 'Graduation',
    label: 'Graduation',
    emoji: '🎓',
    icon: GraduationCap,
    color: 'from-blue-600 to-indigo-600',
    border: 'border-blue-500/30',
    defaultTemplate: 'Graduation',
    defaultTitle: 'Congratulations Graduate! 🎓✨',
    defaultMessage: 'So proud of your dedication and hard work. The future is yours to conquer!',
    animationStyle: 'Confetti & Stars'
  },
  {
    id: 'Congratulations',
    label: 'Congratulations',
    emoji: '🎉',
    icon: PartyPopper,
    color: 'from-violet-600 to-purple-500',
    border: 'border-violet-500/30',
    defaultTemplate: 'Birthday',
    defaultTitle: 'Huge Congratulations! 🎉',
    defaultMessage: 'Celebrating your milestone success! You earned every bit of this moment.',
    animationStyle: 'Sparkles & Streamers'
  },
  {
    id: 'Valentines',
    label: "Valentine's Day",
    emoji: '🌹',
    icon: Flower2,
    color: 'from-red-600 to-pink-600',
    border: 'border-red-500/30',
    defaultTemplate: 'LoveScrapbook',
    defaultTitle: "Happy Valentine's Day 💕",
    defaultMessage: 'You make every day feel like Valentine’s Day. Forever yours.',
    animationStyle: 'Cupid Hearts & Roses'
  },
  {
    id: 'Custom',
    label: 'Custom Theme',
    emoji: '✨',
    icon: Wand2,
    color: 'from-indigo-600 to-purple-600',
    border: 'border-indigo-500/30',
    defaultTemplate: 'Custom',
    defaultTitle: 'A Special Wish For You ✨',
    defaultMessage: 'Created with love and care for someone truly extraordinary.',
    animationStyle: 'Custom 3D Studio'
  }
];

export default function OccasionSelector({ selectedOccasion, onSelect }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <span>Choose Your Occasion</span>
          <span className="text-sm font-normal text-slate-500">(Select to set auto-theme)</span>
        </h3>
        <p className="text-xs text-slate-500">
          Selecting an occasion will automatically apply tailored colors, templates, and suggested messages.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                  ? `bg-white ${occ.border} ring-2 ring-rose-500 shadow-md scale-[1.01]`
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 shadow-xs'
              }`}
            >
              {/* Subtle accent bar */}
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${occ.color} opacity-${
                  isSelected ? '100' : '40 group-hover:opacity-100'
                } transition-opacity`}
              />

              <div className="flex items-center gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center bg-gradient-to-br ${occ.color} text-white shadow-md shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>

                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5 truncate">
                    <span className="truncate">{occ.label}</span>
                    <span className="text-sm shrink-0">{occ.emoji}</span>
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                    {occ.animationStyle}
                  </p>
                </div>
              </div>

              {isSelected && (
                <div className="absolute top-2.5 right-2.5">
                  <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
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
