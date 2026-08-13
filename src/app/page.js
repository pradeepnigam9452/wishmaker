// 'use client';

// import Link from 'next/link';
// import { motion } from 'framer-motion';
// import { 
//   Heart, 
//   Sparkles, 
//   Gift, 
//   Music, 
//   Lock, 
//   Clock, 
//   BookOpen, 
//   Share2, 
//   ArrowRight, 
//   CheckCircle2, 
//   Cake, 
//   Gem, 
//   Users, 
//   GraduationCap 
// } from 'lucide-react';
// import { OCCASIONS } from '@/components/OccasionSelector';

// export default function LandingPage() {
//   return (
//     <div className="min-h-screen bg-white text-slate-900 overflow-hidden relative">
      
//       {/* Background Decorative Glow Gradients */}
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px]  pointer-events-none rounded-full opacity-60" />
//       <div className="absolute top-96 right-0 w-[400px] h-[400px] bg-rose-100 blur-[80px] pointer-events-none rounded-full opacity-40" />

//       {/* Hero Section */}
//       <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 text-center">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="space-y-6 max-w-4xl mx-auto"
//         >
//           {/* Badge */}
//           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-rose-200 text-rose-500 text-xs font-semibold uppercase tracking-wider shadow-sm">
//             <Sparkles className="w-4 h-4 text-amber-500 animate-spin" style={{ animationDuration: '6s' }} />
//             <span>Digital Celebration Experience Creator</span>
//           </div>

//           {/* Hero Main Heading */}
//           <h1 className="text-4xl sm:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight sm:leading-none">
//             Make Every Wish A <span className="">Memory ❤️</span>
//           </h1>

//           {/* Subtitle */}
//           <p className="text-lg sm:text-2xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
//             Create a beautiful digital surprise for the people who mean the most to you.
//           </p>

//           {/* Primary & Secondary Buttons */}
//           <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
//             <Link
//               href="/create"
//               className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 font-bold text-base transition-all flex items-center justify-center gap-2 shadow-sm"
            
//             >
//               <Sparkles className="w-5 h-5 text-amber-300 group-hover:rotate-12 transition-transform" />
//               <span>✨ Create Your Wish</span>
//             </Link>

//             <Link
//               href="/examples"
//               className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 font-bold text-base transition-all flex items-center justify-center gap-2 shadow-sm"
//             >
//               <Gift className="w-5 h-5 text-pink-500" />
//               <span>Explore Examples</span>
//             </Link>
//           </div>
//         </motion.div>

//         {/* Visually Attractive Animated Wish Card Preview */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.9, delay: 0.3 }}
//           className="mt-16 max-w-3xl mx-auto relative group"
//         >
//           {/* Card Border Glow */}
//           <div className="absolute -inset-1 rounded-3xl opacity-30 group-hover:opacity-50 blur-xl transition duration-500" />

//           <div className="relative rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-lg text-left space-y-6 overflow-hidden">
//             {/* Header row */}
//             <div className="flex items-center justify-between border-b border-slate-100 pb-4">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-500 font-bold">
//                   P
//                 </div>
//                 <div>
//                   <h4 className="text-sm font-bold text-slate-900">a ➔ Priya</h4>
//                   <span className="text-[11px] text-slate-500">Happy Anniversary ❤️</span>
//                 </div>
//               </div>
//               <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-500 text-xs font-semibold flex items-center gap-1">
//                 <Heart className="w-3 h-3 fill-rose-400" /> Romantic Template
//               </span>
//             </div>

//             {/* Mock Surprise Quote */}
//             <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100 text-center space-y-2">
//               <p className="text-base sm:text-lg font-serif italic text-rose-700">
//                 "Every single moment with you is a memory I want to keep forever..."
//               </p>
//               <div className="flex justify-center gap-2 pt-1 text-xs text-amber-600">
//                 <span>🎵 Playing: Romantic Acoustic Guitar</span>
//               </div>
//             </div>

//             {/* Mock Photos */}
//             <div className="grid grid-cols-3 gap-3">
//               <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform -rotate-2 hover:rotate-0 transition-transform">
//                 <img
//                   src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80"
//                   alt="Preview 1"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform rotate-1 hover:rotate-0 transition-transform">
//                 <img
//                   src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=400&q=80"
//                   alt="Preview 2"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//               <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform -rotate-1 hover:rotate-0 transition-transform">
//                 <img
//                   src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
//                   alt="Preview 3"
//                   className="w-full h-full object-cover"
//                 />
//               </div>
//             </div>

