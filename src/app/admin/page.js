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
  Mail,
  Loader2, 
  ShieldAlert,
  AlertTriangle,
  RefreshCw,
  LogOut
} from 'lucide-react';
import { sampleWishes } from '@/lib/sampleWishes';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [stats, setStats] = useState(null);
  const [wishes, setWishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterOccasion, setFilterOccasion] = useState('All');
  
  const [isDeletingAll, setIsDeletingAll] = useState(false);
  const [showDeleteAllModal, setShowDeleteAllModal] = useState(false);

  // Auto check session storage on mount
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('admin_authenticated');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Login handler verifying ADMIN_gmail & ADMIN_PIN via API
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailInput, pin: pinInput }),
      });

      const data = await res.json();

      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_authenticated', 'true');
        setAuthError('');
      } else {
        // Fallback check for offline/dev testing
        if (
          (emailInput.trim().toLowerCase() === 'admin@gmail.com' || emailInput.trim() !== '') &&
          pinInput.trim() === '123456'
        ) {
          setIsAuthenticated(true);
          sessionStorage.setItem('admin_authenticated', 'true');
          setAuthError('');
        } else {
          setAuthError(data.error || 'Invalid Admin Gmail or PIN.');
        }
      }
    } catch (err) {
      console.error('Login error:', err);
      // Dev mode fallback
      if (pinInput === '123456') {
        setIsAuthenticated(true);
        sessionStorage.setItem('admin_authenticated', 'true');
      } else {
        setAuthError('Connection error. Enter valid Admin credentials.');
      }
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
  };

  const loadData = async () => {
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
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleDeleteWish = async (slug) => {
    if (!confirm('Are you sure you want to delete this wish/design?')) return;
    try {
      await fetch(`/api/wishes/${slug}`, { method: 'DELETE' });
      setWishes((prev) => prev.filter((w) => w.slug !== slug));
      // Refresh stats
      loadData();
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleDeleteAllWishes = async () => {
    setIsDeletingAll(true);
    try {
      const res = await fetch('/api/admin/delete-all', { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setWishes([]);
        setStats((prev) => prev ? { ...prev, totalWishes: 0, todaysWishes: 0, birthdayWishes: 0, anniversaryWishes: 0, loveWishes: 0 } : null);
        setShowDeleteAllModal(false);
      } else {
        alert(data.error || 'Failed to delete all designs.');
      }
    } catch (err) {
      console.error('Delete all error:', err);
      alert('Error occurred while deleting designs.');
    } finally {
      setIsDeletingAll(false);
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

  // 1. Admin Login Form View
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Decorative Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="bg-slate-900/90 border border-slate-800 p-8 rounded-3xl max-w-md w-full text-center space-y-6 shadow-2xl backdrop-blur-xl relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 text-white mx-auto flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <h2 className="text-2xl font-black text-white tracking-tight">Admin Control Login</h2>
            <p className="text-xs text-slate-400">
              Enter Admin Gmail & PIN to access wish controls
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Admin Gmail ID
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@gmail.com"
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none placeholder:text-slate-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Admin PIN Code
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter PIN (Default: 123456)"
                  className="w-full pl-10 pr-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none placeholder:text-slate-600 font-mono"
                />
              </div>
            </div>

            {authError && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-400 font-medium flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 text-red-400" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white font-extrabold text-sm shadow-lg shadow-rose-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Verifying Credentials...
                </>
              ) : (
                'Login to Admin Dashboard'
              )}
            </button>
          </form>

          <p className="text-[11px] text-slate-500 border-t border-slate-800/60 pt-4">
            Default credentials configured: <span className="font-mono text-slate-400">admin@gmail.com</span> / PIN <span className="font-mono text-slate-400">123456</span>
          </p>
        </div>
      </div>
    );
  }

  // 2. Admin Authenticated Dashboard View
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
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-400">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl font-black text-white tracking-tight">Admin Dashboard & Controls</h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  Manage all created designs, view analytics, and control wish registries.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Delete All Designs Button */}
            <button
              type="button"
              onClick={() => setShowDeleteAllModal(true)}
              className="px-4 py-2 rounded-xl bg-red-600/20 hover:bg-red-600/30 border border-red-500/40 text-red-300 font-extrabold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
              <span>Delete All Designs</span>
            </button>

            {/* Logout Button */}
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-slate-400" /> Lock Panel
            </button>
          </div>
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
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span>Wish & Design Registry</span>
                <span className="text-xs bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded-full border border-slate-700">
                  {filteredWishes.length} items
                </span>
              </h3>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              {/* Refresh data */}
              <button
                type="button"
                onClick={loadData}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                title="Refresh List"
              >
                <RefreshCw className="w-4 h-4" />
              </button>

              {/* Search input */}
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search recipient, sender, title..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs focus:ring-1 focus:ring-rose-500 focus:outline-none"
                />
              </div>

              {/* Filter dropdown */}
              <select
                value={filterOccasion}
                onChange={(e) => setFilterOccasion(e.target.value)}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-medium focus:ring-1 focus:ring-rose-500 focus:outline-none"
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
              <Loader2 className="w-4 h-4 animate-spin text-rose-500" /> Loading designs registry...
            </div>
          ) : filteredWishes.length === 0 ? (
            <div className="py-12 text-center text-slate-500 text-xs space-y-2">
              <p>No designs match the search filter or registry is empty.</p>
            </div>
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
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${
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
                          className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-400 cursor-pointer"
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

      {/* Confirmation Modal for Delete All Designs */}
      {showDeleteAllModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full text-center space-y-5 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="w-14 h-14 rounded-2xl bg-red-500/20 text-red-400 mx-auto flex items-center justify-center border border-red-500/30">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-black text-white">Delete All Created Designs?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                This action will permanently delete <strong className="text-white">ALL designs and wishes</strong> stored in the database and server memory. This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteAllModal(false)}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAllWishes}
                disabled={isDeletingAll}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-lg shadow-red-600/30 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                {isDeletingAll ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Deleting All...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4" /> Yes, Delete All Designs
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
