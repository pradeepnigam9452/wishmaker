'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Star, Calendar, Music, Lock, Wand2, Shield, Eye, Flame, Crown } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';

export default function CustomTemplate({ wish }) {
  const [activeTab, setActiveTab] = useState('wish'); // 'wish' | 'story' | 'timeline' | 'gallery'
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  // Dynamic user colors from customColors or vibrant defaults
  const customColors = wish?.customColors || {};
  const primaryColor = customColors.primary || '#8b5cf6'; // Electric Violet
  const secondaryColor = customColors.secondary || '#ec4899'; // Vibrant Pink
  const fontStyle = customColors.font || 'sans';
  const buttonStyle = customColors.buttonStyle || 'rounded-full';

  const triggerConfetti = () => {
    canvasConfetti({
      particleCount: 100,
      spread: 90,
      origin: { y: 0.6 },
      colors: [primaryColor, secondaryColor, '#fbbf24', '#38bdf8', '#a855f7'],
    });
  };

  const images = wish?.images || [];
  const primaryImage = images[0];

  // Font family helper
  const fontClass = fontStyle === 'serif' ? 'font-serif' : fontStyle === 'mono' ? 'font-mono' : 'font-sans';

  return (
    <div className={`min-h-screen bg-slate-950 text-slate-100 ${fontClass} relative overflow-hidden py-12 px-4 sm:px-6`}>
      
      {/* Dynamic 3D Ambient Glowing Light Halos */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] opacity-30 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: primaryColor }}
      />
      <div 
        className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full blur-[120px] opacity-25 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: secondaryColor }}
      />

      {/* Floating 3D Sparkle & Star Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-slate-100/20"
            initial={{
              x: `${(i * 7) % 100}vw`,
              y: '105vh',
              scale: 0.5 + (i % 4) * 0.25,
            }}
            animate={{
              y: '-10vh',
              rotate: 360,
            }}
            transition={{
              duration: 10 + (i % 5) * 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.6,
            }}
          >
            {i % 2 === 0 ? <Sparkles className="w-5 h-5" /> : <Star className="w-4 h-4 fill-current" />}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">

        {/* --- MAIN HOT 3D GLASSMOPRHIC HERO STAGE --- */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          style={{
            borderColor: `${primaryColor}50`,
            boxShadow: `0 25px 60px -15px ${primaryColor}40, 0 0 35px ${secondaryColor}25`
          }}
          className="bg-slate-900/80 backdrop-blur-2xl border-2 rounded-3xl p-6 sm:p-10 relative overflow-hidden transform-gpu"
        >
          {/* Top 3D Neon Gradient Accent Bar */}
          <div 
            className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r"
            style={{
              backgroundImage: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor}, #fbbf24)`
            }}
          />

          {/* Top Floating Badge */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-800/80">
            <div className="flex items-center gap-2">
              <span 
                className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white shadow-lg flex items-center gap-1.5"
                style={{ backgroundColor: primaryColor }}
              >
                <Crown className="w-3.5 h-3.5" /> 3D Custom Studio Design 🔥
              </span>
            </div>

            <button
              onClick={triggerConfetti}
              className={`px-4 py-1.5 bg-gradient-to-r text-white font-extrabold text-xs shadow-lg transition-all hover:scale-105 cursor-pointer flex items-center gap-1.5 ${buttonStyle}`}
              style={{
                backgroundImage: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`
              }}
            >
              <Sparkles className="w-3.5 h-3.5" /> Celebrate ✨
            </button>
          </div>

          {/* Recipient & Sender Header */}
          <div className="text-center my-8 space-y-3">
            <div className="inline-block px-4 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-xs font-mono text-slate-400 uppercase tracking-widest shadow-inner">
              FOR <span className="font-bold text-white">{wish.recipientName || 'RECIPIENT'}</span> • FROM <span className="font-bold text-white">{wish.senderName || 'SENDER'}</span>
            </div>

            <motion.h1 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="text-4xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text drop-shadow-lg"
              style={{
                backgroundImage: `linear-gradient(135deg, #ffffff, ${primaryColor}, ${secondaryColor})`
              }}
            >
              {wish.title || 'A Special Wish For You ✨'}
            </motion.h1>
          </div>

          {/* Primary Photo Showcase (If images available) */}
          {primaryImage && (
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="my-8 max-w-lg mx-auto rounded-3xl overflow-hidden p-2 bg-slate-950 border border-slate-800 shadow-2xl relative group"
              style={{
                boxShadow: `0 20px 40px -10px ${primaryColor}35`
              }}
            >
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden relative bg-slate-900">
                <img
                  src={primaryImage}
                  alt="Custom Wish Spotlight"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div 
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage: `radial-gradient(circle at center, transparent 30%, ${primaryColor} 100%)`
                  }}
                />
              </div>
            </motion.div>
          )}

          {/* Main Glowing Message Box */}
          <div 
            className="p-6 sm:p-8 rounded-3xl bg-slate-950/90 border border-slate-800/80 shadow-2xl space-y-4 relative overflow-hidden"
            style={{
              boxShadow: `inset 0 0 30px ${primaryColor}15`
            }}
          >
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400" /> Personal Note
              </span>
              <span className="text-xl">✨</span>
            </div>

            <p className="text-base sm:text-xl text-slate-200 leading-relaxed font-medium whitespace-pre-line">
              "{wish.message || 'Created with love and care for someone truly extraordinary.'}"
            </p>
          </div>

          {/* Bottom Custom Card Footer */}
          <div className="mt-8 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400 font-mono">
            <span>WISHMAKERZ 3D CUSTOM EXPERIENCE</span>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: primaryColor }} />
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: secondaryColor }} />
              <span>{wish.occasion || 'Custom'} Edition</span>
            </div>
          </div>

        </motion.div>

        {/* --- EXTRA CONTENT TABS (STORY, TIMELINE, GALLERY) --- */}
        {((wish.story && wish.story.length > 0) || (wish.timeline && wish.timeline.length > 0) || images.length > 1) && (
          <div className="space-y-6">
            
            {/* Tab Selector Buttons */}
            <div className="flex justify-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 max-w-md mx-auto shadow-xl">
              <button
                type="button"
                onClick={() => setActiveTab('wish')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'wish' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                Overview
              </button>
              
              {wish.story && wish.story.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'story' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Story ({wish.story.length})
                </button>
              )}

              {wish.timeline && wish.timeline.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('timeline')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'timeline' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Timeline ({wish.timeline.length})
                </button>
              )}

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('gallery')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'gallery' ? 'bg-slate-800 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Gallery ({images.length})
                </button>
              )}
            </div>

            {/* Tab 1: Story Cards */}
            {activeTab === 'story' && wish.story && wish.story.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {wish.story.map((item, idx) => (
                  <div 
                    key={idx} 
                    className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3 relative overflow-hidden"
                    style={{ borderColor: `${primaryColor}30` }}
                  >
                    {item.image && (
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <h4 className="font-bold text-white text-base">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab 2: Timeline Cards */}
            {activeTab === 'timeline' && wish.timeline && wish.timeline.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {wish.timeline.map((item, idx) => (
                  <div key={idx} className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-4 items-start">
                    <div 
                      className="px-3 py-1 rounded-xl text-white text-xs font-mono font-bold shrink-0 shadow-md"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {item.date || `Step ${idx + 1}`}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-white text-base">{item.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Tab 3: Photo Album Gallery */}
            {activeTab === 'gallery' && images.length > 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-4"
              >
                {images.map((imgUrl, idx) => (
                  <div key={idx} className="bg-slate-900 p-2 rounded-2xl border border-slate-800 shadow-xl hover:border-slate-700 transition-all">
                    <div className="aspect-square w-full rounded-xl overflow-hidden bg-slate-950">
                      <img src={imgUrl} alt={`Memory ${idx + 1}`} className="w-full h-full object-cover" />
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

          </div>
        )}

        {/* --- SECRET MESSAGE BOX (IF ENABLED) --- */}
        {wish.secretMessage?.enabled && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-900/90 border border-slate-800 p-8 rounded-3xl text-center space-y-4 shadow-2xl relative overflow-hidden"
            style={{ borderColor: `${secondaryColor}40` }}
          >
            <div className="w-14 h-14 rounded-2xl bg-slate-950 border border-slate-800 text-amber-400 mx-auto flex items-center justify-center shadow-lg">
              <Lock className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-black text-white">
              {wish.secretMessage.title || '💌 Secret Message'}
            </h3>

            {!secretUnlocked ? (
              <button
                type="button"
                onClick={() => setSecretUnlocked(true)}
                className={`px-6 py-2.5 text-white text-xs font-extrabold shadow-lg transition-all hover:scale-105 cursor-pointer ${buttonStyle}`}
                style={{
                  backgroundImage: `linear-gradient(90deg, ${primaryColor}, ${secondaryColor})`
                }}
              >
                Unlock Secret Surprise ✨
              </button>
            ) : (
              <motion.p
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-sm sm:text-base text-slate-200 bg-slate-950 p-5 rounded-2xl border border-slate-800 font-medium"
              >
                "{wish.secretMessage.content || 'You mean so much to me. Thank you for being in my life! ❤️'}"
              </motion.p>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}
