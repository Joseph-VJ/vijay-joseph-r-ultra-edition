import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Cpu, HardDrive, Network, Zap, RefreshCw, Clock } from 'lucide-react';

const libuvCode = `// libuv Thread Pool Operations
// Default: 4 threads (UV_THREADPOOL_SIZE)

// These operations use the thread pool:
const crypto = require('crypto');
const fs = require('fs');
const zlib = require('zlib');

// 1. Crypto operations
crypto.pbkdf2('password', 'salt', 100000, 64, 'sha512', 
  (err, key) => console.log('Hash complete')
);

// 2. File system operations
fs.readFile('/large-file.txt', (err, data) => {
  console.log('File read complete');
});

// 3. DNS lookups (dns.lookup, NOT dns.resolve)
dns.lookup('google.com', (err, address) => {
  console.log('DNS lookup complete');
});

// 4. Compression
zlib.gzip(buffer, (err, compressed) => {
  console.log('Compression complete');
});`;

const asyncHooksCode = `// Async Hooks - Track Async Context
const async_hooks = require('async_hooks');
const fs = require('fs');

const hook = async_hooks.createHook({
  init(asyncId, type, triggerAsyncId) {
    fs.writeSync(1, \`Init: \${type} (\${asyncId})\\n\`);
  },
  
  before(asyncId) {
    fs.writeSync(1, \`Before: \${asyncId}\\n\`);
  },
  
  after(asyncId) {
    fs.writeSync(1, \`After: \${asyncId}\\n\`);
  },
  
  destroy(asyncId) {
    fs.writeSync(1, \`Destroy: \${asyncId}\\n\`);
  }
});

hook.enable();

// Track async operations
setTimeout(() => {
  console.log('Timeout fired');
}, 100);`;

const workerThreadsCode = `// Worker Threads for CPU-Intensive Work
const { Worker, isMainThread, parentPort } = require('worker_threads');

if (isMainThread) {
  // Main thread - spawn workers
  const worker = new Worker(__filename, {
    workerData: { iterations: 1e9 }
  });
  
  worker.on('message', (result) => {
    console.log('Result from worker:', result);
  });
  
  worker.on('error', (err) => {
    console.error('Worker error:', err);
  });
} else {
  // Worker thread - CPU work
  const { workerData } = require('worker_threads');
  
  let sum = 0;
  for (let i = 0; i < workerData.iterations; i++) {
    sum += i;
  }
  
  parentPort.postMessage(sum);
}`;

const poolOperations = [
  { operation: 'fs.*', type: 'File I/O', uses: 'Thread Pool', color: '#8b5cf6' },
  { operation: 'crypto.*', type: 'Cryptography', uses: 'Thread Pool', color: '#10b981' },
  { operation: 'zlib.*', type: 'Compression', uses: 'Thread Pool', color: '#f59e0b' },
  { operation: 'dns.lookup', type: 'DNS (system)', uses: 'Thread Pool', color: '#ec4899' },
  { operation: 'http.*', type: 'HTTP', uses: 'OS Kernel', color: '#06b6d4' },
  { operation: 'net.*', type: 'TCP/UDP', uses: 'OS Kernel', color: '#84cc16' },
];

export default function Slide53({ isActive }: { isActive: boolean }) {
  const [threadActivity, setThreadActivity] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setThreadActivity(prev => 
        prev.map(() => Math.random() * 100)
      );
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Thread Pool, Async Hooks & Workers"
      >
        Node.js Internals Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* libuv thread pool */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyber-violet-400" />
            libuv Thread Pool
          </h4>
          <CodeBlock 
            code={libuvCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Async hooks */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-matrix-green-400" />
            Async Hooks
          </h4>
          <CodeBlock 
            code={asyncHooksCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Worker threads */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-amber-400" />
            Worker Threads
          </h4>
          <CodeBlock 
            code={workerThreadsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Thread pool visualization */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-neon-pink-400" />
            Thread Pool Activity (UV_THREADPOOL_SIZE=4)
          </h4>

          <div className="grid grid-cols-4 gap-3">
            {threadActivity.map((activity, i) => (
              <div key={i} className="text-center">
                <div className="text-xs text-white/50 mb-2">Thread {i + 1}</div>
                <motion.div
                  className="h-24 rounded-lg bg-white/5 relative overflow-hidden"
                  style={{ border: '1px solid rgba(139, 92, 246, 0.3)' }}
                >
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 rounded-b-lg"
                    style={{
                      backgroundColor: activity > 70 ? '#ef4444' : activity > 40 ? '#f59e0b' : '#10b981',
                    }}
                    animate={{ height: `${activity}%` }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono">
                    {Math.round(activity)}%
                  </div>
                </motion.div>
              </div>
            ))}
          </div>

          <div className="mt-3 text-xs text-white/50 text-center">
            Set UV_THREADPOOL_SIZE=64 for I/O heavy workloads
          </div>
        </GlassCard>

        {/* Operations table */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-matrix-green-400" />
            Operation Routing
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-white/50 border-b border-white/10">
                  <th className="py-2 text-left">Operation</th>
                  <th className="py-2 text-left">Type</th>
                  <th className="py-2 text-left">Handled By</th>
                </tr>
              </thead>
              <tbody>
                {poolOperations.map((op) => (
                  <tr key={op.operation} className="border-b border-white/5">
                    <td className="py-2">
                      <code className="font-mono" style={{ color: op.color }}>
                        {op.operation}
                      </code>
                    </td>
                    <td className="py-2 text-white/60">{op.type}</td>
                    <td className="py-2">
                      <span className={`px-2 py-0.5 rounded text-xs ${
                        op.uses === 'Thread Pool' 
                          ? 'bg-amber-500/20 text-amber-400' 
                          : 'bg-cyan-500/20 text-cyan-400'
                      }`}>
                        {op.uses}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
