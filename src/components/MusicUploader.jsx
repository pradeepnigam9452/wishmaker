'use client';

import { useState, useRef } from 'react';
import { Music, Play, Pause, Trash2, Upload, Volume2, Clock, Sparkles, Loader2 } from 'lucide-react';

export const PRESET_TRACKS = [
  {
    name: 'Romantic Acoustic Guitar',
    url: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-acoustic-guitar-113271.mp3',
    genre: 'Romantic'
  },
  {
    name: 'Upbeat Celebration Party',
    url: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_c8c8a816ea.mp3?filename=celebration-upbeat-happy-10984.mp3',
    genre: 'Birthday'
  },
  {
    name: 'Gentle Piano Memories',
    url: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=soft-piano-background-10657.mp3',
    genre: 'Anniversary'
  }
];

export default function MusicUploader({ music = {}, onChange }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const audioRef = useRef(null);

  const handleAudioUpload = async (file) => {
    if (!file) return;
    setError('');

    const allowedTypes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/x-m4a'];
    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|m4a)$/i)) {
      setError('Please upload an audio file in MP3, WAV, or M4A format.');
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError('Audio file size must be less than 15MB.');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload/music', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (data.success) {
        onChange({
          ...music,
          url: data.url,
          filename: data.filename || file.name,
        });
      } else {
        setError(data.error || 'Audio upload failed');
      }
    } catch (err) {
      console.error('Audio upload error:', err);
      setError('Failed to upload audio file.');
    } finally {
      setIsUploading(false);
    }
  };

  const togglePlay = () => {
    if (!audioRef.current || !music.url) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const selectPreset = (preset) => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    onChange({
      ...music,
      url: preset.url,
      filename: preset.name,
    });
  };

  const removeMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
    onChange({
      ...music,
      url: '',
      filename: '',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span>Background Music</span>
          <span className="text-xs font-normal bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full">Step 4</span>
        </h3>
        <p className="text-sm text-slate-400">
          Set the soundtrack for your surprise experience. Select a preset or upload your own song.
        </p>
      </div>

      {/* Active Music Track Card */}
      {music.url ? (
        <div className="p-4 bg-slate-900 border border-slate-700/80 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <audio
            ref={audioRef}
            src={music.url}
            onEnded={() => setIsPlaying(false)}
          />

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="button"
              onClick={togglePlay}
              className="w-12 h-12 rounded-xl bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-500/25 transition-transform hover:scale-105"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
            </button>
            <div className="overflow-hidden">
              <div className="flex items-center gap-1.5 text-xs text-rose-400 font-semibold uppercase tracking-wider">
                <Music className="w-3.5 h-3.5" />
                <span>Selected Track</span>
              </div>
              <h4 className="text-sm font-bold text-white truncate max-w-xs">
                {music.filename || 'Custom Audio Track'}
              </h4>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={removeMusic}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400 text-slate-300 text-xs font-medium border border-slate-700 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" /> Remove
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 border-2 border-dashed border-slate-700 bg-slate-900/60 rounded-2xl text-center relative hover:border-slate-600 transition-all">
          <input
            type="file"
            accept="audio/mp3,audio/wav,audio/m4a"
            onChange={(e) => e.target.files && handleAudioUpload(e.target.files[0])}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={isUploading}
          />
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center">
              {isUploading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Upload className="w-5 h-5" />}
            </div>
            <p className="text-sm font-semibold text-white">
              {isUploading ? 'Uploading audio...' : 'Click to upload custom song (MP3, WAV, M4A)'}
            </p>
            <p className="text-xs text-slate-400">Max file size: 15MB</p>
          </div>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs">
          {error}
        </div>
      )}

      {/* Preset Music Selector */}
      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Or Choose A Curated Track:</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {PRESET_TRACKS.map((preset, index) => {
            const isCurrent = music.url === preset.url;
            return (
              <button
                key={index}
                type="button"
                onClick={() => selectPreset(preset)}
                className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 ${
                  isCurrent
                    ? 'bg-rose-500/20 border-rose-500 text-white shadow-md'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-300'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                  isCurrent ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  <Music className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-white truncate">{preset.name}</div>
                  <div className="text-[10px] text-slate-400">{preset.genre}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Music Timing Options */}
      <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-2xl space-y-4">
        <h4 className="text-xs font-semibold text-white uppercase tracking-wider flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-rose-400" />
          <span>Playback Timing & Options</span>
        </h4>

        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate-300">Music starts:</label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {[
              { id: 'Immediately', label: 'Immediately' },
              { id: 'After surprise reveal', label: 'After Surprise Reveal' },
              { id: 'After first interaction', label: 'After First Interaction' }
            ].map((timing) => (
              <button
                key={timing.id}
                type="button"
                onClick={() => onChange({ ...music, autoPlayTrigger: timing.id })}
                className={`px-3 py-2 rounded-xl border text-xs font-medium transition-all text-center ${
                  (music.autoPlayTrigger || 'Immediately') === timing.id
                    ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                    : 'bg-slate-800/80 text-slate-300 border-slate-700/60 hover:bg-slate-700/80'
                }`}
              >
                {timing.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-medium text-slate-300">Start song at (MM:SS):</label>
          <input
            type="text"
            value={music.startTime || '00:00'}
            onChange={(e) => onChange({ ...music, startTime: e.target.value })}
            placeholder="00:00"
            className="w-32 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs font-mono focus:outline-none focus:ring-1 focus:ring-rose-500"
          />
        </div>
      </div>
    </div>
  );
}
