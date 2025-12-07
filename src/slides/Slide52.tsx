import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Cpu, Zap, Network, ArrowRight, RefreshCw } from 'lucide-react';

const nodejsArchCode = `// Node.js Architecture Overview
┌──────────────────────────────────────────┐
│              Node.js APIs                │
│    (http, fs, crypto, path, etc.)       │
├──────────────────────────────────────────┤
│          Node.js Bindings (C++)          │
│   (connects JS to C++ implementations)   │
├───────────────────┬──────────────────────┤
│       V8          │       libuv          │
│  (JS Engine)      │   (Async I/O)        │
│  - Parse JS       │   - Event Loop       │
│  - JIT Compile    │   - Thread Pool      │
│  - Garbage Collect│   - File System      │
│  - Execute        │   - Networking       │
├───────────────────┴──────────────────────┤
│            Operating System              │
│       (Linux, macOS, Windows)            │
└──────────────────────────────────────────┘`;

const eventLoopCode = `// Node.js Event Loop Phases

┌─────────────────────────────────────┐
│           timers                    │  ← setTimeout, setInterval
│  (execute callbacks scheduled by    │
│   setTimeout and setInterval)       │
├─────────────────────────────────────┤
│    pending callbacks                │  ← I/O callbacks deferred
├─────────────────────────────────────┤
│         idle, prepare              │  ← internal only
├─────────────────────────────────────┤
│            poll                     │  ← retrieve new I/O events
│  (execute I/O callbacks, will       │     incoming connections,
│   block here if no timers)          │     data, etc.
├─────────────────────────────────────┤
│           check                     │  ← setImmediate callbacks
├─────────────────────────────────────┤
│       close callbacks              │  ← socket.on('close')
└─────────────────────────────────────┘

// Between each phase:
// - process.nextTick() callbacks
// - Microtask queue (Promise.then)`;

const components = [
  { name: 'V8', desc: 'JavaScript engine from Chrome', role: 'Parse, compile, execute JS', color: '#8b5cf6' },
  { name: 'libuv', desc: 'Cross-platform async I/O', role: 'Event loop, file/network I/O', color: '#10b981' },
  { name: 'c-ares', desc: 'Async DNS resolution', role: 'DNS lookups', color: '#f59e0b' },
  { name: 'http-parser', desc: 'HTTP parsing (legacy)', role: 'Parse HTTP messages', color: '#ec4899' },
  { name: 'OpenSSL', desc: 'TLS/SSL implementation', role: 'Cryptography', color: '#06b6d4' },
  { name: 'zlib', desc: 'Compression library', role: 'gzip, deflate', color: '#84cc16' },
];

export default function Slide52({ isActive }: { isActive: boolean }) {
  const [activePhase, setActivePhase] = useState(0);
  const phases = ['timers', 'pending', 'idle', 'poll', 'check', 'close'];

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setActivePhase(prev => (prev + 1) % phases.length);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="V8 + libuv + Node APIs"
      >
        Node.js Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Architecture diagram */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyber-violet-400" />
            Architecture Layers
          </h4>
          <CodeBlock 
            code={nodejsArchCode} 
            language="text" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Event loop */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-matrix-green-400" />
            Event Loop Phases
          </h4>
          <CodeBlock 
            code={eventLoopCode} 
            language="text" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Event loop animation */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Event Loop Visualization
          </h4>

          <div className="flex items-center justify-center gap-2">
            {phases.map((phase, i) => (
              <div key={phase} className="flex items-center gap-2">
                <motion.div
                  className={`px-4 py-2 rounded-lg border text-sm font-mono ${
                    i === activePhase ? 'border-matrix-green-500 bg-matrix-green-500/20' : 'border-white/20 bg-white/5'
                  }`}
                  animate={{
                    scale: i === activePhase ? 1.1 : 1,
                    boxShadow: i === activePhase ? '0 0 20px rgba(16, 185, 129, 0.5)' : 'none',
                  }}
                >
                  {phase}
                </motion.div>
                {i < phases.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-white/30" />
                )}
              </div>
            ))}
          </div>

          <div className="mt-4 text-center text-xs text-white/50">
            <RefreshCw className="w-4 h-4 inline mr-2" />
            Loop continues while there are pending callbacks or active handles
          </div>
        </GlassCard>
      </motion.div>

      {/* Core components */}
      <motion.div
        className="mt-4 grid grid-cols-3 md:grid-cols-6 gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {components.map((comp, i) => (
          <motion.div
            key={comp.name}
            className="p-2 rounded-lg border text-center"
            style={{
              borderColor: `${comp.color}40`,
              backgroundColor: `${comp.color}10`,
            }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 + i * 0.05 }}
          >
            <div className="font-bold text-sm" style={{ color: comp.color }}>
              {comp.name}
            </div>
            <div className="text-[9px] text-white/50 mt-0.5">{comp.role}</div>
          </motion.div>
        ))}
      </motion.div>
    </SlideLayout>
  );
}
