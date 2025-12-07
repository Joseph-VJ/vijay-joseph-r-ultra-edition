import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, Trophy, Zap, Timer } from 'lucide-react';

interface Language {
  name: string;
  color: string;
  logo: string;
  time: number; // milliseconds
  memoryMB: number;
}

const languages: Language[] = [
  { name: 'Rust', color: '#f97316', logo: '🦀', time: 12, memoryMB: 8 },
  { name: 'C++', color: '#00599C', logo: '⚡', time: 15, memoryMB: 12 },
  { name: 'Go', color: '#00ADD8', logo: '🐹', time: 45, memoryMB: 28 },
  { name: 'Java', color: '#ED8B00', logo: '☕', time: 120, memoryMB: 156 },
  { name: 'JavaScript', color: '#F7DF1E', logo: '🟨', time: 180, memoryMB: 95 },
  { name: 'Python', color: '#3776AB', logo: '🐍', time: 850, memoryMB: 42 },
];

const sortedBySpeed = [...languages].sort((a, b) => a.time - b.time);
const maxTime = Math.max(...languages.map(l => l.time));

export default function Slide22({ isActive }: { isActive: boolean }) {
  const [isRacing, setIsRacing] = useState(false);
  const [raceProgress, setRaceProgress] = useState<Record<string, number>>({});
  const [winner, setWinner] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setIsRacing(false);
      setRaceProgress({});
      setWinner(null);
      setShowResults(false);
    }
  }, [isActive]);

  const startRace = () => {
    setIsRacing(true);
    setWinner(null);
    setShowResults(false);
    setRaceProgress({});

    // Simulate race with each language finishing at different times
    languages.forEach(lang => {
      const duration = (lang.time / maxTime) * 5000; // Scale to 5 seconds max
      
      let start: number;
      const animate = (timestamp: number) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min((elapsed / duration) * 100, 100);
        
        setRaceProgress(prev => ({ ...prev, [lang.name]: progress }));
        
        if (progress < 100) {
          requestAnimationFrame(animate);
        } else if (lang.name === 'Rust') {
          setWinner(lang.name);
        }
      };
      
      requestAnimationFrame(animate);
    });

    // Show results after race
    setTimeout(() => {
      setShowResults(true);
      setIsRacing(false);
    }, 5500);
  };

  const reset = () => {
    setIsRacing(false);
    setRaceProgress({});
    setWinner(null);
    setShowResults(false);
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Sorting 1 million integers - watch them race!"
      >
        🏁 Language Speed Race
      </SlideTitle>

      <GlassCard className="p-6 flex-1">
        {/* Race track */}
        <div className="space-y-4 mb-6">
          {sortedBySpeed.map((lang, i) => (
            <div key={lang.name} className="flex items-center gap-4">
              <div className="w-24 flex items-center gap-2">
                <span className="text-xl">{lang.logo}</span>
                <span className="text-sm font-medium">{lang.name}</span>
              </div>
              
              <div className="flex-1 relative">
                {/* Track */}
                <div className="h-8 rounded-full bg-white/5 overflow-hidden relative">
                  {/* Progress bar */}
                  <motion.div
                    className="absolute top-0 left-0 h-full rounded-full"
                    style={{ backgroundColor: `${lang.color}80` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${raceProgress[lang.name] || 0}%` }}
                    transition={{ duration: 0.05 }}
                  />
                  
                  {/* Racer */}
                  <motion.div
                    className="absolute top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-lg shadow-lg"
                    style={{ 
                      backgroundColor: lang.color,
                      left: `calc(${raceProgress[lang.name] || 0}% - 16px)`,
                    }}
                    animate={{
                      scale: raceProgress[lang.name] === 100 ? [1, 1.2, 1] : 1,
                    }}
                  >
                    {lang.logo}
                  </motion.div>
                  
                  {/* Finish line */}
                  <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/30" />
                </div>
              </div>

              {/* Time display */}
              <div className="w-20 text-right">
                {showResults && (
                  <motion.div
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-mono"
                    style={{ color: lang.color }}
                  >
                    {lang.time}ms
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Winner announcement */}
        <AnimatePresence>
          {winner && showResults && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center mb-6 p-4 rounded-xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30"
            >
              <Trophy className="w-8 h-8 text-amber-400 mx-auto mb-2" />
              <p className="text-lg font-semibold">
                <span className="text-amber-400">🦀 Rust</span> wins!{' '}
                <span className="text-white/60">
                  70x faster than Python, 15x faster than JavaScript
                </span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls */}
        <div className="flex justify-center gap-4">
          <button
            onClick={startRace}
            disabled={isRacing}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyber-violet-500 to-neon-pink-500 hover:opacity-90 transition-opacity flex items-center gap-2 disabled:opacity-50 font-semibold"
          >
            <Play className="w-5 h-5" />
            Start Race
          </button>
          <button
            onClick={reset}
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>

      {/* Legend */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-center text-xs text-white/60">
          <Zap className="w-4 h-4 inline text-amber-400" /> Benchmark: QuickSort on 1M random integers | 
          <Timer className="w-4 h-4 inline ml-2 text-cyber-violet-400" /> Lower is better
        </p>
      </motion.div>
    </SlideLayout>
  );
}
