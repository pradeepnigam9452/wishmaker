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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span>Story Mode Chapters</span>
          </h3>
          <p className="text-xs text-slate-500">
            Create a visual narrative experience with sequential cards and photos.
          </p>
        </div>

        <button
          type="button"
          onClick={addStoryItem}
          className="px-3.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-xs shadow-xs transition-all flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Add Chapter
        </button>
      </div>

      {story.length === 0 ? (
        <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl text-center bg-slate-50 space-y-2.5">
          <div className="w-10 h-10 rounded-full bg-rose-100 text-rose-500 mx-auto flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">No Story Chapters Added Yet</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-0.5">
              Add story chapters to guide your recipient through a heartwarming digital story.
            </p>
          </div>
          <button
            type="button"
            onClick={addStoryItem}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-rose-500" /> Start Story
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {story.map((item, index) => (
            <div
              key={item.id || index}
              className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative group shadow-2xs"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Story Chapter #{index + 1}</span>
                </span>

                <div className="flex items-center gap-1">
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => moveItem(index, -1)}
                      className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs"
                      title="Move Up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {index < story.length - 1 && (
                    <button
                      type="button"
                      onClick={() => moveItem(index, 1)}
                      className="p-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs"
                      title="Move Down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => removeItem(index)}
                    className="p-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs ml-1"
                    title="Delete Chapter"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {/* Image Selection */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-700">
                    Story Image
                  </label>
                  {item.image ? (
                    <div className="relative rounded-xl overflow-hidden aspect-video border border-slate-200 bg-slate-100">
                      <img src={item.image} alt="Story" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => updateItem(index, 'image', '')}
                        className="absolute top-1 right-1 p-1 bg-white/90 rounded-full text-red-600 hover:text-red-700 shadow-xs"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      {uploadedImages.length > 0 ? (
                        <div className="grid grid-cols-3 gap-1 max-h-24 overflow-y-auto p-1 bg-slate-50 rounded-xl border border-slate-200">
                          {uploadedImages.map((imgUrl, imgIdx) => (
                            <button
                              key={imgIdx}
                              type="button"
                              onClick={() => updateItem(index, 'image', imgUrl)}
                              className="aspect-square rounded-lg overflow-hidden border border-slate-200 hover:border-rose-500 focus:outline-none"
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
                        className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
                      />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="md:col-span-2 space-y-2">
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Chapter Title
                    </label>
                    <input
                      type="text"
                      value={item.title || ''}
                      onChange={(e) => updateItem(index, 'title', e.target.value)}
                      placeholder="e.g. Our First Trip Together 📸"
                      className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs font-semibold placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Chapter Message
                    </label>
                    <textarea
                      rows={2}
                      value={item.description || ''}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      placeholder="Describe what made this moment so special..."
                      className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs leading-relaxed placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-rose-500 resize-none"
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
