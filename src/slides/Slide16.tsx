import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, Package, Trash2, Link, Unlink } from 'lucide-react';

interface HeapObject {
  id: string;
  label: string;
  x: number;
  y: number;
  refs: string[];
  refCount: number;
  marked: boolean;
  collected: boolean;
}

const initialObjects: HeapObject[] = [
  { id: 'root', label: 'Global (Root)', x: 200, y: 30, refs: ['a', 'b'], refCount: 1, marked: true, collected: false },
  { id: 'a', label: 'Object A', x: 100, y: 120, refs: ['c'], refCount: 1, marked: false, collected: false },
  { id: 'b', label: 'Object B', x: 300, y: 120, refs: ['c', 'd'], refCount: 1, marked: false, collected: false },
  { id: 'c', label: 'Object C', x: 200, y: 210, refs: [], refCount: 2, marked: false, collected: false },
  { id: 'd', label: 'Object D', x: 350, y: 210, refs: ['e'], refCount: 1, marked: false, collected: false },
  { id: 'e', label: 'Object E', x: 420, y: 120, refs: [], refCount: 1, marked: false, collected: false },
  { id: 'orphan1', label: 'Orphan X', x: 50, y: 280, refs: ['orphan2'], refCount: 1, marked: false, collected: false },
  { id: 'orphan2', label: 'Orphan Y', x: 150, y: 280, refs: ['orphan1'], refCount: 1, marked: false, collected: false },
];

type GCPhase = 'idle' | 'mark-start' | 'marking' | 'sweep' | 'compact' | 'done';

const phases = [
  { key: 'idle', name: 'Idle', description: 'Heap before garbage collection' },
  { key: 'mark-start', name: 'Mark Start', description: 'Begin from GC roots (global, stack)' },
  { key: 'marking', name: 'Mark Phase', description: 'Traverse and mark reachable objects' },
  { key: 'sweep', name: 'Sweep Phase', description: 'Collect unreachable objects' },
  { key: 'compact', name: 'Compact', description: 'Optionally defragment memory' },
  { key: 'done', name: 'Complete', description: 'Memory reclaimed!' },
];

