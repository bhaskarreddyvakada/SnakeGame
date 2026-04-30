/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SnakeGame from './SnakeGame';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
  bpm: string;
  genre: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "SYNTH_ARTS_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ff00",
    bpm: "128 BPM",
    genre: "AI Lofi"
  },
  {
    id: 2,
    title: "Quantum Glitch",
    artist: "SYNTH_ARTS_02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#00ffff",
    bpm: "140 BPM",
    genre: "Synthwave"
  },
  {
    id: 3,
    title: "Deep Neural",
    artist: "SYNTH_ARTS_03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#ff0055",
    bpm: "90 BPM",
    genre: "Ambient"
  }
];

export default function MusicPlayer({ score, onScoreUpdate }: { score: number, onScoreUpdate: (s: number) => void }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  const handlePrev = () => setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar: Pulse Records */}
        <aside className="w-64 border-r border-neon-cyan/10 flex flex-col bg-bg-crust flex-shrink-0 relative">
          <div className="scanline opacity-10" />
          <div className="p-4">
            <h2 className="text-[8px] uppercase tracking-[0.4em] mb-4 text-neon-cyan/40 font-mono">Neural.Audio.Feed</h2>
            <div className="space-y-1">
              {TRACKS.map((track, idx) => (
                <div
                  key={track.id}
                  onClick={() => {
                    setCurrentTrackIndex(idx);
                    setIsPlaying(true);
                  }}
                  className={`p-2 border-l-2 transition-all group cursor-pointer ${
                    idx === currentTrackIndex 
                      ? "bg-neon-cyan/5 border-neon-cyan" 
                      : "hover:bg-neon-magenta/5 border-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-[10px] opacity-20 font-mono">{idx + 1}</div>
                    <div className="overflow-hidden">
                      <p className={`text-[10px] font-bold truncate uppercase tracking-widest ${idx === currentTrackIndex ? "text-neon-cyan" : "text-white/40"}`}>{track.title}</p>
                      <p className="text-[8px] opacity-20 uppercase truncate font-mono">ID: {track.artist} // {track.bpm}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-auto p-4 border-t border-neon-cyan/10 bg-neon-magenta/5">
            <div className="flex justify-between items-end mb-1">
              <span className="text-[7px] uppercase opacity-40 font-mono tracking-tighter">DATA_INTEGRITY</span>
              <span className="text-[10px] font-mono text-neon-magenta neon-text-magenta tracking-widest">94.02%</span>
            </div>
            <div className="h-0.5 bg-neon-cyan/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-neon-cyan" 
                animate={{ width: "94%" }}
                transition={{ duration: 0.2, repeat: Infinity, repeatType: 'mirror' }}
              />
            </div>
          </div>
        </aside>

        {/* Center: Playbox Window */}
        <main className="flex-1 bg-bg-void p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 blur-3xl pointer-events-none" 
               style={{ background: `radial-gradient(circle, ${currentTrack.color}33 0%, transparent 70%)` }} 
          />
          
          <SnakeGame onScoreUpdate={onScoreUpdate} />

          {/* Machine Metrics */}
          <div className="mt-6 flex gap-10 relative z-10 glitch-skew">
            <div className="text-center">
              <p className="text-[7px] uppercase opacity-30 mb-1 font-mono tracking-widest">Buffer.Speed</p>
              <p className="text-xl font-digital text-neon-cyan neon-text-cyan">x1.45</p>
            </div>
            <div className="text-center">
              <p className="text-[7px] uppercase opacity-30 mb-1 font-mono tracking-widest">Neural.Gain</p>
              <p className="text-xl font-digital text-neon-magenta neon-text-magenta">2.54</p>
            </div>
            <div className="text-center">
              <p className="text-[7px] uppercase opacity-30 mb-1 font-mono tracking-widest">Node.Density</p>
              <p className="text-xl font-digital opacity-60">20x20</p>
            </div>
          </div>
        </main>
      </div>

      {/* Footer: Operator Interface */}
      <footer className="h-20 bg-bg-crust border-t border-neon-cyan/20 px-6 flex items-center justify-between flex-shrink-0 z-20">
        <div className="w-1/3 flex items-center gap-4">
           <motion.div 
            key={currentTrack.id}
            className="w-10 h-10 border border-neon-cyan/30 flex items-center justify-center overflow-hidden relative tear-anim"
            style={{ backgroundColor: `${currentTrack.color}11` }}
           >
             <Music size={16} style={{ color: currentTrack.color }} className="relative z-10 opacity-60" />
           </motion.div>
           <div className="overflow-hidden">
             <motion.p 
              key={currentTrack.title}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-[10px] font-bold text-neon-cyan truncate uppercase tracking-[0.2em]"
             >
               {currentTrack.title}
             </motion.p>
             <p className="text-[8px] text-white/20 tracking-widest truncate font-mono uppercase">SRCE: {currentTrack.artist}</p>
           </div>
        </div>

        <div className="flex flex-col items-center gap-1 w-1/3 max-w-sm">
          <div className="flex items-center gap-6">
            <button 
              onClick={handlePrev}
              className="opacity-30 hover:opacity-100 transition-opacity active:scale-90"
            >
              <SkipBack size={18} strokeWidth={1} />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 border border-neon-cyan/40 flex items-center justify-center hover:bg-neon-cyan hover:text-bg-void transition-all duration-100"
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
            </button>
            <button 
              onClick={handleNext}
              className="opacity-30 hover:opacity-100 transition-opacity active:scale-90"
            >
              <SkipForward size={18} strokeWidth={1} />
            </button>
          </div>
          <div className="w-full flex items-center gap-2">
            <span className="text-[8px] font-mono opacity-30">{formatTime(audioRef.current?.currentTime || 0)}</span>
            <div className="flex-1 h-[2px] bg-white/5 relative overflow-hidden">
              <motion.div 
                className="absolute left-0 top-0 h-full bg-neon-magenta shadow-[0_0_8px_magenta]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[8px] font-mono opacity-30">03:45</span>
          </div>
        </div>

        <div className="w-1/3 flex justify-end items-center gap-4">
          <div className="flex items-center gap-2 opacity-40">
            <Volume2 size={14} className="text-neon-cyan" />
            <div className="w-20 h-0.5 bg-white/5">
              <div className="w-[70%] h-full bg-neon-cyan/50" />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
