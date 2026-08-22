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
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span>Surprise & Security Settings</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Add interactive unboxing reveals, secret notes, password locks, and countdown timers.
        </p>
      </div>

      {/* 1. Surprise Reveal Box */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-500 flex items-center justify-center">
              <Gift className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Surprise Reveal Unboxing Screen</h4>
              <p className="text-xs text-slate-500">Recipient sees a wrapped gift / envelope before unveiling content</p>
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
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-500"></div>
          </label>
        </div>

        {surpriseReveal.enabled !== false && (
          <div className="space-y-3 pt-2.5 border-t border-slate-200">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Envelope / Gift Box Teaser Text</label>
              <input
                type="text"
                value={surpriseReveal.boxText || ''}
                onChange={(e) =>
                  onChange('surpriseReveal', { ...surpriseReveal, boxText: e.target.value })
                }
                placeholder="e.g. Someone made something special for you..."
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Open Button Text</label>
              <input
                type="text"
                value={surpriseReveal.buttonText || ''}
                onChange={(e) =>
                  onChange('surpriseReveal', { ...surpriseReveal, buttonText: e.target.value })
                }
                placeholder="e.g. Open Your Surprise ❤️"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* 2. Password Protection */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Password Protection</h4>
              <p className="text-xs text-slate-500">Only people with the password can open and view this wish</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(passwordProtected)}
              onChange={(e) => onChange('passwordProtected', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        {passwordProtected && (
          <div className="space-y-2 pt-2.5 border-t border-slate-200">
            <label className="block text-xs font-semibold text-slate-700">Set Secret Password</label>
            <div className="relative">
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="password"
                value={password || ''}
                onChange={(e) => onChange('password', e.target.value)}
                placeholder="Enter secret password (e.g. 1234 or love2026)"
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* 3. Secret Message Card */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Optional Secret Message</h4>
              <p className="text-xs text-slate-500">An additional hidden envelope note revealed at the bottom of the page</p>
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
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500"></div>
          </label>
        </div>

        {secretMessage.enabled && (
          <div className="space-y-3 pt-2.5 border-t border-slate-200">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Secret Envelope Title</label>
              <input
                type="text"
                value={secretMessage.title || ''}
                onChange={(e) =>
                  onChange('secretMessage', { ...secretMessage, title: e.target.value })
                }
                placeholder="e.g. 💌 One More Thing..."
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-pink-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Secret Note Content</label>
              <textarea
                rows={3}
                value={secretMessage.content || ''}
                onChange={(e) =>
                  onChange('secretMessage', { ...secretMessage, content: e.target.value })
                }
                placeholder="Write your secret note here..."
                className="w-full p-3 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs leading-relaxed resize-none focus:ring-1 focus:ring-pink-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>

      {/* 4. Event Countdown Timer */}
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3.5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900">Event Countdown Timer</h4>
              <p className="text-xs text-slate-500">Live ticking countdown clock for upcoming dates</p>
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
            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
          </label>
        </div>

        {countdown.enabled && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2.5 border-t border-slate-200">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Countdown Title</label>
              <input
                type="text"
                value={countdown.title || ''}
                onChange={(e) =>
                  onChange('countdown', { ...countdown, title: e.target.value })
                }
                placeholder="e.g. Countdown to Our Anniversary"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-slate-700">Target Date & Time</label>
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
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
