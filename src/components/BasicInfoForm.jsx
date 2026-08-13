'use client';

import { User, Heart, Sparkles, MessageSquare } from 'lucide-react';

export default function BasicInfoForm({ formData, onChange }) {
  const handleInputChange = (field, value) => {
    onChange({ [field]: value });
  };

  const sampleMessages = [
    "Every moment with you is a memory I want to keep forever...",
    "Wishing you a year filled with endless laughter, boundless joy, and success!",
    "Thank you for being the most incredible person in my life.",
    "From day one to forever, you hold a special place in my heart."
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Basic Information</span>
          <span className="text-xs font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">Step 2</span>
        </h3>
        <p className="text-sm text-slate-400">
          Enter who this special wish is for and write your heartfelt personal message.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Your Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Your Name <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={formData.senderName || ''}
              onChange={(e) => handleInputChange('senderName', e.target.value)}
              placeholder="e.g. Pradeep"
              maxLength={40}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 text-sm transition-all"
            />
          </div>
          <p className="text-[11px] text-slate-400">This will appear in "From [Your Name]"</p>
        </div>

        {/* Recipient Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Recipient Name <span className="text-rose-400">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-rose-400">
              <Heart className="w-4 h-4 fill-rose-400/20" />
            </div>
            <input
              type="text"
              value={formData.recipientName || ''}
              onChange={(e) => handleInputChange('recipientName', e.target.value)}
              placeholder="e.g. Priya"
              maxLength={40}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 text-sm transition-all"
            />
          </div>
          <p className="text-[11px] text-slate-400">The person receiving this digital surprise</p>
        </div>
      </div>

      {/* Wish Title */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Wish Title <span className="text-rose-400">*</span>
          </label>
          <span className="text-[11px] text-slate-400">
            {(formData.title || '').length}/60
          </span>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="e.g. Happy Anniversary ❤️ or Happy 25th Birthday!"
            maxLength={60}
            className="w-full pl-9 pr-4 py-2.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 text-sm transition-all"
          />
        </div>
      </div>

      {/* Personal Message */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
            Personal Message <span className="text-rose-400">*</span>
          </label>
          <span className="text-[11px] text-slate-400">
            {(formData.message || '').length}/800
          </span>
        </div>
        <div className="relative">
          <textarea
            rows={4}
            value={formData.message || ''}
            onChange={(e) => handleInputChange('message', e.target.value)}
            placeholder="Write your heart out... (e.g. Every moment with you is a memory I want to keep forever...)"
            maxLength={800}
            className="w-full p-3.5 bg-slate-900/80 border border-slate-700/80 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 focus:border-rose-500 text-sm leading-relaxed transition-all resize-none"
          />
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="p-3 bg-slate-900/40 rounded-xl border border-slate-800 space-y-2">
        <div className="flex items-center gap-1.5 text-xs text-amber-300 font-medium">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Need inspiration? Tap a sample message:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {sampleMessages.map((msg, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleInputChange('message', msg)}
              className="text-xs text-left text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 px-2.5 py-1.5 rounded-lg border border-slate-700/50 transition-colors"
            >
              {`${msg.slice(0, 45)}...`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
