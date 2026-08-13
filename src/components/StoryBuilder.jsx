'use client';

import { Plus, Trash2, ArrowUp, ArrowDown, Image as ImageIcon, BookOpen } from 'lucide-react';

export default function StoryBuilder({ story = [], uploadedImages = [], onChange }) {
  const addStoryItem = () => {
    const newItem = {
      id: 'story-' + Math.random().toString(36).substring(2, 9),
      title: 'Our Special Memory 📸',
      description: 'A moment I will cherish forever...',
      image: uploadedImages[story.length % Math.max(uploadedImages.length, 1)] || '',
    };
    onChange([...story, newItem]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...story];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeItem = (index) => {
    const updated = [...story];
    updated.splice(index, 1);
    onChange(updated);
  };

  const moveItem = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= story.length) return;
    const updated = [...story];
    const temp = updated[index];
    updated[index] = updated[newIndex];
    updated[newIndex] = temp;
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span>Story Mode Editor</span>
            <span className="text-xs font-normal bg-rose-500/20 text-rose-300 border border-rose-500/30 px-2.5 py-0.5 rounded-full">
              Main Feature ✨
            </span>
          </h3>
          <p className="text-sm text-slate-400">
            Create a visual narrative experience with sequential cards, photos, and heartfelt memories.
          </p>
        </div>

        <button
          type="button"
          onClick={addStoryItem}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-medium text-xs shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Story Card
        </button>
      </div>

      {story.length === 0 ? (
        <div className="p-8 border-2 border-dashed border-slate-800 rounded-2xl text-center bg-slate-900/40 space-y-3">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 mx-auto flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">No Story Cards Added Yet</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
              Add story cards to guide your recipient through a heartwarming digital storybook of your relationship or friendship.
            </p>
          </div>
          <button
            type="button"
            onClick={addStoryItem}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-rose-400" /> Start Building Story
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {story.map((item, index) => (
            <div
              key={item.id || index}
              className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-4 relative group"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <span className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Story Chapter #{index + 1}</span>
                </span>

                <div className="flex items-center gap-1">
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => moveItem(index, -1)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {index < story.length - 1 && (
                    <button
                      type="button"
                      onClick={() => moveItem(index, 1)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs ml-1"
                    title="Delete Chapter"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Image Selection */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Story Image
                  </label>
                  {item.image ? (
                    <div className="relative rounded-xl overflow-hidden aspect-video border border-slate-800 bg-slate-950">
                      <img src={item.image} alt="Story" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => updateItem(index, 'image', '')}
                        className="absolute top-1 right-1 p-1 bg-slate-900/80 rounded-full text-rose-400 hover:text-white"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {uploadedImages.length > 0 ? (
                        <div className="grid grid-cols-3 gap-1.5 max-h-28 overflow-y-auto p-1 bg-slate-950 rounded-xl border border-slate-800">
                          {uploadedImages.map((imgUrl, imgIdx) => (
                            <button
                              key={imgIdx}
                              type="button"
                              onClick={() => updateItem(index, 'image', imgUrl)}
                              className="aspect-square rounded-lg overflow-hidden border border-slate-800 hover:border-rose-500 focus:outline-none"
                            >
                              <img src={imgUrl} alt="Choice" className="w-full h-full object-cover" />
                            </button>
                          ))}
                        </div>
                      ) : null}
                      <input
                        type="text"
                        value={item.image || ''}
                        onChange={(e) => updateItem(index, 'image', e.target.value)}
                        placeholder="Paste image URL..."
                        className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-rose-500"
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="md:col-span-2 space-y-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Chapter Title
                    </label>
                    <input
                      type="text"
                      value={item.title || ''}
                      onChange={(e) => updateItem(index, 'title', e.target.value)}
                      placeholder="e.g. Our First Trip Together 📸"
                      className="w-full px-3.5 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-semibold placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Chapter Description / Message
                    </label>
                    <textarea
                      rows={2}
                      value={item.description || ''}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      placeholder="Describe what made this moment so special..."
                      className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs leading-relaxed placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-rose-500 resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
