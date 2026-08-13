'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Star, Calendar, Music, Lock, ChevronDown, Award } from 'lucide-react';
import canvasConfetti from 'canvas-confetti';

export default function LoveScrapbookTemplate({ wish }) {
  const [activeTab, setActiveTab] = useState('wish'); // 'wish' | 'story' | 'timeline' | 'gallery'
  const [secretUnlocked, setSecretUnlocked] = useState(false);

  const triggerConfetti = () => {
    canvasConfetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#e11d48', '#f43f5e', '#fb7185', '#fef08a'],
    });
  };

  const images = wish?.images || [];
  const primaryImage = images[0] || 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="min-h-screen bg-[#f7f0e6] text-[#4a3b32] font-sans relative overflow-hidden py-10 px-3 sm:px-6">
      
      {/* Background Scrapbook Texture & Grid Lines */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#d3c5b4 1px, transparent 1px), radial-gradient(#d3c5b4 1px, #f7f0e6 1px)`,
          backgroundSize: '24px 24px',
          backgroundPosition: '0 0, 12px 12px'
        }}
      />

      {/* Floating Animated Hearts */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-400/40"
            initial={{
              x: `${(i * 9) % 100}vw`,
              y: '110vh',
              scale: 0.6 + (i % 5) * 0.2,
              rotate: (i * 25) % 360,
            }}
            animate={{
              y: '-10vh',
              rotate: [(i * 25) % 360, (i * 25 + 180) % 360],
            }}
            transition={{
              duration: 12 + (i % 6) * 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.8,
            }}
          >
            <Heart className="w-6 h-6 fill-current" />
          </motion.div>
        ))}
      </div>

      <div className="max-w-3xl mx-auto relative z-10 space-y-10">

        {/* --- MAIN SCRAPBOOK ARTWORK CONTAINER --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#fcf8f2] border-2 border-[#d9cbb8] rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
        >
          {/* Top Washi Tape Header */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#e8d5c4]/80 text-[#8c6d58] border border-[#d9c5b2] px-8 py-1 rotate-[-1deg] text-xs font-mono tracking-widest shadow-sm uppercase font-bold z-20">
            Love Scrapbook Edition ✨
          </div>

          {/* Top Decorative Stickers Header */}
          <div className="flex justify-between items-start pt-2">
            
            {/* Sunflower Bouquet Sticker */}
            <motion.div 
              whileHover={{ scale: 1.08, rotate: -5 }}
              className="flex items-center gap-2 bg-[#f4e8d3] border border-[#d8c3a5] px-3 py-1.5 rounded-2xl shadow-sm rotate-[-3deg]"
            >
              <span className="text-xl">🌻</span>
              <span className="text-xs font-bold text-[#7a5c43] font-serif">Sunflowers & Sunsets</span>
            </motion.div>

            {/* Cutie & Sweetheart Stickers */}
            <div className="flex items-center gap-2">
              <span className="bg-[#fad4d8] text-[#9c2d42] border border-[#eab4bc] px-3 py-1 rounded-xl text-xs font-bold font-serif rotate-[4deg] shadow-sm">
                Cutie 💕
              </span>
              <span className="bg-gradient-to-r from-rose-400 to-pink-500 text-white px-3.5 py-1 rounded-xl text-xs font-extrabold rotate-[-2deg] shadow-md">
                "Sweetheart,"
              </span>
            </div>
          </div>

          {/* Title Quote Scrapbook Header */}
          <div className="text-center my-6 space-y-2">
            <motion.h1 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="text-4xl sm:text-5xl font-black text-[#5c3a28] tracking-tight italic font-serif"
            >
              i love you
            </motion.h1>
            
            <div className="inline-block bg-[#efe3d3] text-[#6e4d37] border border-[#d6c2ab] px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold tracking-wide shadow-sm rotate-[-1deg]">
              "You're my favorite person."
            </div>
          </div>

          {/* --- CENTERPIECE POLAROID FRAME WITH TAPE --- */}
          <div className="relative my-8 max-w-md mx-auto">
            {/* Washi Tape Top Corner */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-30 w-28 h-6 bg-[#e6d0ba]/90 border-x border-[#c9b29c] rotate-[1deg] shadow-sm" />

            <motion.div
              whileHover={{ rotate: 0, scale: 1.02 }}
              className="bg-white p-4 sm:p-5 pb-8 rounded-xl shadow-xl border border-[#e5dcd0] rotate-[-1deg] transition-all relative"
            >
              {/* Polaroid Photo Box */}
              <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-[#faf6f0] border border-[#eee5d8] relative shadow-inner group">
                <img
                  src={primaryImage}
                  alt="Scrapbook Love Memory"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Floating Heart Overlay */}
                <div className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-md text-rose-500 backdrop-blur-xs">
                  <Heart className="w-5 h-5 fill-current animate-pulse" />
                </div>
              </div>

              {/* Polaroid Caption Text */}
              <div className="mt-4 text-center space-y-1">
                <h3 className="text-xl sm:text-2xl font-bold font-serif text-[#3e2723]">
                  {wish.recipientName || 'My Love'}
                </h3>
                <p className="text-xs text-[#8c6d58] font-medium italic">
                  With all my love from {wish.senderName || 'Your Partner'}
                </p>
              </div>

              {/* Kiss Lips Sticker at bottom right */}
              <div className="absolute -bottom-3 -right-3 text-3xl rotate-[12deg] filter drop-shadow-md select-none">
                💋
              </div>
            </motion.div>
          </div>

          {/* Quotes & Bear Collage Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8 pt-4">
            
            {/* Left Quote Card */}
            <motion.div 
              whileHover={{ y: -3 }}
              className="bg-[#faf3e8] border border-[#e4d5c3] p-4 rounded-2xl shadow-sm space-y-2 rotate-[-1.5deg] relative"
            >
              <div className="text-xs font-bold text-[#8c5a3c] font-serif uppercase tracking-wider">
                "You are my sun, my moon..."
              </div>
              <p className="text-xs text-[#5c4638] italic leading-relaxed">
                "My darling, all I want is to be your moon and show you all the little stars of my heart."
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-semibold text-rose-600">
                <span>🧸 White Bear Hug</span>
                <Heart className="w-3.5 h-3.5 fill-current text-rose-500" />
              </div>
            </motion.div>

            {/* Right Quote Card */}
            <motion.div 
              whileHover={{ y: -3 }}
              className="bg-[#faf3e8] border border-[#e4d5c3] p-4 rounded-2xl shadow-sm space-y-2 rotate-[1.5deg] relative"
            >
              <div className="text-xs font-bold text-[#8c5a3c] font-serif uppercase tracking-wider">
                "You make me happy..."
              </div>
              <p className="text-xs text-[#5c4638] italic leading-relaxed">
                "You make me happy in a way no one else can. Here I blur into you, my beautiful dream."
              </p>
              <div className="flex items-center gap-2 pt-1 text-[11px] font-semibold text-rose-600">
                <span>🐼 Panda Balloon</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              </div>
            </motion.div>

          </div>

          {/* Main Romantic Personal Message Box */}
          <div className="bg-[#fffdf9] border-2 border-dashed border-[#d6c4b0] p-6 sm:p-8 rounded-3xl space-y-4 shadow-sm relative">
            <div className="flex items-center justify-between border-b border-[#ebdcc9] pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">💌</span>
                <h4 className="text-lg font-bold font-serif text-[#4a3224]">
                  {wish.title || 'A Special Message For You'}
                </h4>
              </div>
              <button
                onClick={triggerConfetti}
                className="px-3 py-1 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-md transition-all flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" /> Celebrate ❤️
              </button>
            </div>

            <p className="text-sm sm:text-base text-[#4a3b32] leading-relaxed whitespace-pre-line font-serif italic">
              {wish.message || "You bring so much warmth, happiness, and light into my life every single day..."}
            </p>

            <div className="pt-2 text-right">
              <span className="text-xs font-bold font-mono text-[#8c6d58] bg-[#f4e8d8] px-3 py-1 rounded-full">
                Forever & Always ✨
              </span>
            </div>
          </div>

          {/* Bottom Cute Doodles Footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-[#e8dcca] text-xs font-serif text-[#7a5f4c]">
            <div className="flex items-center gap-2">
              <span className="text-base">🐻</span>
              <span>"i love you, i love you, i love you..."</span>
            </div>
            <div className="flex items-center gap-1.5 font-bold text-rose-600">
              <span>i truly love you with all my heart ❤️</span>
            </div>
          </div>

        </motion.div>

        {/* --- NAVIGATION TABS FOR EXTRA CONTENT (STORY, TIMELINE, GALLERY) --- */}
        {((wish.story && wish.story.length > 0) || (wish.timeline && wish.timeline.length > 0) || images.length > 1) && (
          <div className="space-y-6">
            
            {/* Tab Selector Buttons */}
            <div className="flex justify-center gap-2 bg-[#ebdccb] p-1.5 rounded-2xl border border-[#d6c4b0] shadow-inner max-w-md mx-auto">
              <button
                type="button"
                onClick={() => setActiveTab('wish')}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === 'wish' ? 'bg-[#5c3a28] text-white shadow-md' : 'text-[#6e5341] hover:text-[#3e2723]'
                }`}
              >
                Love Scrapbook
              </button>
              
              {wish.story && wish.story.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('story')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'story' ? 'bg-[#5c3a28] text-white shadow-md' : 'text-[#6e5341] hover:text-[#3e2723]'
                  }`}
                >
                  Our Story ({wish.story.length})
                </button>
              )}

              {wish.timeline && wish.timeline.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('timeline')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'timeline' ? 'bg-[#5c3a28] text-white shadow-md' : 'text-[#6e5341] hover:text-[#3e2723]'
                  }`}
                >
                  Memory Timeline ({wish.timeline.length})
                </button>
              )}

              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('gallery')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeTab === 'gallery' ? 'bg-[#5c3a28] text-white shadow-md' : 'text-[#6e5341] hover:text-[#3e2723]'
                  }`}
                >
                  Photo Album ({images.length})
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
                  <div key={idx} className="bg-[#fcf8f2] border border-[#e5d9c8] p-5 rounded-2xl shadow-md space-y-3 relative overflow-hidden">
                    <div className="w-16 h-4 bg-[#e8d5c4] absolute -top-2 left-6 rotate-[-4deg] border-x border-[#cbb7a4]" />
                    {item.image && (
                      <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#eee5d8]">
                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      </div>
                    )}
                    <h4 className="font-bold text-[#4a3224] text-base font-serif">{item.title}</h4>
                    <p className="text-xs text-[#6e5647] leading-relaxed">{item.description}</p>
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
                  <div key={idx} className="bg-[#fcf8f2] border border-[#e5d9c8] p-5 rounded-2xl shadow-md flex flex-col sm:flex-row gap-4 items-start relative">
                    <div className="px-3 py-1 rounded-lg bg-[#efe3d3] text-[#7a5c43] text-xs font-mono font-bold shrink-0">
                      {item.date || `Milestone ${idx + 1}`}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-[#4a3224] text-base font-serif">{item.title}</h4>
                      <p className="text-xs text-[#6e5647] leading-relaxed">{item.description}</p>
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
                  <div key={idx} className="bg-white p-2.5 pb-6 rounded-xl border border-[#e5dcd0] shadow-md rotate-[1deg] hover:rotate-0 transition-transform">
                    <div className="aspect-square w-full rounded-lg overflow-hidden bg-[#faf6f0]">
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
            className="bg-[#f4e8d8] border-2 border-dashed border-[#cbb59f] p-6 rounded-3xl text-center space-y-4 shadow-lg"
          >
            <div className="flex justify-center">
              <span className="p-3 rounded-2xl bg-[#e5d2be] text-[#5c3a28] text-2xl shadow-inner">
                💌
              </span>
            </div>
            
            <h3 className="text-xl font-bold text-[#4a3224] font-serif">
              {wish.secretMessage.title || '💌 Secret Love Note'}
            </h3>

            {!secretUnlocked ? (
              <button
                type="button"
                onClick={() => setSecretUnlocked(true)}
                className="px-6 py-2.5 rounded-full bg-[#5c3a28] hover:bg-[#4a2e1f] text-white text-xs font-extrabold shadow-md transition-all cursor-pointer"
              >
                Tap to Reveal Secret Note ✨
              </button>
            ) : (
              <motion.p
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-sm text-[#4a3b32] font-serif italic bg-white/80 p-4 rounded-xl border border-[#dfcebc]"
              >
                {wish.secretMessage.content || 'You mean the absolute world to me. Thank you for being you! ❤️'}
              </motion.p>
            )}
          </motion.div>
        )}

      </div>
    </div>
  );
}
