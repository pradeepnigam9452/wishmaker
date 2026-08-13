'use client';

import { Plus, Trash2, ArrowUp, ArrowDown, Calendar, Milestone } from 'lucide-react';

export default function TimelineBuilder({ timeline = [], uploadedImages = [], onChange }) {
  const addTimelineItem = () => {
    const newItem = {
      id: 'time-' + Math.random().toString(36).substring(2, 9),
      date: '2024 ❤️',
      title: 'A Beautiful Memory',
      description: 'The moment we realized how much we mean to each other.',
      image: ''
    };
    onChange([...timeline, newItem]);
  };

  const updateItem = (index, field, value) => {
    const updated = [...timeline];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeItem = (index) => {
    const updated = [...timeline];
    updated.splice(index, 1);
    onChange(updated);
  };

  const moveItem = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= timeline.length) return;
    const updated = [...timeline];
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
            <span>Memory Timeline Builder</span>
            <span className="text-xs font-normal bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              Timeline ✨
            </span>
          </h3>
          <p className="text-sm text-slate-400">
            Chart out key milestones, years, or special dates chronologically.
          </p>
        </div>

        <button
          type="button"
          onClick={addTimelineItem}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-white font-medium text-xs shadow-md hover:scale-105 transition-all flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Add Timeline Milestone
        </button>
      </div>

      {timeline.length === 0 ? (
        <div className="p-8 border-2 border-dashed border-slate-800 rounded-2xl text-center bg-slate-900/40 space-y-3">
          <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 mx-auto flex items-center justify-center">
            <Milestone className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">No Timeline Milestones Added Yet</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
              Add dates or years to display a beautiful vertical memory timeline on your generated wish page.
            </p>
          </div>
          <button
            type="button"
            onClick={addTimelineItem}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium border border-slate-700 transition-colors inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4 text-amber-400" /> Add Milestone
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {timeline.map((item, index) => (
            <div
              key={item.id || index}
              className="p-5 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-3 relative group"
            >
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-amber-400" />
                  <input
                    type="text"
                    value={item.date || ''}
                    onChange={(e) => updateItem(index, 'date', e.target.value)}
                    placeholder="e.g. June 2022 ❤️"
                    className="px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-amber-300 text-xs font-bold w-36 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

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
                  {index < timeline.length - 1 && (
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
                    title="Delete Milestone"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    value={item.title || ''}
                    onChange={(e) => updateItem(index, 'title', e.target.value)}
                    placeholder="e.g. We First Met"
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-semibold placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description || ''}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    placeholder="e.g. That magical coffee date where everything started."
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
