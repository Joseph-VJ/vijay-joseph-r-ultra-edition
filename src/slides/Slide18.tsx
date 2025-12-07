import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Globe, Users, Zap, Server, ArrowRight } from 'lucide-react';

const webWorkerCode = `// main.js
const worker = new Worker('worker.js');

worker.postMessage({ data: hugeArray });

worker.onmessage = (e) => {
  console.log('Result:', e.data);
};

// worker.js (separate thread!)
self.onmessage = (e) => {
  const result = heavyComputation(e.data);
  self.postMessage(result);
};`;

const sharedArrayBufferCode = `// Shared memory between threads
const sab = new SharedArrayBuffer(1024);
const view = new Int32Array(sab);

// Atomics for thread-safe operations
Atomics.add(view, 0, 1);
Atomics.wait(view, 0, 0);  // Block until changed
Atomics.notify(view, 0);   // Wake waiting threads`;

const workerPoolCode = `// Efficient worker pool pattern
class WorkerPool {
  constructor(size, workerScript) {
    this.workers = Array(size)
      .fill(null)
      .map(() => new Worker(workerScript));
    this.queue = [];
    this.available = [...this.workers];
  }

  async execute(task) {
    const worker = this.available.pop() 
      || await this.waitForWorker();
    
    return new Promise((resolve) => {
      worker.onmessage = (e) => {
        this.available.push(worker);
        resolve(e.data);
      };
      worker.postMessage(task);
    });
  }
}`;

const concurrencyModels = [
  {
    name: 'Single Thread (Main)',
    icon: <Globe className="w-5 h-5" />,
    color: '#8b5cf6',
    description: 'Event loop handles I/O. UI rendering happens here.',
    limitation: 'Long computations block UI',
  },
  {
    name: 'Web Workers',
    icon: <Users className="w-5 h-5" />,
    color: '#10b981',
    description: 'True parallelism for CPU-heavy work',
    limitation: 'No DOM access, message passing only',
  },
  {
    name: 'SharedArrayBuffer',
    icon: <Zap className="w-5 h-5" />,
    color: '#f59e0b',
    description: 'Shared memory for high-perf scenarios',
    limitation: 'Requires COOP/COEP headers, complex',
  },
  {
    name: 'Service Workers',
    icon: <Server className="w-5 h-5" />,
    color: '#ec4899',
    description: 'Background network handling, offline support',
    limitation: 'Lifecycle complexity, cache management',
  },
];

export default function Slide18({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Breaking free from JavaScript's single-threaded nature"
      >
        Web Workers & Multithreading
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Concurrency models */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4">JavaScript Concurrency Models</h4>
          
          <div className="space-y-3">
            {concurrencyModels.map((model, i) => (
              <motion.div
                key={model.name}
                className="p-3 rounded-lg border bg-white/[0.02]"
                style={{ borderColor: `${model.color}40` }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: `${model.color}20`, color: model.color }}
                  >
                    {model.icon}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-sm">{model.name}</h5>
                    <p className="text-xs text-white/60 mt-0.5">{model.description}</p>
                    <p className="text-xs text-amber-400/80 mt-1">⚠️ {model.limitation}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Web Worker code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-matrix-green-400" />
            Basic Web Worker
          </h4>
          
          <CodeBlock
            code={webWorkerCode}
            language="javascript"
            showLineNumbers={false}
          />
          
          <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
            <ArrowRight className="w-4 h-4 text-matrix-green-400" />
            Worker runs in separate thread, doesn't block UI
          </div>
        </GlassCard>

        {/* SharedArrayBuffer */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            SharedArrayBuffer (Advanced)
          </h4>
          
          <CodeBlock
            code={sharedArrayBufferCode}
            language="javascript"
            showLineNumbers={false}
          />
          
          <div className="mt-3 p-2 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <p className="text-xs text-white/70">
              ⚠️ Requires <code className="text-amber-400">Cross-Origin-Opener-Policy</code> and{' '}
              <code className="text-amber-400">Cross-Origin-Embedder-Policy</code> headers
            </p>
          </div>
        </GlassCard>

        {/* Worker Pool pattern */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-cyber-violet-400" />
            Worker Pool Pattern
          </h4>
          
          <CodeBlock
            code={workerPoolCode}
            language="javascript"
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Key takeaway */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-gradient-to-r from-matrix-green-500/10 to-cyber-violet-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">Rule of Thumb:</span>{' '}
          Use Web Workers for tasks &gt; 50ms. Keep the main thread free for user interactions and rendering.
        </p>
      </motion.div>
    </SlideLayout>
  );
}
