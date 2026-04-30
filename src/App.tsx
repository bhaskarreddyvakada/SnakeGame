/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Zap, Activity, Radio } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(128);

  return (
    <div className="h-screen bg-bg-void text-neon-cyan flex flex-col font-mono overflow-hidden static-overlay">
      <div className="scanline" />
      
      {/* Top Header / System Status */}
      <header className="h-12 border-b border-neon-cyan/20 flex items-center justify-between px-6 bg-bg-crust flex-shrink-0 z-20">
        <div className="flex items-center gap-4 glitch-skew">
          <div className="w-2 h-2 bg-neon-cyan animate-pulse shadow-[0_0_8px_cyan]" />
          <h1 className="text-[10px] tracking-[0.4em] uppercase opacity-80">Kernel.v8.0 // System.Active</h1>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="text-right">
            <p className="text-[8px] uppercase opacity-40">Data.Stream</p>
            <p className="text-2xl font-digital text-neon-cyan leading-none neon-text-cyan">
              {score.toString().padStart(6, '0')}
            </p>
          </div>
          <div className="h-6 w-[1px] bg-neon-magenta/30"></div>
          <div className="text-right">
            <p className="text-[8px] uppercase opacity-40">Peak.Sync</p>
            <p className="text-2xl font-digital text-neon-magenta leading-none neon-text-magenta tracking-widest">
              {highScore.toString().padStart(6, '0')}
            </p>
          </div>
        </div>
      </header>

      {/* Primary Interface */}
      <div className="flex-1 flex overflow-hidden z-10 relative">
        <MusicPlayer score={score} onScoreUpdate={setScore} />
        
        {/* Fragmented Accents */}
        <div className="absolute top-4 right-4 w-32 text-[8px] opacity-20 pointer-events-none tear-anim">
          <p>LOAD_BUFFER: 0x8F55</p>
          <p>STABILITY: CALIBRATING...</p>
          <p>AUTH_TOKEN: 8843-AIS-PRE</p>
        </div>
      </div>

      {/* Background Glitch Elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-full h-[1px] bg-neon-magenta animate-[screen-tear_2s_infinite]" />
        <div className="absolute bottom-1/3 right-1/4 w-[1px] h-full bg-neon-cyan animate-[screen-tear_3s_infinite]" />
      </div>
    </div>
  );
}
