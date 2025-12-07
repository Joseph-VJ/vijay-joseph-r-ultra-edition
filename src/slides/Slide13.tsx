import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, Timer, Zap, Clock, RefreshCw } from 'lucide-react';

interface Task {
  id: number;
  type: 'macro' | 'micro' | 'render';
  name: string;
  source: string;
}

interface EventLoopState {
  callStack: string[];
  macroQueue: Task[];
  microQueue: Task[];
  renderPending: boolean;
  currentPhase: 'script' | 'microtask' | 'render' | 'macrotask' | 'idle';
  log: string[];
}

const initialState: EventLoopState = {
  callStack: [],
  macroQueue: [
    { id: 1, type: 'macro', name: 'setTimeout cb', source: 'setTimeout' },
    { id: 2, type: 'macro', name: 'setInterval cb', source: 'setInterval' },
  ],
  microQueue: [
    { id: 3, type: 'micro', name: 'Promise.then', source: 'Promise' },
    { id: 4, type: 'micro', name: 'queueMicrotask', source: 'queueMicrotask' },
    { id: 5, type: 'micro', name: 'Promise.finally', source: 'Promise' },
  ],
  renderPending: true,
  currentPhase: 'script',
  log: [],
};

const phases = [
  { key: 'script', name: 'Execute Script', description: 'Run synchronous code until call stack is empty' },
  { key: 'microtask', name: 'Microtask Queue', description: 'Process ALL microtasks (Promises, queueMicrotask)' },
  { key: 'render', name: 'Render Phase', description: 'requestAnimationFrame, Style, Layout, Paint' },
  { key: 'macrotask', name: 'Macrotask Queue', description: 'Pick ONE task (setTimeout, setInterval, I/O)' },
];