//             {/* Live Interactive Teaser Bar */}
//             <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
//               <span>🎁 Interactive Surprise Reveal Active</span>
//               <span className="text-rose-500 font-semibold flex items-center gap-1">
//                 Try Live Creation <ArrowRight className="w-3.5 h-3.5" />
//               </span>
//             </div>
//           </div>
//         </motion.div>
//       </section>

//       {/* Occasions Showcase Section */}
//       <section className="py-16 bg-slate-50 border-y border-slate-200">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
//           <div className="text-center space-y-2">
//             <h2 className="text-3xl font-extrabold text-slate-900">Celebrate Every Milestone</h2>
//             <p className="text-slate-500 text-sm max-w-xl mx-auto">
//               Select an occasion and WishMakerz automatically applies tailored color palettes, default templates, and background particle effects.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
//             {OCCASIONS.map((occ) => {
//               const Icon = occ.icon;
//               return (
//                 <Link
//                   key={occ.id}
//                   href={`/create?occasion=${occ.id}`}
//                   className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-rose-400 hover:shadow-md transition-all text-left space-y-3 cursor-pointer"
//                 >
//                   <div className="flex items-center justify-between">
//                     <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${occ.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
//                       <Icon className="w-5 h-5" />
//                     </div>
//                     <span className="text-lg">{occ.emoji}</span>
//                   </div>
//                   <div>
//                     <h3 className="font-bold text-slate-900 text-base group-hover:text-rose-500 transition-colors">
//                       {occ.label}
//                     </h3>
//                     <p className="text-xs text-slate-500 font-medium">
//                       {occ.animationStyle}
//                     </p>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Core Features Grid */}
//       <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
//         <div className="text-center space-y-3">
//           <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-500 text-xs font-semibold uppercase tracking-wider">
//             <Sparkles className="w-3.5 h-3.5 text-amber-500" />
//             <span>Why WishMakerz Feels Like A Gift</span>
//           </div>
//           <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
//             Designed To Be An Emotional Experience
//           </h2>
//           <p className="text-slate-500 text-sm max-w-2xl mx-auto">
//             Not just a static webpage, but an interactive journey filled with music, motion, and memories.
//           </p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {[
//             {
//               icon: BookOpen,
//               color: 'text-rose-500',
//               bg: 'bg-rose-50',
//               title: 'Story Mode Editor',
//               desc: 'Guide your recipient through sequential chapters of your relationship, complete with photos, titles, and personal memories.'
//             },
//             {
//               icon: Gift,
//               color: 'text-pink-500',
//               bg: 'bg-pink-50',
//               title: 'Surprise Reveal Box',
//               desc: 'Recipient is presented with a floating wrapped gift or envelope. Tapping starts a 3.. 2.. 1.. countdown with confetti explosions!'
//             },
//             {
//               icon: Music,
//               color: 'text-amber-500',
//               bg: 'bg-amber-50',
//               title: 'Floating Sound Track',
//               desc: 'Upload custom MP3 audio or choose curated acoustic tracks with a non-intrusive floating vinyl player.'
//             },
//             {
//               icon: Clock,
//               color: 'text-blue-500',
//               bg: 'bg-blue-50',
//               title: 'Memory Timeline',
//               desc: 'Chart out key dates, milestone years, and cherished memories on an elegant visual vertical timeline.'
//             },
//             {
//               icon: Lock,
//               color: 'text-indigo-500',
//               bg: 'bg-indigo-50',
//               title: 'Password Security & Secret Note',
//               desc: 'Keep private wishes locked behind bcrypt password protection, and include unfoldable secret envelope notes.'
//             },
//             {
//               icon: Share2,
//               color: 'text-emerald-500',
//               bg: 'bg-emerald-50',
//               title: 'Instant QR & WhatsApp Share',
//               desc: 'Generate unique short URLs, formatted WhatsApp surprise messages, and downloadable QR code image cards.'
//             }
//           ].map((feat, idx) => {
//             const Icon = feat.icon;
//             return (
//               <div
//                 key={idx}
//                 className="p-6 rounded-3xl bg-white border border-slate-200 space-y-4 hover:border-rose-300 hover:shadow-md transition-all"
//               >
//                 <div className={`w-12 h-12 rounded-2xl ${feat.bg} flex items-center justify-center ${feat.color}`}>
//                   <Icon className="w-6 h-6" />
//                 </div>
//                 <h3 className="text-xl font-bold text-slate-900">{feat.title}</h3>
//                 <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
//               </div>
//             );
//           })}
//         </div>
//       </section>

