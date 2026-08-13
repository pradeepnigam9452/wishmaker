'use client';

import CustomTemplate from './templates/CustomTemplate';
import LoveScrapbookTemplate from './templates/LoveScrapbookTemplate';
import RomanticTemplate from './templates/RomanticTemplate';
import BirthdayTemplate from './templates/BirthdayTemplate';
import AnniversaryTemplate from './templates/AnniversaryTemplate';
import FriendshipTemplate from './templates/FriendshipTemplate';
import GraduationTemplate from './templates/GraduationTemplate';
import MinimalTemplate from './templates/MinimalTemplate';

export default function WishPreview({ formData }) {
  const wish = {
    slug: 'preview-wish',
    occasion: formData.occasion || 'Birthday',
    senderName: formData.senderName || 'Your Name',
    recipientName: formData.recipientName || 'Recipient Name',
    title: formData.title || 'Wish Title Here ❤️',
    message: formData.message || 'Your personal message will be displayed here beautifully...',
    images: formData.images || [],
    music: formData.music || {},
    theme: formData.theme || 'Romantic',
    template: formData.template || 'Romantic',
    customColors: formData.customColors || {},
    story: formData.story || [],
    timeline: formData.timeline || [],
    secretMessage: formData.secretMessage || {},
    surpriseReveal: formData.surpriseReveal || {},
    countdown: formData.countdown || {},
  };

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
    <div className="w-full h-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl relative">
      {/* Live Preview Header Bar */}
      <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>
          <span className="text-[11px] font-mono text-slate-400 ml-2">Live Preview Mode</span>
        </div>
        <span className="text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2 py-0.5 rounded-full uppercase">
          {wish.template} Template
        </span>
      </div>

      {/* Preview Content Container */}
      <div className="overflow-y-auto max-h-[calc(100vh-180px)] p-2">
        <div className="scale-90 transform-gpu origin-top">
          {renderTemplate()}
        </div>
      </div>
    </div>
  );
}
