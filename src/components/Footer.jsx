'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Sparkles, Gift, Lock, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname?.startsWith('/wish/')) {
    return null;
  }

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-rose-500 to-amber-400 flex items-center justify-center shadow-md">
                <Heart className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight">
                WishMakerz <span className="text-rose-500">❤️</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Transform moments into timeless digital surprises. Craft customized, interactive celebration experiences with personalized photos, music, timelines, and secret reveals.
            </p>
            <div className="flex items-center gap-2 text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Make Every Wish A Memory</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-rose-400 transition-colors flex items-center gap-2">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link href="/create" className="hover:text-rose-400 transition-colors flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Create Wish Wizard</span>
                </Link>
              </li>
              <li>
                <Link href="/examples" className="hover:text-rose-400 transition-colors flex items-center gap-2">
                  <Gift className="w-3.5 h-3.5 text-pink-400" />
                  <span>Interactive Examples</span>
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-rose-400 transition-colors flex items-center gap-2">
                  <Lock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Admin Dashboard</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Occasions */}
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Popular Occasions</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>🎂 Birthday Surprises</li>
              <li>❤️ Romantic Love Messages</li>
              <li>💍 Anniversary Celebrations</li>
              <li>💐 Proposal Keepsakes</li>
              <li>👫 Friendship Tributes</li>
              <li>🎓 Graduation Milestones</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} WishMakerz. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Secure Cloud Storage
            </span>
            <span>Made with ❤️ for special moments</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
