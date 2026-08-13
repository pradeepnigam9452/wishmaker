'use client';

import { useState, useEffect } from 'react';
import { formatTimeRemaining } from '@/lib/utils';
import { Clock, Sparkles } from 'lucide-react';

export default function CountdownTimer({ targetDate, title = 'Countdown to the Special Day' }) {
  const [timeLeft, setTimeLeft] = useState(() => formatTimeRemaining(targetDate));

  useEffect(() => {
    if (!targetDate) return;
    const interval = setInterval(() => {
      setTimeLeft(formatTimeRemaining(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (!targetDate) return null;

  return (
    <div className="max-w-xl mx-auto my-8 px-4">
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl text-center space-y-4 relative overflow-hidden">
        <div className="flex items-center justify-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
          <Clock className="w-4 h-4 animate-spin" style={{ animationDuration: '8s' }} />
          <span>{title}</span>
        </div>

        {timeLeft.isPast ? (
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-rose-400">🎉 Today Is The Day! 🎉</h3>
            <p className="text-xs text-slate-300">The wait is over! Let the celebration begin!</p>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto">
            {[
              { label: 'Days', val: timeLeft.days },
              { label: 'Hours', val: timeLeft.hours },
              { label: 'Minutes', val: timeLeft.minutes },
              { label: 'Seconds', val: timeLeft.seconds }
            ].map((unit, idx) => (
              <div
                key={idx}
                className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 flex flex-col items-center justify-center"
              >
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {String(unit.val).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-400 uppercase tracking-wider mt-1">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
