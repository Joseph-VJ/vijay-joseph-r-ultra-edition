import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Server, Layers, Network, Zap, ArrowRight, Box } from 'lucide-react';

const clusterCode = `// Cluster Module - Multi-Process Scaling
const cluster = require('cluster');
const http = require('http');
const numCPUs = require('os').cpus().length;

if (cluster.isPrimary) {
  console.log(\`Primary \${process.pid} running\`);
  
  // Fork workers for each CPU core
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(\`Worker \${worker.process.pid} died\`);
    cluster.fork(); // Auto-restart
  });
  
} else {
  // Workers share the same port!
  http.createServer((req, res) => {
    res.writeHead(200);
    res.end(\`Hello from Worker \${process.pid}\`);
  }).listen(8000);
  
  console.log(\`Worker \${process.pid} started\`);
}`;

const childProcessCode = `// Child Process - Execute External Commands
const { spawn, exec, fork } = require('child_process');

// spawn - Best for long-running processes
const ls = spawn('ls', ['-la', '/home']);
ls.stdout.on('data', (data) => console.log(data.toString()));
ls.stderr.on('data', (data) => console.error(data.toString()));
ls.on('close', (code) => console.log(\`Exit: \${code}\`));

// exec - Buffer output (best for short commands)
exec('cat package.json', (error, stdout, stderr) => {
  console.log(stdout);
});

// fork - Spawn Node.js process with IPC
const child = fork('worker.js');
child.send({ type: 'START', data: [1, 2, 3] });
child.on('message', (msg) => console.log('From child:', msg));

// worker.js
process.on('message', (msg) => {
  const result = msg.data.map(x => x * 2);
  process.send({ type: 'RESULT', result });
});`;

const ipcCode = `// IPC - Inter-Process Communication

// Primary process
const worker = cluster.fork();

worker.send({ type: 'COMPUTE', data: largeArray });

worker.on('message', (msg) => {
  if (msg.type === 'RESULT') {
    console.log('Computation result:', msg.result);
  }
});

// Worker process
process.on('message', (msg) => {
  if (msg.type === 'COMPUTE') {
    const result = heavyComputation(msg.data);
    process.send({ type: 'RESULT', result });
  }
});

// Shared memory with SharedArrayBuffer
const sharedBuffer = new SharedArrayBuffer(1024);
const view = new Int32Array(sharedBuffer);

// Atomic operations for thread safety
Atomics.add(view, 0, 1);
Atomics.load(view, 0);`;

export default function Slide55({ isActive }: { isActive: boolean }) {
  const [workers, setWorkers] = useState<{ id: number; load: number; requests: number }[]>([]);

  useEffect(() => {
    if (!isActive) return;

    // Initialize workers
    setWorkers([
      { id: 1, load: 0, requests: 0 },
      { id: 2, load: 0, requests: 0 },
      { id: 3, load: 0, requests: 0 },
      { id: 4, load: 0, requests: 0 },
    ]);

    // Simulate load balancing
    const interval = setInterval(() => {
      setWorkers(prev => {
        const target = Math.floor(Math.random() * prev.length);
        return prev.map((w, i) => ({
          ...w,
          load: i === target ? Math.min(100, w.load + 20) : Math.max(0, w.load - 5),
          requests: i === target ? w.requests + 1 : w.requests,
        }));
      });
    }, 300);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Cluster & Child Processes"
      >
        Node.js Multi-Process Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Cluster */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-cyber-violet-400" />
            Cluster Module
          </h4>
          <CodeBlock 
            code={clusterCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Child processes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Child Processes
          </h4>
          <CodeBlock 
            code={childProcessCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* IPC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-amber-400" />
            IPC & Shared Memory
          </h4>
          <CodeBlock 
            code={ipcCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Cluster visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Cluster Load Balancing Simulation
          </h4>

          <div className="flex items-center justify-center gap-8">
            {/* Primary */}
            <div className="text-center">
              <motion.div
                className="w-16 h-16 rounded-full bg-cyber-violet-500/30 border-2 border-cyber-violet-500 flex items-center justify-center"
                animate={{ boxShadow: ['0 0 10px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.8)', '0 0 10px rgba(139, 92, 246, 0.5)'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Server className="w-8 h-8 text-cyber-violet-400" />
              </motion.div>
              <div className="text-xs mt-2">Primary</div>
            </div>

            {/* Arrows */}
            <div className="flex flex-col gap-2">
              {[0, 1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  animate={{ x: [0, 20, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                >
                  <ArrowRight className="w-6 h-6 text-white/30" />
                </motion.div>
              ))}
            </div>

            {/* Workers */}
            <div className="grid grid-cols-2 gap-4">
              {workers.map((worker) => (
                <motion.div
                  key={worker.id}
                  className="relative"
                  animate={{
                    scale: worker.load > 80 ? [1, 1.05, 1] : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-20 h-20 rounded-lg bg-white/5 border border-white/20 flex flex-col items-center justify-center relative overflow-hidden">
                    <motion.div
                      className="absolute bottom-0 left-0 right-0"
                      style={{
                        backgroundColor: worker.load > 80 ? '#ef4444' : worker.load > 50 ? '#f59e0b' : '#10b981',
                      }}
                      animate={{ height: `${worker.load}%` }}
                    />
                    <Box className="w-6 h-6 text-white/70 relative z-10" />
                    <span className="text-xs mt-1 relative z-10">W{worker.id}</span>
                  </div>
                  <div className="text-[10px] text-center mt-1 text-white/50">
                    {worker.requests} req
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex justify-center gap-4 text-xs text-white/50">
            <span>Port :8000 shared across all workers</span>
            <span>•</span>
            <span>Round-robin load balancing (Linux/macOS)</span>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
