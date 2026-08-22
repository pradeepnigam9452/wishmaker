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
    <div className="space-y-5">
      <div>
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span>Personal Message & Names</span>
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Enter who this special wish is for and write your heartfelt message.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Your Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Your Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              value={formData.senderName || ''}
              onChange={(e) => handleInputChange('senderName', e.target.value)}
              placeholder="e.g. Rahul"
              maxLength={40}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all shadow-xs"
            />
          </div>
          <p className="text-[11px] text-slate-400">This will appear in "From [Your Name]"</p>
        </div>

        {/* Recipient Name */}
        <div className="space-y-1.5">
          <label className="block text-xs font-semibold text-slate-700">
            Recipient Name <span className="text-rose-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-rose-500">
              <Heart className="w-4 h-4 fill-rose-500/20" />
            </div>
            <input
              type="text"
              value={formData.recipientName || ''}
              onChange={(e) => handleInputChange('recipientName', e.target.value)}
              placeholder="e.g. Sneha"
              maxLength={40}
              className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all shadow-xs"
            />
          </div>
          <p className="text-[11px] text-slate-400">The person receiving this digital surprise</p>
        </div>
      </div>

      {/* Wish Title */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-700">
            Wish Title <span className="text-rose-500">*</span>
          </label>
          <span className="text-[11px] text-slate-400">
            {(formData.title || '').length}/60
          </span>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-amber-500">
            <Sparkles className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={formData.title || ''}
            onChange={(e) => handleInputChange('title', e.target.value)}
            placeholder="e.g. Happy Anniversary ❤️ or Happy 25th Birthday!"
            maxLength={60}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm transition-all shadow-xs"
          />
        </div>
      </div>

      {/* Personal Message */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-slate-700">
            Personal Message <span className="text-rose-500">*</span>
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
            placeholder="Write your personal message here..."
            maxLength={800}
            className="w-full p-3 bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 text-sm leading-relaxed transition-all resize-none shadow-xs"
          />
        </div>
      </div>

      {/* Quick Prompts */}
      <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold">
          <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
          <span>Need inspiration? Click any message to use:</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sampleMessages.map((msg, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleInputChange('message', msg)}
              className="text-xs text-left text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 transition-colors shadow-2xs"
            >
              {`${msg.slice(0, 48)}...`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
