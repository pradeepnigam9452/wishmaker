'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Sparkles, 
  Cake, 
  Gem, 
  Heart, 
  Image as ImageIcon, 
  Music, 
  Search, 
  Trash2, 
  Eye, 
  Lock, 
  EyeOff, 
  Check, 
  Loader2, 
  ShieldAlert 
} from 'lucide-react';
import { sampleWishes } from '@/lib/sampleWishes';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [stats, setStats] = useState(null);
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOccasion, setFilterOccasion] = useState('All');

  // Verify PIN (default 123456)
  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinInput === '123456' || pinInput === process.env.NEXT_PUBLIC_ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError('');
    } else {
      setPinError('Invalid Admin PIN code.');
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    async function loadData() {
      setLoading(true);
      try {
        const [statsRes, wishesRes] = await Promise.all([
          fetch('/api/admin/stats'),
          fetch('/api/wishes')
        ]);

        const statsData = await statsRes.json();
        const wishesData = await wishesRes.json();

        setStats(statsData);
        setWishes(wishesData.wishes || sampleWishes);
      } catch (err) {
        console.error('Error loading admin data:', err);
        setWishes(sampleWishes);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [isAuthenticated]);

  const handleDeleteWish = async (slug) => {
    if (!confirm('Are you sure you want to delete this wish?')) return;
    try {
      await fetch(`/api/wishes/${slug}`, { method: 'DELETE' });
      setWishes((prev) => prev.filter((w) => w.slug !== slug));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const togglePublic = async (slug, currentState) => {
    try {
      await fetch(`/api/wishes/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublic: !currentState }),
      });
      setWishes((prev) =>
        prev.map((w) => (w.slug === slug ? { ...w, isPublic: !currentState } : w))
      );
    } catch (err) {
      console.error('Toggle public error:', err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-sm w-full text-center space-y-6 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center border border-rose-500/30">
            <Lock className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white">Admin Dashboard</h2>
            <p className="text-xs text-slate-400">Enter Admin PIN to access analytics & settings</p>
          </div>

          <form onSubmit={handlePinSubmit} className="space-y-4">
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN (Default: 123456)"
              className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-center font-mono tracking-widest text-lg focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
            {pinError && <p className="text-xs text-red-400 font-medium">{pinError}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm shadow-lg shadow-rose-500/20"
            >
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filteredWishes = wishes.filter((w) => {
    const matchesSearch =
      w.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.recipientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.senderName?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOccasion =
      filterOccasion === 'All' || w.occasion?.toLowerCase() === filterOccasion.toLowerCase();
    return matchesSearch && matchesOccasion;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-6 h-6 text-rose-500" />
              <h1 className="text-3xl font-black text-white tracking-tight">Admin Dashboard</h1>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Overview metrics, wish management, image & audio upload statistics.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs font-semibold self-start"
          >
            Lock Dashboard
          </button>
        </div>

        {/* Analytics Overview Cards */}
        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { label: 'Total Wishes', val: stats.totalWishes || 0, icon: Sparkles, color: 'text-amber-400' },
              { label: "Today's", val: stats.todaysWishes || 0, icon: Sparkles, color: 'text-rose-400' },
              { label: 'Birthday', val: stats.birthdayWishes || 0, icon: Cake, color: 'text-pink-400' },
              { label: 'Anniversary', val: stats.anniversaryWishes || 0, icon: Gem, color: 'text-yellow-400' },
              { label: 'Love', val: stats.loveWishes || 0, icon: Heart, color: 'text-red-400' },
              { label: 'Total Photos', val: stats.totalImages || 0, icon: ImageIcon, color: 'text-blue-400' },
              { label: 'Music Files', val: stats.totalMusicUploads || 0, icon: Music, color: 'text-emerald-400' },
            ].map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{stat.label}</span>
                    <Icon className={`w-3.5 h-3.5 ${stat.color}`} />
                  </div>
                  <div className="text-2xl font-black text-white">{stat.val}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* Wishes Management Table */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <h3 className="text-xl font-bold text-white">Wish Registry Management</h3>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* Search input */}
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recipient, sender, title..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
                />
              </div>

              {/* Filter dropdown */}
              <select
                value={filterOccasion}
                onChange={(e) => setFilterOccasion(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-medium"
              >
                <option value="All">All Occasions</option>
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Love">Love</option>
                <option value="Graduation">Graduation</option>
                <option value="Friendship">Friendship</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="py-12 text-center text-slate-400 text-xs flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-rose-500" /> Loading registry...
            </div>
          ) : filteredWishes.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs">No wishes match search filter.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider font-semibold border-b border-slate-800">
                  <tr>
                    <th className="p-3">Title / Recipient</th>
                    <th className="p-3">Occasion</th>
                    <th className="p-3">Sender</th>
                    <th className="p-3">Template</th>
                    <th className="p-3">Views</th>
                    <th className="p-3">Visibility</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredWishes.map((w) => (
                    <tr key={w.slug} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-3">
                        <div className="font-bold text-white">{w.title}</div>
                        <div className="text-[10px] text-slate-400">For {w.recipientName}</div>
                      </td>
                      <td className="p-3 font-semibold text-rose-400">{w.occasion}</td>
                      <td className="p-3">{w.senderName}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-[10px]">
                          {w.template || 'Romantic'}
                        </span>
                      </td>
                      <td className="p-3 font-mono font-bold text-amber-400">{w.views || 0}</td>
                      <td className="p-3">
                        <button
                          type="button"
                          onClick={() => togglePublic(w.slug, w.isPublic)}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            w.isPublic !== false
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                              : 'bg-red-500/20 text-red-400 border border-red-500/30'
                          }`}
                        >
                          {w.isPublic !== false ? 'Public' : 'Hidden'}
                        </button>
                      </td>
                      <td className="p-3 text-right space-x-2">
                        <Link
                          href={`/wish/${w.slug}`}
                          target="_blank"
                          className="p-1.5 inline-block rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
                          title="View Live Wish"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDeleteWish(w.slug)}
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-400"
                          title="Delete Wish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
