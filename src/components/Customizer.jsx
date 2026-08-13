'use client';

import { motion } from 'framer-motion';
import { Palette, Sparkles, Sliders, Type, CircleDot, Eye, Check, RefreshCw } from 'lucide-react';

export const QUICK_PALETTES = [
  {
    name: 'Romantic Rose ❤️',
    primary: '#e11d48',
    secondary: '#f43f5e',
    bgStyle: 'gradient-rose',
    font: 'serif',
    buttonStyle: 'rounded-full',
    glow: 'rgba(225, 29, 72, 0.4)'
  },
  {
    name: 'Gold Luxury 👑',
    primary: '#d97706',
    secondary: '#f59e0b',
    bgStyle: 'gradient-gold',
    font: 'serif',
    buttonStyle: 'rounded-full',
    glow: 'rgba(217, 119, 6, 0.4)'
  },
  {
    name: 'Cyberpunk Neon ⚡',
    primary: '#ec4899',
    secondary: '#8b5cf6',
    bgStyle: 'gradient-party',
    font: 'sans',
    buttonStyle: 'rounded-xl',
    glow: 'rgba(236, 72, 153, 0.4)'
  },
  {
    name: 'Cosmic Indigo 🌌',
    primary: '#6366f1',
    secondary: '#38bdf8',
    bgStyle: 'dark-minimal',
    font: 'mono',
    buttonStyle: 'rounded-xl',
    glow: 'rgba(99, 102, 241, 0.4)'
  },
  {
    name: 'Emerald Velvet 🌿',
    primary: '#10b981',
    secondary: '#06b6d4',
    bgStyle: 'gradient-emerald',
    font: 'sans',
    buttonStyle: 'rounded-full',
    glow: 'rgba(16, 185, 129, 0.4)'
  },
  {
    name: 'Sunset Glow 🌅',
    primary: '#f97316',
    secondary: '#eab308',
    bgStyle: 'gradient-sunset',
    font: 'sans',
    buttonStyle: 'rounded-xl',
    glow: 'rgba(249, 115, 22, 0.4)'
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

  const primaryColor = customColors.primary || '#e11d48';
  const secondaryColor = customColors.secondary || '#f43f5e';
  const fontStyle = customColors.font || 'sans';
  const buttonStyle = customColors.buttonStyle || 'rounded-full';

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Palette className="w-6 h-6 text-rose-500" />
          <span className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent">
            3D Theme & Custom Design Studio
          </span>
          <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full font-mono">Step 8</span>
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Customize colors, gradient dynamics, typography, button shapes, and view live 3D card response.
        </p>
      </div>

      {/* --- LIVE 3D PREVIEW CARD --- */}
      <div className="p-5 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5 text-rose-400">
            <Eye className="w-4 h-4" /> Live Theme Sample Card
          </span>
          <span className="font-mono text-[10px] text-slate-500">Real-time Preview</span>
        </div>

        {/* Card Body with chosen colors */}
        <div 
          className="p-5 rounded-2xl border transition-all duration-300 space-y-3 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${primaryColor}15, ${secondaryColor}25)`,
            borderColor: `${primaryColor}40`,
            boxShadow: `0 15px 35px -10px ${primaryColor}30`
          }}
        >
          <div className="flex items-center justify-between">
            <span 
              className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full text-white shadow-md"
              style={{ backgroundColor: primaryColor }}
            >
              Custom Theme Active
            </span>
            <span className="text-xl">✨</span>
          </div>

          <div className={`space-y-1 ${fontStyle === 'serif' ? 'font-serif' : fontStyle === 'mono' ? 'font-mono' : 'font-sans'}`}>
            <h4 className="text-lg font-black text-white" style={{ color: primaryColor }}>
              A Special Wish Title
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your personalized message will shine brightly with these curated primary & secondary accents.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-between">
            <button
              type="button"
              className={`px-4 py-2 text-white font-extrabold text-xs shadow-lg ${buttonStyle}`}
              style={{ backgroundColor: secondaryColor }}
            >
              Interactive Button ❤️
            </button>
            <span className="text-[11px] text-slate-400 font-mono">Font: {fontStyle}</span>
          </div>
        </div>
      </div>

      {/* --- QUICK 3D PRESET PALETTES --- */}
      <div className="space-y-3">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Curated 3D Preset Palettes</span>
        </h4>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {QUICK_PALETTES.map((pal, idx) => {
            const isPaletteActive = customColors.primary === pal.primary && customColors.secondary === pal.secondary;

            return (
              <motion.button
                key={idx}
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => applyPalette(pal)}
                style={{
                  boxShadow: isPaletteActive ? `0 8px 20px -4px ${pal.glow}` : 'none'
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer relative overflow-hidden ${
                  isPaletteActive
                    ? 'bg-slate-800 border-rose-500 ring-2 ring-rose-500/50'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full shadow-md border border-white/20" style={{ backgroundColor: pal.primary }} />
                    <span className="w-5 h-5 rounded-full shadow-md border border-white/20" style={{ backgroundColor: pal.secondary }} />
                  </div>
                  {isPaletteActive && (
                    <span className="w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>

                <span className="text-xs font-black text-white block truncate">{pal.name}</span>
                <span className="text-[10px] text-slate-400 font-mono capitalize block mt-0.5">{pal.font} • {pal.buttonStyle}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* --- ADVANCED CUSTOMIZATION CONTROLS --- */}
      <div className="p-6 bg-slate-900/80 border border-slate-800 rounded-3xl space-y-5">
        <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-rose-400" />
          <span>Fine-Tune Color & Typography Studio</span>
        </h4>

        {/* Color Pickers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <label className="block text-xs font-bold text-slate-300">Primary Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => updateField('primary', e.target.value)}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 cursor-pointer p-1"
              />
              <input
                type="text"
                value={primaryColor}
                onChange={(e) => updateField('primary', e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-mono w-32 focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2 bg-slate-950 p-4 rounded-2xl border border-slate-800">
            <label className="block text-xs font-bold text-slate-300">Secondary Accent Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={secondaryColor}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 cursor-pointer p-1"
              />
              <input
                type="text"
                value={secondaryColor}
                onChange={(e) => updateField('secondary', e.target.value)}
                className="px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-white text-xs font-mono w-32 focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>

        </div>

        {/* Font Style Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <Type className="w-4 h-4 text-slate-400" /> Choose Typography Family
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'sans', label: 'Modern Sans', sample: 'Aa' },
              { id: 'serif', label: 'Elegant Serif', sample: 'Aa' },
              { id: 'mono', label: 'Clean Mono', sample: 'Aa' }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => updateField('font', f.id)}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-between cursor-pointer ${
                  fontStyle === f.id
                    ? 'bg-rose-500/20 border-rose-500 text-white shadow-md shadow-rose-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <span>{f.label}</span>
                <span className={`text-sm font-black ${f.id === 'serif' ? 'font-serif' : f.id === 'mono' ? 'font-mono' : 'font-sans'}`}>
                  {f.sample}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Button Style Selection */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-300 flex items-center gap-1.5">
            <CircleDot className="w-4 h-4 text-slate-400" /> Interactive Button Corner Style
          </label>
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { id: 'rounded-full', label: 'Pill Shape', class: 'rounded-full' },
              { id: 'rounded-xl', label: 'Curved XL', class: 'rounded-xl' },
              { id: 'rounded-md', label: 'Modern Sharp', class: 'rounded-md' }
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => updateField('buttonStyle', b.id)}
                className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all flex items-center justify-between cursor-pointer ${
                  buttonStyle === b.id
                    ? 'bg-rose-500/20 border-rose-500 text-white shadow-md shadow-rose-500/10'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                }`}
              >
                <span>{b.label}</span>
                <span className={`w-4 h-4 bg-rose-500 border border-white/40 ${b.class}`} />
              </button>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
