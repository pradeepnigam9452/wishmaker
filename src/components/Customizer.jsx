'use client';

import { Palette, Sparkles, Sliders, Type, CircleDot } from 'lucide-react';

export const QUICK_PALETTES = [
  {
    name: 'Romantic Rose ❤️',
    primary: '#e11d48',
    secondary: '#f43f5e',
    bgStyle: 'gradient-rose',
    font: 'sans',
    buttonStyle: 'rounded-full'
  },
  {
    name: 'Gold Luxury 💍',
    primary: '#d97706',
    secondary: '#f59e0b',
    bgStyle: 'gradient-gold',
    font: 'serif',
    buttonStyle: 'rounded-full'
  },
  {
    name: 'Neon Party 🎂',
    primary: '#ec4899',
    secondary: '#8b5cf6',
    bgStyle: 'gradient-party',
    font: 'sans',
    buttonStyle: 'rounded-xl'
  },
  {
    name: 'Academic Royal 🎓',
    primary: '#1e3a8a',
    secondary: '#eab308',
    bgStyle: 'gradient-academic',
    font: 'serif',
    buttonStyle: 'rounded-md'
  },
  {
    name: 'Midnight Sleek ✨',
    primary: '#6366f1',
    secondary: '#38bdf8',
    bgStyle: 'dark-minimal',
    font: 'mono',
    buttonStyle: 'rounded-xl'
  }
];

export default function Customizer({ customColors = {}, onChange }) {
  const updateField = (field, val) => {
    onChange({ ...customColors, [field]: val });
  };

  const applyPalette = (palette) => {
    onChange({
      primary: palette.primary,
      secondary: palette.secondary,
      bgStyle: palette.bgStyle,
      font: palette.font,
      buttonStyle: palette.buttonStyle
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Appearance & Styling</span>
          <span className="text-xs font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">Step 8</span>
        </h3>
        <p className="text-sm text-slate-400">
          Personalize colors, background gradients, typography, and button shapes.
        </p>
      </div>

      {/* Quick Customize */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Quick Preset Palettes</span>
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {QUICK_PALETTES.map((pal, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPalette(pal)}
              className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 text-left transition-all hover:scale-105"
            >
              <div className="flex items-center gap-1.5 mb-2">
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: pal.primary }} />
                <span className="w-4 h-4 rounded-full" style={{ backgroundColor: pal.secondary }} />
              </div>
              <span className="text-xs font-bold text-white block truncate">{pal.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Customize */}
      <div className="p-5 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 text-rose-400" />
          <span>Fine-Tune Customization</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Colors */}
          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-300">Primary Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={customColors.primary || '#e11d48'}
                onChange={(e) => updateField('primary', e.target.value)}
                className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={customColors.primary || '#e11d48'}
                onChange={(e) => updateField('primary', e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-mono w-28"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-slate-300">Secondary Accent Color</label>
            <div className="flex items-center gap-2">
              <input
                type="color"
                value={customColors.secondary || '#f43f5e'}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={customColors.secondary || '#f43f5e'}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-mono w-28"
              />
            </div>
          </div>
        </div>

        {/* Font Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-slate-400" /> Font Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'sans', label: 'Modern Sans' },
              { id: 'serif', label: 'Elegant Serif' },
              { id: 'mono', label: 'Clean Mono' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => updateField('font', f.id)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  (customColors.font || 'sans') === f.id
                    ? 'bg-rose-500/20 border-rose-500 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Button Style */}
        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate-300 flex items-center gap-1.5">
            <CircleDot className="w-3.5 h-3.5 text-slate-400" /> Button Corner Shape
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'rounded-full', label: 'Pill (Full)' },
              { id: 'rounded-xl', label: 'Rounded XL' },
              { id: 'rounded-md', label: 'Sharp MD' }
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updateField('buttonStyle', b.id)}
                className={`py-2 rounded-xl text-xs font-medium border transition-all ${
                  (customColors.buttonStyle || 'rounded-full') === b.id
                    ? 'bg-rose-500/20 border-rose-500 text-white'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
