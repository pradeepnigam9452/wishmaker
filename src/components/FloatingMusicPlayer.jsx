'use client';

import { useState, useRef, useEffect } from 'react';
import { Music, Play, Pause, Volume2, VolumeX } from 'lucide-react';

export default function FloatingMusicPlayer({ audioUrl, autoPlay = true }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioUrl) return;

    if (autoPlay && !hasInteracted) {
      const playPromise = audioRef.current?.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setHasInteracted(true);
          })
          .catch((err) => {
            console.log('Autoplay blocked by browser policy:', err);
            setIsPlaying(false);
          });
      }
    }
  }, [audioUrl, autoPlay, hasInteracted]);

  if (!audioUrl) return null;

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasInteracted(true);
        })
        .catch((e) => console.error('Play error:', e));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Play/Pause Button */}
      <button
        type="button"
        onClick={togglePlay}
        className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-full shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isPlaying
            ? 'bg-rose-500/90 text-white shadow-rose-500/40 ring-2 ring-rose-400'
            : 'bg-slate-900/90 text-slate-200 hover:text-white border border-slate-700'
        }`}
      >
        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
          <Music className="w-4 h-4" />
        </div>

        <span className="text-xs font-bold tracking-wide">
          {isPlaying ? 'Playing Sound' : 'Start Music 🎵'}
        </span>

        {isPlaying ? (
          <Pause className="w-3.5 h-3.5 ml-1" />
        ) : (
          <Play className="w-3.5 h-3.5 ml-1 fill-current" />
        )}
      </button>

      {/* Mute Button */}
      {isPlaying && (
        <button
          type="button"
          onClick={toggleMute}
          className="p-2.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-300 hover:text-white shadow-lg backdrop-blur-md transition-colors"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-rose-400" />}
        </button>
      )}
    </div>
  );
}
