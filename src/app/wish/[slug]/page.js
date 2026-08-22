'use client';

import { useState, useEffect, use } from 'react';
import SurpriseReveal from '@/components/SurpriseReveal';
import FloatingMusicPlayer from '@/components/FloatingMusicPlayer';
import ShareModal from '@/components/ShareModal';

import CustomTemplate from '@/components/templates/CustomTemplate';
import LoveScrapbookTemplate from '@/components/templates/LoveScrapbookTemplate';
import RomanticTemplate from '@/components/templates/RomanticTemplate';
import BirthdayTemplate from '@/components/templates/BirthdayTemplate';
import AnniversaryTemplate from '@/components/templates/AnniversaryTemplate';
import FriendshipTemplate from '@/components/templates/FriendshipTemplate';
import GraduationTemplate from '@/components/templates/GraduationTemplate';
import MinimalTemplate from '@/components/templates/MinimalTemplate';

import { Lock, Key, Loader2, Share2, Sparkles, Heart } from 'lucide-react';

export default function GeneratedWishPage({ params }) {
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;

  const [wish, setWish] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Password Protection State
  const [isPasswordUnlocked, setIsPasswordUnlocked] = useState(false);
  const [inputPassword, setInputPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isVerifyingPassword, setIsVerifyingPassword] = useState(false);

  // Surprise Reveal State
  const [isSurpriseRevealed, setIsSurpriseRevealed] = useState(false);

  // Share Modal State
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    async function fetchWish() {
      try {
        const res = await fetch(`/api/wishes/${slug}`);
        const data = await res.json();
        if (data.success && data.wish) {
          setWish(data.wish);
          if (!data.wish.passwordProtected) {
            setIsPasswordUnlocked(true);
          }
          if (!data.wish.surpriseReveal?.enabled) {
            setIsSurpriseRevealed(true);
          }
        } else {
          // Check local storage backup
          let foundInLocal = null;
          try {
            const recent = JSON.parse(localStorage.getItem('wishmaker_recent_wishes') || '[]');
            foundInLocal = recent.find((w) => w.slug === slug);
          } catch (e) {}

          if (foundInLocal) {
            setWish(foundInLocal);
            if (!foundInLocal.passwordProtected) setIsPasswordUnlocked(true);
            if (!foundInLocal.surpriseReveal?.enabled) setIsSurpriseRevealed(true);
            
            // Re-sync to server in background
            fetch('/api/wishes', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(foundInLocal),
            }).catch(() => {});
          } else {
            setError('Wish not found or may have been deleted.');
          }
        }
      } catch (err) {
        console.error('Error loading wish:', err);
        // Check local storage backup on network error
        let foundInLocal = null;
        try {
          const recent = JSON.parse(localStorage.getItem('wishmaker_recent_wishes') || '[]');
          foundInLocal = recent.find((w) => w.slug === slug);
        } catch (e) {}

        if (foundInLocal) {
          setWish(foundInLocal);
          if (!foundInLocal.passwordProtected) setIsPasswordUnlocked(true);
          if (!foundInLocal.surpriseReveal?.enabled) setIsSurpriseRevealed(true);
        } else {
          setError('Failed to load this wish. Please check your connection.');
        }
      } finally {
        setLoading(false);
      }
    }

    fetchWish();
  }, [slug]);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordError('');
    setIsVerifyingPassword(true);

    try {
      const res = await fetch('/api/wishes/verify-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, password: inputPassword }),
      });

      const data = await res.json();
      if (data.success && data.valid) {
        setIsPasswordUnlocked(true);
      } else {
        setPasswordError('Incorrect password. Please try again.');
      }
    } catch (err) {
      console.error('Password verification error:', err);
      setPasswordError('Verification failed. Try again.');
    } finally {
      setIsVerifyingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center space-y-4">
        <Loader2 className="w-10 h-10 text-rose-500 animate-spin" />
        <p className="text-sm text-slate-400 font-medium">Unwrapping digital surprise...</p>
      </div>
    );
  }

  if (error || !wish) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-3xl bg-rose-500/10 text-rose-500 flex items-center justify-center">
          <Heart className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold">Wish Not Found</h2>
        <p className="text-sm text-slate-400 max-w-sm">{error || 'This digital wish URL is invalid or no longer exists.'}</p>
        <a href="/" className="px-6 py-2.5 rounded-full bg-rose-500 text-white font-bold text-xs">
          Return to WishMakerz
        </a>
      </div>
    );
  }

  // 1. Password Protection Check Screen
  if (wish.passwordProtected && !isPasswordUnlocked) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-md w-full text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center border border-indigo-500/30">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white">🔐 Private Wish</h2>
            <p className="text-xs text-slate-400">
              {wish.senderName} protected this surprise with a password.
            </p>
          </div>

          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
              <input
                type="password"
                required
                value={inputPassword}
                onChange={(e) => setInputPassword(e.target.value)}
                placeholder="Enter secret password"
                className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {passwordError && (
              <p className="text-xs text-red-400 font-medium">{passwordError}</p>
            )}

            <button
              type="submit"
              disabled={isVerifyingPassword}
              className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-2"
            >
              {isVerifyingPassword ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Unlock Surprise ❤️'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Render Template Component
  const renderTemplate = () => {
    switch (wish.template) {
      case 'Custom':
        return <CustomTemplate wish={wish} />;
      case 'LoveScrapbook':
        return <LoveScrapbookTemplate wish={wish} />;
      case 'Birthday':
        return <BirthdayTemplate wish={wish} />;
      case 'Anniversary':
        return <AnniversaryTemplate wish={wish} />;
      case 'Friendship':
        return <FriendshipTemplate wish={wish} />;
      case 'Graduation':
        return <GraduationTemplate wish={wish} />;
      case 'Minimal':
        return <MinimalTemplate wish={wish} />;
      case 'Romantic':
      default:
        return <RomanticTemplate wish={wish} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* 2. Interactive Surprise Reveal Box Overlay */}
      {wish.surpriseReveal?.enabled && !isSurpriseRevealed && (
        <SurpriseReveal
          senderName={wish.senderName}
          recipientName={wish.recipientName}
          boxText={wish.surpriseReveal.boxText}
          buttonText={wish.surpriseReveal.buttonText}
          onReveal={() => setIsSurpriseRevealed(true)}
        />
      )}

      {/* 3. Main Wish Celebration Template */}
      {renderTemplate()}

      {/* 4. Floating Sound Track Player */}
      {wish.music?.url && (
        <FloatingMusicPlayer
          audioUrl={wish.music.url}
          autoPlay={wish.music.autoPlayTrigger !== 'After first interaction'}
        />
      )}

      {/* 5. Floating Share Button */}
      <button
        type="button"
        onClick={() => setIsShareOpen(true)}
        className="fixed bottom-6 left-6 z-40 p-3.5 rounded-full bg-slate-900/90 text-slate-200 hover:text-white border border-slate-700 shadow-2xl backdrop-blur-md transition-all hover:scale-105 flex items-center gap-2 text-xs font-bold"
      >
        <Share2 className="w-4 h-4 text-rose-400" />
        <span className="hidden sm:inline">Share Wish</span>
      </button>

      {/* Share Modal Popup */}
      <ShareModal
        wishUrl={`/wish/${wish.slug}`}
        recipientName={wish.recipientName}
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </div>
  );
}
