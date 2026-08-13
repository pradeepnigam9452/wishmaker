'use client';

import { Gift, Lock, Key, Mail, Clock, Eye, Sparkles } from 'lucide-react';

export default function SurpriseRevealSettings({
  surpriseReveal = {},
  passwordProtected = false,
  password = '',
  secretMessage = {},
  countdown = {},
  onChange
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Surprise & Security Settings</span>
          <span className="text-xs font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">Step 9</span>
        </h3>
        <p className="text-sm text-slate-400">
          Add interactive unboxing reveals, secret notes, password locks, and countdown timers.
        </p>
      </div>

      {/* 1. Surprise Reveal Box */}
      <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Surprise Reveal Unboxing Screen</h4>
              <p className="text-xs text-slate-400">Recipient sees a wrapped gift / envelope before unveiling content</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={surpriseReveal.enabled !== false}
              onChange={(e) =>
                onChange('surpriseReveal', { ...surpriseReveal, enabled: e.target.checked })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
          </label>
        </div>

        {surpriseReveal.enabled !== false && (
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Envelope / Gift Box Teaser Text</label>
              <input
                type="text"
                value={surpriseReveal.boxText || ''}
                onChange={(e) =>
                  onChange('surpriseReveal', { ...surpriseReveal, boxText: e.target.value })
                }
                placeholder="e.g. Someone made something special for you..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Open Button Text</label>
              <input
                type="text"
                value={surpriseReveal.buttonText || ''}
                onChange={(e) =>
                  onChange('surpriseReveal', { ...surpriseReveal, buttonText: e.target.value })
                }
                placeholder="e.g. Open Your Surprise ❤️"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Password Protection */}
      <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Password Protection</h4>
              <p className="text-xs text-slate-400">Only people with the password can open and view this wish</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(passwordProtected)}
              onChange={(e) => onChange('passwordProtected', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {passwordProtected && (
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="block text-xs font-medium text-slate-300">Set Secret Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                value={password || ''}
                onChange={(e) => onChange('password', e.target.value)}
                placeholder="Enter secret password (e.g. 1234 or love2026)"
                className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Secret Message Card */}
      <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Optional Secret Message</h4>
              <p className="text-xs text-slate-400">An additional hidden envelope note revealed at the bottom of the page</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={secretMessage.enabled || false}
              onChange={(e) =>
                onChange('secretMessage', { ...secretMessage, enabled: e.target.checked })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
          </label>
        </div>

        {secretMessage.enabled && (
          <div className="space-y-3 pt-2 border-t border-slate-800">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Secret Envelope Title</label>
              <input
                type="text"
                value={secretMessage.title || ''}
                onChange={(e) =>
                  onChange('secretMessage', { ...secretMessage, title: e.target.value })
                }
                placeholder="e.g. 💌 One More Thing..."
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Secret Note Content</label>
              <textarea
                rows={3}
                value={secretMessage.content || ''}
                onChange={(e) =>
                  onChange('secretMessage', { ...secretMessage, content: e.target.value })
                }
                placeholder="Write your secret note here..."
                className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs leading-relaxed resize-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. Event Countdown Timer */}
      <div className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Event Countdown Timer</h4>
              <p className="text-xs text-slate-400">Live ticking countdown clock for upcoming dates</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={countdown.enabled || false}
              onChange={(e) =>
                onChange('countdown', { ...countdown, enabled: e.target.checked })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
          </label>
        </div>

        {countdown.enabled && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Countdown Title</label>
              <input
                type="text"
                value={countdown.title || ''}
                onChange={(e) =>
                  onChange('countdown', { ...countdown, title: e.target.value })
                }
                placeholder="e.g. Countdown to Our Anniversary"
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-300">Target Date & Time</label>
              <input
                type="datetime-local"
                value={
                  countdown.targetDate
                    ? new Date(countdown.targetDate).toISOString().slice(0, 16)
                    : ''
                }
                onChange={(e) =>
                  onChange('countdown', { ...countdown, targetDate: e.target.value })
                }
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