//       {/* Call to Action */}
//       <section className="py-20 max-w-5xl mx-auto px-4">
//         <div className="relative rounded-3xl p-10 sm:p-16 text-center space-y-6 shadow-2xl overflow-hidden">
//           <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
//             <h2 className="text-3xl sm:text-5xl  leading-tight">
//               Ready To Surprise Someone Special? ❤️
//             </h2>
//             <p className=" text-sm sm:text-base">
//               It takes less than 2 minutes to create a digital memory they will keep forever.
//             </p>
//             <div className="pt-2">
//               <Link
//                 href="/create"
//                 className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-rose-600 font-black text-lg shadow-2xl hover:bg-slate-50 hover:scale-105 transition-all gap-2"
//               >
//                 <Sparkles className="w-5 h-5 text-rose-500" />
//                 <span>Create Your Digital Surprise ✨</span>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   );
// }







'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Gift,
  Music,
  Lock,
  Clock,
  BookOpen,
  Share2,
  ArrowRight,
} from 'lucide-react';
import { OCCASIONS } from '@/components/OccasionSelector';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 overflow-hidden relative">

      {/* =========================================
          BACKGROUND DECORATIONS
      ========================================= */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-amber-50 blur-[100px] rounded-full opacity-70 pointer-events-none" />

      <div className="absolute top-96 right-0 w-[400px] h-[400px] bg-rose-50 blur-[90px] rounded-full opacity-70 pointer-events-none" />

      {/* =========================================
          HERO SECTION
      ========================================= */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-20 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-7 max-w-4xl mx-auto"
        >

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-xs font-semibold uppercase tracking-wider shadow-sm">
            <Sparkles
              className="w-4 h-4 text-amber-500 animate-spin"
              style={{ animationDuration: '6s' }}
            />

            <span>
              Digital Celebration Experience
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 leading-tight">
            Make Every Wish A{' '}
            <span className="bg-gradient-to-r from-rose-500 via-rose-500 to-amber-500 bg-clip-text text-transparent">
              Memory
            </span>{' '}
            ❤️
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 font-light max-w-2xl mx-auto leading-relaxed">
            Create a beautiful digital surprise for the
            people who mean the most to you.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">

            {/* Create */}
            <Link
              href="/create"
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-amber-400 hover:from-rose-600 hover:to-amber-500 text-white font-bold text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-500/20 hover:shadow-xl hover:scale-105"
            >
              <Sparkles className="w-5 h-5 text-amber-100 group-hover:rotate-12 transition-transform" />

              <span>Create Your Wish</span>

              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Examples */}
            <Link
              href="/examples"
              className="group w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-slate-700 hover:text-rose-600 font-bold text-base transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-md"
            >
              <Gift className="w-5 h-5 text-amber-500 group-hover:scale-110 transition-transform" />

              <span>Explore Examples</span>
            </Link>
          </div>
        </motion.div>

        {/* =========================================
            WISH PREVIEW CARD
        ========================================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            delay: 0.3,
          }}
          className="mt-16 max-w-3xl mx-auto relative group"
        >

          {/* Glow */}
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-rose-200 to-amber-200 opacity-40 group-hover:opacity-60 blur-xl transition duration-500" />

          {/* Card */}
          <div className="relative rounded-3xl bg-white border border-slate-200 p-5 sm:p-8 shadow-xl text-left space-y-6 overflow-hidden">

            {/* Card Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">

              <div className="flex items-center gap-3">

                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-rose-100 to-amber-100 flex items-center justify-center text-rose-600 font-bold border border-rose-100">
                  P
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    Pradeep → Priya
                  </h4>

                  <span className="text-[11px] text-slate-500">
                    Happy Anniversary ❤️
                  </span>
                </div>
              </div>

              <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold flex items-center gap-1">
                <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />

                Romantic Template
              </span>
            </div>

            {/* Quote */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border border-rose-100 text-center space-y-3">

              <p className="text-base sm:text-lg font-serif italic text-rose-700">
                "Every single moment with you is a memory I want to keep forever..."
              </p>

              <div className="flex justify-center gap-2 text-xs text-amber-700">
                <Music className="w-3.5 h-3.5" />

                <span>
                  Playing: Romantic Acoustic Guitar
                </span>
              </div>
            </div>

            {/* Photos */}
            <div className="grid grid-cols-3 gap-3">

              <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform -rotate-2 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80"
                  alt="Romantic memory preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform rotate-1 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=400&q=80"
                  alt="Celebration memory preview"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 transform -rotate-1 hover:rotate-0 transition-transform">
                <img
                  src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80"
                  alt="Special memory preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Preview Footer */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">

              <span>
                🎁 Interactive Surprise Reveal
              </span>

              <Link
                href="/create"
                className="text-rose-600 font-semibold flex items-center gap-1 hover:text-rose-700 transition-colors"
              >
                Try Live Creation

                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =========================================
          OCCASIONS
      ========================================= */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

          <div className="text-center space-y-3">

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-rose-600 text-xs font-semibold uppercase tracking-wider">
              <Gift className="w-3.5 h-3.5 text-amber-500" />

              Choose Your Moment
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Celebrate Every Milestone
            </h2>

            <p className="text-slate-500 text-sm max-w-xl mx-auto leading-relaxed">
              Choose an occasion and create a personalized digital
              surprise with beautiful templates, animations, music,
              and memories.
            </p>
          </div>

          {/* Occasion Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">

            {OCCASIONS.map((occ) => {
              const Icon = occ.icon;

              return (
                <Link
                  key={occ.id}
                  href={`/create?occasion=${occ.id}`}
                  className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-rose-300 hover:shadow-lg hover:-translate-y-1 transition-all text-left space-y-3"
                >

                  <div className="flex items-center justify-between">

                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${occ.color} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <span className="text-lg">
                      {occ.emoji}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900 text-base group-hover:text-rose-600 transition-colors">
                      {occ.label}
                    </h3>

                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {occ.animationStyle}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          FEATURES
      ========================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Heading */}
        <div className="text-center space-y-3">

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />

            <span>Why WishMakerz Feels Like A Gift</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Designed To Be An Emotional Experience
          </h2>

          <p className="text-slate-500 text-sm max-w-2xl mx-auto">
            Not just a static webpage, but an interactive journey
            filled with music, motion, and memories.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {[
            {
              icon: BookOpen,
              color: 'text-rose-600',
              bg: 'bg-rose-50',
              border: 'hover:border-rose-300',
              title: 'Story Mode Editor',
              desc: 'Guide your recipient through sequential chapters of your relationship, complete with photos, titles, and personal memories.',
            },
            {
              icon: Gift,
              color: 'text-amber-600',
              bg: 'bg-amber-50',
              border: 'hover:border-amber-300',
              title: 'Surprise Reveal Box',
              desc: 'Present your recipient with an interactive gift or envelope. A countdown, animation, and surprise reveal make the moment memorable.',
            },
            {
              icon: Music,
              color: 'text-orange-600',
              bg: 'bg-orange-50',
              border: 'hover:border-orange-300',
              title: 'Floating Soundtrack',
              desc: 'Upload custom MP3 audio or choose a suitable track with a simple floating music player.',
            },
            {
              icon: Clock,
              color: 'text-blue-600',
              bg: 'bg-blue-50',
              border: 'hover:border-blue-300',
              title: 'Memory Timeline',
              desc: 'Highlight important dates, milestones, and cherished memories with an elegant visual timeline.',
            },
            {
              icon: Lock,
              color: 'text-indigo-600',
              bg: 'bg-indigo-50',
              border: 'hover:border-indigo-300',
              title: 'Private & Secure',
              desc: 'Protect personal wishes with password security and include private notes for your recipient.',
            },
            {
              icon: Share2,
              color: 'text-emerald-600',
              bg: 'bg-emerald-50',
              border: 'hover:border-emerald-300',
              title: 'Easy Sharing',
              desc: 'Create a unique wish link and share your digital surprise easily through WhatsApp or a QR code.',
            },
          ].map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  margin: '-50px',
                }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.05,
                }}
                className={`p-6 rounded-3xl bg-white border border-slate-200 space-y-4 shadow-sm hover:shadow-lg ${feature.border} hover:-translate-y-1 transition-all`}
              >

                <div
                  className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center ${feature.color}`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================
          CTA
      ========================================= */}
      <section className="py-20 max-w-5xl mx-auto px-4">

        <div className="relative rounded-3xl p-10 sm:p-16 text-center space-y-6 shadow-xl overflow-hidden bg-gradient-to-br from-rose-500 to-amber-400">

          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-2xl" />

          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-2xl" />

          <div className="relative z-10 space-y-5 max-w-2xl mx-auto">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-white text-xs font-semibold">
              <Heart className="w-4 h-4 fill-white" />

              Make It Personal
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              Ready To Surprise Someone Special? ❤️
            </h2>

            <p className="text-white/90 text-sm sm:text-base">
              Create a beautiful digital memory they can
              open, experience, and remember forever.
            </p>

            <div className="pt-2">

              <Link
                href="/create"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-rose-600 font-black text-lg shadow-xl hover:bg-slate-50 hover:scale-105 transition-all gap-2"
              >
                <Sparkles className="w-5 h-5 text-amber-500 group-hover:rotate-12 transition-transform" />

                <span>
                  Create Your Digital Surprise
                </span>

                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}