export default function Slide13({ isActive }: { isActive: boolean }) {
  const [state, setState] = useState<EventLoopState>(initialState);
  const [isPlaying, setIsPlaying] = useState(false);
  const [tickCount, setTickCount] = useState(0);

  const reset = useCallback(() => {
    setState(initialState);
    setIsPlaying(false);
    setTickCount(0);
  }, []);

  useEffect(() => {
    if (!isActive) reset();
  }, [isActive, reset]);

  const tick = useCallback(() => {
    setState(prev => {
      const newState = { ...prev };
      
      // Microtask phase - drain all microtasks
      if (prev.currentPhase === 'microtask' && prev.microQueue.length > 0) {
        const task = prev.microQueue[0];
        newState.microQueue = prev.microQueue.slice(1);
        newState.log = [...prev.log, `✓ ${task.name}`];
        if (newState.microQueue.length === 0) {
          newState.currentPhase = 'render';
        }
      }
      // Render phase
      else if (prev.currentPhase === 'render' && prev.renderPending) {
        newState.renderPending = false;
        newState.log = [...prev.log, '🎨 Render complete'];
        newState.currentPhase = 'macrotask';
      }
      // Macrotask phase - take ONE task
      else if (prev.currentPhase === 'macrotask' && prev.macroQueue.length > 0) {
        const task = prev.macroQueue[0];
        newState.macroQueue = prev.macroQueue.slice(1);
        newState.log = [...prev.log, `⏱ ${task.name}`];
        // After macrotask, check microtasks again
        newState.currentPhase = prev.microQueue.length > 0 ? 'microtask' : 
                                prev.renderPending ? 'render' :
                                prev.macroQueue.length > 0 ? 'macrotask' : 'idle';
      }
      // Script phase (initial)
      else if (prev.currentPhase === 'script') {
        newState.log = [...prev.log, '📜 Script execution complete'];
        newState.currentPhase = 'microtask';
      }
      else {
        newState.currentPhase = 'idle';
      }

      return newState;
    });
    setTickCount(t => t + 1);
  }, []);

  useEffect(() => {
    if (isPlaying && state.currentPhase !== 'idle') {
      const timer = setTimeout(tick, 1200);
      return () => clearTimeout(timer);
    } else if (state.currentPhase === 'idle') {
      setIsPlaying(false);
    }
  }, [isPlaying, state.currentPhase, tick]);

  const getCurrentPhaseIndex = () => phases.findIndex(p => p.key === state.currentPhase);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The heartbeat of JavaScript - how async code really works"
      >
        Event Loop 3D Simulation
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Event Loop Visualization */}
        <div className="lg:col-span-8">
          <GlassCard className="p-6 h-full">
            {/* Phase indicator */}
            <div className="flex justify-between mb-6">
              {phases.map((phase, i) => (
                <motion.div
                  key={phase.key}
                  className={`flex-1 text-center px-2 py-2 mx-1 rounded-lg transition-all ${
                    phase.key === state.currentPhase
                      ? 'bg-cyber-violet-500/30 border border-cyber-violet-400'
                      : 'bg-white/5'
                  }`}
                  animate={{
                    scale: phase.key === state.currentPhase ? 1.02 : 1,
                  }}
                >
                  <div className="text-xs font-semibold mb-1">{i + 1}. {phase.name}</div>
                  <div className="text-[10px] text-white/50 hidden md:block">{phase.description}</div>
                </motion.div>
              ))}
            </div>

            {/* Main visualization area */}
            <div className="relative h-[280px]">
              {/* Center loop animation */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-4 border-dashed border-cyber-violet-400/30"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-cyber-violet-500/20 flex items-center justify-center"
                animate={{ 
                  boxShadow: isPlaying 
                    ? ['0 0 20px rgba(139, 92, 246, 0.3)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.3)']
                    : '0 0 20px rgba(139, 92, 246, 0.2)'
                }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <RefreshCw className={`w-8 h-8 text-cyber-violet-400 ${isPlaying ? 'animate-spin' : ''}`} />
              </motion.div>

              {/* Microtask Queue - Top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-matrix-green-400" />
                  <span className="text-sm font-semibold text-matrix-green-400">Microtask Queue</span>
                </div>
                <div className="flex gap-2 justify-center flex-wrap">
                  <AnimatePresence>
                    {state.microQueue.map((task, i) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0, y: 50 }}
                        className="px-3 py-1.5 rounded-lg bg-matrix-green-500/20 border border-matrix-green-400/50 text-xs"
                      >
                        {task.name}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {state.microQueue.length === 0 && (
                    <span className="text-white/30 text-xs">Empty</span>
                  )}
                </div>
              </div>

              {/* Macrotask Queue - Bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64">
                <div className="flex gap-2 justify-center flex-wrap mb-2">
                  <AnimatePresence>
                    {state.macroQueue.map((task, i) => (
                      <motion.div
                        key={task.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0, y: -50 }}
                        className="px-3 py-1.5 rounded-lg bg-neon-pink-500/20 border border-neon-pink-400/50 text-xs"
                      >
                        {task.name}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  {state.macroQueue.length === 0 && (
                    <span className="text-white/30 text-xs">Empty</span>
                  )}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <Timer className="w-4 h-4 text-neon-pink-400" />
                  <span className="text-sm font-semibold text-neon-pink-400">Macrotask Queue</span>
                </div>
              </div>

              {/* Render Pipeline - Right */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <motion.div
                  className={`p-4 rounded-xl border ${
                    state.renderPending 
                      ? 'bg-amber-500/20 border-amber-400/50' 
                      : 'bg-white/5 border-white/10'
                  }`}
                  animate={{
                    scale: state.currentPhase === 'render' ? 1.1 : 1,
                  }}
                >
                  <Clock className={`w-6 h-6 mx-auto mb-2 ${state.renderPending ? 'text-amber-400' : 'text-white/40'}`} />
                  <div className="text-xs text-center">Render</div>
                  <div className="text-[10px] text-white/50 text-center">
                    {state.renderPending ? 'Pending' : 'Done'}
                  </div>
                </motion.div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Log panel */}
        <div className="lg:col-span-4">
          <GlassCard className="p-4 h-full flex flex-col">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-matrix-green-400 animate-pulse" />
              Execution Log
            </h4>
            
            <div className="flex-1 overflow-y-auto space-y-1 font-mono text-xs mb-4">
              <AnimatePresence>
                {state.log.map((entry, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-2 rounded bg-white/5"
                  >
                    {entry}
                  </motion.div>
                ))}
              </AnimatePresence>
              {state.log.length === 0 && (
                <div className="text-white/30">Waiting to start...</div>
              )}
            </div>

            {/* Controls */}
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                disabled={state.currentPhase === 'idle'}
                className="flex-1 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>
              <button
                onClick={reset}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Key insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-gradient-to-r from-matrix-green-500/10 via-cyber-violet-500/10 to-neon-pink-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-center text-sm">
          <span className="text-matrix-green-400 font-semibold">Key Insight:</span>{' '}
          Microtasks are drained completely before ANY macrotask or render. This is why Promise chains execute before setTimeout!
        </p>
      </motion.div>
    </SlideLayout>
  );
}
