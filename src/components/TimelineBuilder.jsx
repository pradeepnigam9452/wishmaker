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
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <span>Memory Timeline Milestones</span>
          </h3>
          <p className="text-xs text-slate-500">
            Chart out key milestones, years, or special dates chronologically.
          </p>
        </div>

        <button
          type="button"
          onClick={addTimelineItem}
          className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs shadow-xs transition-all flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" /> Add Milestone
        </button>
      </div>

      {timeline.length === 0 ? (
        <div className="p-6 border-2 border-dashed border-slate-200 rounded-2xl text-center bg-slate-50 space-y-2.5">
          <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 mx-auto flex items-center justify-center">
            <Milestone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800">No Milestones Added Yet</h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mt-0.5">
              Add dates or years to display a vertical memory timeline on your wish page.
            </p>
          </div>
          <button
            type="button"
            onClick={addTimelineItem}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold border border-slate-200 shadow-2xs inline-flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5 text-amber-500" /> Add Milestone
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {timeline.map((item, index) => (
            <div
              key={item.id || index}
              className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 relative group shadow-2xs"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <input
                    type="text"
                    value={item.date || ''}
                    onChange={(e) => updateItem(index, 'date', e.target.value)}
                    placeholder="e.g. June 2022 ❤️"
                    className="px-2.5 py-1 bg-slate-50 border border-slate-300 rounded-lg text-slate-900 text-xs font-bold w-32 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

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
                  {index < timeline.length - 1 && (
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
                    title="Delete Milestone"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Milestone Title
                  </label>
                  <input
                    type="text"
                    value={item.title || ''}
                    onChange={(e) => updateItem(index, 'title', e.target.value)}
                    placeholder="e.g. We First Met"
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs font-semibold placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700">
                    Description
                  </label>
                  <input
                    type="text"
                    value={item.description || ''}
                    onChange={(e) => updateItem(index, 'description', e.target.value)}
                    placeholder="e.g. That magical coffee date..."
                    className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-xl text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-500"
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
