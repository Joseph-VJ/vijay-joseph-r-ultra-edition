import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, Server, Clock, Users, Zap } from 'lucide-react';

interface Request {
  id: number;
  status: 'pending' | 'processing' | 'complete';
  startTime: number;
  processTime: number;
  server: 'sync' | 'async';
  color: string;
}

const colors = ['#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#ef4444'];

export default function Slide29({ isActive }: { isActive: boolean }) {
  const [syncRequests, setSyncRequests] = useState<Request[]>([]);
  const [asyncRequests, setAsyncRequests] = useState<Request[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [syncComplete, setSyncComplete] = useState(0);
  const [asyncComplete, setAsyncComplete] = useState(0);

  const reset = useCallback(() => {
    setSyncRequests([]);
    setAsyncRequests([]);
    setIsRunning(false);
    setElapsed(0);
    setSyncComplete(0);
    setAsyncComplete(0);
  }, []);

  useEffect(() => {
    if (!isActive) reset();
  }, [isActive, reset]);

  const startSimulation = () => {
    reset();
    setIsRunning(true);

    // Create 6 requests with varying process times
    const requests: Omit<Request, 'id' | 'server'>[] = [
      { status: 'pending', startTime: 0, processTime: 800, color: colors[0] },
      { status: 'pending', startTime: 200, processTime: 600, color: colors[1] },
      { status: 'pending', startTime: 400, processTime: 1000, color: colors[2] },
      { status: 'pending', startTime: 600, processTime: 400, color: colors[3] },
      { status: 'pending', startTime: 800, processTime: 700, color: colors[4] },
      { status: 'pending', startTime: 1000, processTime: 500, color: colors[5] },
    ];

    // Sync server: processes one at a time
    let syncDelay = 0;
    requests.forEach((req, i) => {
      const startDelay = Math.max(syncDelay, req.startTime);
      
      setTimeout(() => {
        setSyncRequests(prev => [...prev, { ...req, id: i, server: 'sync', status: 'processing' }]);
      }, startDelay);

      setTimeout(() => {
        setSyncRequests(prev => 
          prev.map(r => r.id === i ? { ...r, status: 'complete' } : r)
        );
        setSyncComplete(prev => prev + 1);
      }, startDelay + req.processTime);

      syncDelay = startDelay + req.processTime;
    });

    // Async server: processes all concurrently
    requests.forEach((req, i) => {
      setTimeout(() => {
        setAsyncRequests(prev => [...prev, { ...req, id: i, server: 'async', status: 'processing' }]);
      }, req.startTime);

      setTimeout(() => {
        setAsyncRequests(prev => 
          prev.map(r => r.id === i ? { ...r, status: 'complete' } : r)
        );
        setAsyncComplete(prev => prev + 1);
      }, req.startTime + req.processTime);
    });

    // Timer
    const startTime = Date.now();
    const timer = setInterval(() => {
      setElapsed(Date.now() - startTime);
    }, 100);

    // Stop after 6 seconds
    setTimeout(() => {
      clearInterval(timer);
      setIsRunning(false);
    }, 6000);
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Watch how blocking vs non-blocking I/O handles concurrent requests"
      >
        Sync vs Async: Visual Battle
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Sync Server */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Server className="w-4 h-4 text-red-400" />
              Sync Server (Blocking)
            </h4>
            <span className="text-xs text-red-400 font-mono">
              {syncComplete}/6 done
            </span>
          </div>

          {/* Single worker visualization */}
          <div className="h-[180px] relative bg-black/20 rounded-lg p-4 overflow-hidden">
            <div className="text-xs text-white/40 mb-2">Single Thread</div>
            
            <div className="relative h-12 bg-white/5 rounded-lg overflow-hidden">
              <AnimatePresence>
                {syncRequests.filter(r => r.status === 'processing').map(req => (
                  <motion.div
                    key={req.id}
                    className="absolute inset-0 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: req.color }}
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%', opacity: 0 }}
                  >
                    <span className="text-xs font-semibold">Request {req.id + 1}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {syncRequests.filter(r => r.status === 'processing').length === 0 && (
                <div className="h-full flex items-center justify-center text-white/20 text-xs">
                  {isRunning ? 'Waiting...' : 'Idle'}
                </div>
              )}
            </div>

            {/* Queue */}
            <div className="mt-4">
              <div className="text-xs text-white/40 mb-2">Waiting Queue:</div>
              <div className="flex gap-2 flex-wrap">
                {syncRequests.filter(r => r.status === 'pending').map(req => (
                  <motion.div
                    key={req.id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                    style={{ backgroundColor: `${req.color}50` }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {req.id + 1}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 p-2 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-white/70">
            ⚠️ Each request must wait for previous to complete
          </div>
        </GlassCard>

        {/* Async Server */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Zap className="w-4 h-4 text-matrix-green-400" />
              Async Server (Non-blocking)
            </h4>
            <span className="text-xs text-matrix-green-400 font-mono">
              {asyncComplete}/6 done
            </span>
          </div>

          {/* Multiple concurrent workers */}
          <div className="h-[180px] relative bg-black/20 rounded-lg p-4 overflow-hidden">
            <div className="text-xs text-white/40 mb-2">Event Loop + Workers</div>
            
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2, 3, 4, 5].map(slot => {
                const req = asyncRequests.find(r => r.id === slot && r.status === 'processing');
                return (
                  <div
                    key={slot}
                    className="h-10 rounded-lg bg-white/5 relative overflow-hidden"
                  >
                    <AnimatePresence>
                      {req && (
                        <motion.div
                          className="absolute inset-0 rounded-lg flex items-center justify-center text-xs font-semibold"
                          style={{ backgroundColor: req.color }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                        >
                          Req {req.id + 1}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Completed */}
            <div className="mt-4">
              <div className="text-xs text-white/40 mb-2">Completed:</div>
              <div className="flex gap-2 flex-wrap">
                {asyncRequests.filter(r => r.status === 'complete').map(req => (
                  <motion.div
                    key={req.id}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs"
                    style={{ backgroundColor: req.color }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    ✓
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 p-2 rounded-lg bg-matrix-green-500/10 border border-matrix-green-500/30 text-xs text-white/70">
            ✓ All requests processed concurrently
          </div>
        </GlassCard>
      </div>

      {/* Controls and timer */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex gap-4">
          <button
            onClick={startSimulation}
            disabled={isRunning}
            className="px-6 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors flex items-center gap-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            Start Simulation
          </button>
          <button
            onClick={reset}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm">
            <Clock className="w-4 h-4 inline mr-1 text-white/60" />
            <span className="font-mono">{(elapsed / 1000).toFixed(1)}s</span>
          </div>
        </div>
      </div>

      {/* Result comparison */}
      {!isRunning && syncComplete === 6 && asyncComplete === 6 && (
        <motion.div
          className="mt-4 p-3 rounded-xl bg-gradient-to-r from-red-500/10 to-matrix-green-500/10 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-center text-sm">
            <span className="text-matrix-green-400 font-semibold">Async finished first!</span>{' '}
            <span className="text-white/60">
              In real servers with I/O-bound work, async can handle 10-100x more concurrent connections.
            </span>
          </p>
        </motion.div>
      )}
    </SlideLayout>
  );
}
