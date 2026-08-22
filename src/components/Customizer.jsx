'use client';

import { Palette, Sparkles, Check, Sliders, Type, CircleDot, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

export const QUICK_PALETTES = [
  {
    id: 'rose-blush',
    name: 'Rose Blush ❤️',
    primary: '#e11d48',
    secondary: '#f43f5e',
    bgStyle: 'gradient-rose',
    font: 'sans',
    buttonStyle: 'rounded-full',
    glow: '#e11d4840'
  },
  {
    id: 'warm-amber',
    name: 'Sunset Gold 🌅',
    primary: '#d97706',
    secondary: '#f59e0b',
    bgStyle: 'gradient-gold',
    font: 'serif',
    buttonStyle: 'rounded-full',
    glow: '#d9770640'
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Purple 💜',
    primary: '#7c3aed',
    secondary: '#a855f7',
    bgStyle: 'gradient-lavender',
    font: 'sans',
    buttonStyle: 'rounded-xl',
    glow: '#7c3aed40'
  },
  {
    id: 'emerald-fresh',
    name: 'Emerald Garden 🌿',
    primary: '#059669',
    secondary: '#10b981',
    bgStyle: 'gradient-emerald',
    font: 'sans',
    buttonStyle: 'rounded-xl',
    glow: '#05966940'
  },
  {
    id: 'ocean-sapphire',
    name: 'Ocean Breeze 🌊',
    primary: '#0284c7',
    secondary: '#38bdf8',
    bgStyle: 'gradient-ocean',
    font: 'sans',
    buttonStyle: 'rounded-md',
    glow: '#0284c740'
  },
  {
    id: 'midnight-minimal',
    name: 'Clean Slate 🌑',
    primary: '#334155',
    secondary: '#64748b',
    bgStyle: 'gradient-dark',
    font: 'mono',
    buttonStyle: 'rounded-full',
    glow: '#33415540'
  }
];

export default function Customizer({ customColors = {}, onChange }) {
  const applyPalette = (palette) => {
    onChange({
      primary: palette.primary,
      secondary: palette.secondary,
      bgStyle: palette.bgStyle,
      font: palette.font,
      buttonStyle: palette.buttonStyle,
    });
  };

  const updateField = (field, value) => {
    onChange({
      ...customColors,
      [field]: value,
    });
  };

  const primaryColor = customColors.primary || '#e11d48';
  const secondaryColor = customColors.secondary || '#f43f5e';
  const fontStyle = customColors.font || 'sans';
  const buttonStyle = customColors.buttonStyle || 'rounded-full';

  return (
    <div className="space-y-5">
      
      {/* Header section */}
      <div>
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Palette className="w-4 h-4 text-rose-500" />
          <span>Colors & Theme Styling</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Customize colors, typography, button shapes, and see changes in real-time.
        </p>
      </div>

      {/* --- QUICK PRESET PALETTES --- */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
          <span>Preset Color Palettes</span>
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {QUICK_PALETTES.map((pal, idx) => {
            const isPaletteActive = customColors.primary === pal.primary && customColors.secondary === pal.secondary;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => applyPalette(pal)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                  isPaletteActive
                    ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full shadow-xs border border-white" style={{ backgroundColor: pal.primary }} />
                    <span className="w-4 h-4 rounded-full shadow-xs border border-white" style={{ backgroundColor: pal.secondary }} />
                  </div>
                  {isPaletteActive && (
                    <span className="w-4 h-4 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-xs">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </div>

                <span className="text-xs font-bold text-slate-900 block truncate">{pal.name}</span>
                <span className="text-[10px] text-slate-500 font-mono capitalize block mt-0.5">{pal.font} • {pal.buttonStyle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --- ADVANCED CUSTOMIZATION CONTROLS --- */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
        <h4 className="text-xs font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-3.5 h-3.5 text-rose-500" />
          <span>Fine-Tune Color & Typography</span>
        </h4>

        {/* Color Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          
          <div className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
            <label className="block text-xs font-semibold text-slate-700">Primary Color</label>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => updateField('primary', e.target.value)}
                className="w-8 h-8 rounded-lg bg-transparent border border-slate-200 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => updateField('primary', e.target.value)}
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs font-mono w-28 focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5 bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
            <label className="block text-xs font-semibold text-slate-700">Secondary Accent Color</label>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={secondaryColor}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="w-8 h-8 rounded-lg bg-transparent border border-slate-200 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={secondaryColor}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-slate-900 text-xs font-mono w-28 focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

        </div>

        {/* Font Style Selection */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-slate-500" /> Typography Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'sans', label: 'Modern Sans', sample: 'Aa' },
              { id: 'serif', label: 'Elegant Serif', sample: 'Aa' },
              { id: 'mono', label: 'Clean Mono', sample: 'Aa' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => updateField('font', f.id)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                  fontStyle === f.id
                    ? 'bg-rose-500 text-white border-rose-500 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{f.label}</span>
                <span className={`text-xs font-bold ${f.id === 'serif' ? 'font-serif' : f.id === 'mono' ? 'font-mono' : 'font-sans'}`}>
                  {f.sample}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Button Style Selection */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <CircleDot className="w-3.5 h-3.5 text-slate-500" /> Button Corner Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'rounded-full', label: 'Pill Shape', class: 'rounded-full' },
              { id: 'rounded-xl', label: 'Curved XL', class: 'rounded-xl' },
              { id: 'rounded-md', label: 'Modern Sharp', class: 'rounded-md' }
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updateField('buttonStyle', b.id)}
                className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex items-center justify-between cursor-pointer ${
                  buttonStyle === b.id
                    ? 'bg-rose-500 text-white border-rose-500 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{b.label}</span>
                <span className={`w-3.5 h-3.5 bg-rose-400 border border-white/60 ${b.class}`} />
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