export default function Slide16({ isActive }: { isActive: boolean }) {
  const [objects, setObjects] = useState<HeapObject[]>(initialObjects);
  const [phase, setPhase] = useState<GCPhase>('idle');
  const [isPlaying, setIsPlaying] = useState(false);
  const [markingProgress, setMarkingProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setObjects(initialObjects);
      setPhase('idle');
      setIsPlaying(false);
      setMarkingProgress(0);
    }
  }, [isActive]);

  const runGC = () => {
    switch (phase) {
      case 'idle':
        setPhase('mark-start');
        setObjects(prev => prev.map(obj => 
          obj.id === 'root' ? { ...obj, marked: true } : obj
        ));
        break;
      
      case 'mark-start':
        setPhase('marking');
        setMarkingProgress(0);
        break;
      
      case 'marking':
        // Mark reachable objects progressively
        const reachable = new Set<string>(['root']);
        const queue = ['root'];
        while (queue.length > 0) {
          const current = queue.shift()!;
          const obj = objects.find(o => o.id === current);
          if (obj) {
            obj.refs.forEach(ref => {
              if (!reachable.has(ref)) {
                reachable.add(ref);
                queue.push(ref);
              }
            });
          }
        }
        
        setObjects(prev => prev.map(obj => ({
          ...obj,
          marked: reachable.has(obj.id)
        })));
        setMarkingProgress(100);
        setPhase('sweep');
        break;
      
      case 'sweep':
        setObjects(prev => prev.map(obj => ({
          ...obj,
          collected: !obj.marked
        })));
        setPhase('compact');
        break;
      
      case 'compact':
        setObjects(prev => prev.filter(obj => !obj.collected));
        setPhase('done');
        break;
      
      case 'done':
        // Reset for next run
        setObjects(initialObjects);
        setPhase('idle');
        break;
    }
  };

  useEffect(() => {
    if (isPlaying && phase !== 'done') {
      const timer = setTimeout(runGC, 1500);
      return () => clearTimeout(timer);
    } else if (phase === 'done') {
      setIsPlaying(false);
    }
  }, [isPlaying, phase]);

  const getPhaseIndex = () => phases.findIndex(p => p.key === phase);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Mark-and-Sweep: How JavaScript reclaims memory"
      >
        Garbage Collection Animated
      </SlideTitle>

      {/* Phase indicators */}
      <div className="flex justify-center gap-2 mb-4">
        {phases.map((p, i) => (
          <motion.div
            key={p.key}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
              p.key === phase
                ? 'bg-cyber-violet-500/30 border border-cyber-violet-400'
                : i < getPhaseIndex()
                ? 'bg-matrix-green-500/20 border border-matrix-green-500/30'
                : 'bg-white/5 border border-white/10'
            }`}
          >
            {p.name}
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Heap visualization */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4 h-full">
            <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
              <Package className="w-4 h-4 text-cyber-violet-400" />
              Heap Memory
            </h4>
            
            <div className="relative h-[300px] bg-black/20 rounded-lg overflow-hidden">
              {/* Grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
              
              {/* Reference lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {objects.map(obj => 
                  obj.refs.map(refId => {
                    const target = objects.find(o => o.id === refId);
                    if (!target || obj.collected || target.collected) return null;
                    return (
                      <motion.line
                        key={`${obj.id}-${refId}`}
                        x1={obj.x + 50}
                        y1={obj.y + 25}
                        x2={target.x + 50}
                        y2={target.y + 25}
                        stroke={obj.marked && target.marked ? '#10b981' : '#ffffff30'}
                        strokeWidth="2"
                        strokeDasharray="5,5"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                      />
                    );
                  })
                )}
              </svg>
              
              {/* Objects */}
              <AnimatePresence>
                {objects.map(obj => (
                  <motion.div
                    key={obj.id}
                    className={`absolute p-3 rounded-lg border-2 min-w-[100px] transition-colors ${
                      obj.collected
                        ? 'bg-red-500/30 border-red-500'
                        : obj.marked
                        ? 'bg-matrix-green-500/20 border-matrix-green-400'
                        : 'bg-white/5 border-white/20'
                    }`}
                    style={{ left: obj.x, top: obj.y }}
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ 
                      opacity: obj.collected ? 0.5 : 1,
                      scale: obj.collected ? 0.9 : 1,
                    }}
                    exit={{ opacity: 0, scale: 0, transition: { duration: 0.3 } }}
                  >
                    <div className="text-xs font-mono font-semibold">{obj.label}</div>
                    {obj.marked && (
                      <motion.div
                        className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-matrix-green-400 flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <span className="text-[8px] text-black">✓</span>
                      </motion.div>
                    )}
                    {obj.collected && (
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <Trash2 className="w-6 h-6 text-red-400" />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Legend */}
              <div className="absolute bottom-2 left-2 flex gap-4 text-xs">
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded border-2 border-matrix-green-400 bg-matrix-green-500/20" />
                  <span className="text-white/60">Reachable</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded border-2 border-white/20 bg-white/5" />
                  <span className="text-white/60">Unmarked</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded border-2 border-red-500 bg-red-500/30" />
                  <span className="text-white/60">Garbage</span>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Info panel */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4">Current Phase</h4>
          
          <motion.div
            key={phase}
            className="p-4 rounded-lg bg-cyber-violet-500/10 border border-cyber-violet-500/30 mb-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h5 className="font-semibold text-cyber-violet-400 mb-1">
              {phases.find(p => p.key === phase)?.name}
            </h5>
            <p className="text-sm text-white/70">
              {phases.find(p => p.key === phase)?.description}
            </p>
          </motion.div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-white/60">Total Objects:</span>
              <span className="font-mono">{initialObjects.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Marked (Reachable):</span>
              <span className="font-mono text-matrix-green-400">
                {objects.filter(o => o.marked).length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">To Collect:</span>
              <span className="font-mono text-red-400">
                {objects.filter(o => !o.marked && phase !== 'idle').length}
              </span>
            </div>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <div className="flex items-start gap-2">
              <Link className="w-4 h-4 text-amber-400 mt-0.5" />
              <div className="text-xs text-white/70">
                <strong className="text-amber-400">Circular Reference:</strong> Orphan X ↔ Orphan Y 
                reference each other but are unreachable from root. Modern GC handles this!
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex-1 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors flex items-center justify-center gap-2"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {isPlaying ? 'Pause' : 'Run GC'}
            </button>
            <button
              onClick={() => {
                setObjects(initialObjects);
                setPhase('idle');
                setIsPlaying(false);
              }}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
