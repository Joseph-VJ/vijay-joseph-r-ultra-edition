import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, Zap, RefreshCw, TrendingUp, Box, Clock } from 'lucide-react';

const iteratorCode = `// Iterators & Generators

// Custom Iterator
const range = {
  from: 1,
  to: 5,
  [Symbol.iterator]() {
    return {
      current: this.from,
      last: this.to,
      next() {
        if (this.current <= this.last) {
          return { done: false, value: this.current++ };
        }
        return { done: true, value: undefined };
      }
    };
  }
};

for (const num of range) {
  console.log(num);  // 1, 2, 3, 4, 5
}`;

const generatorCode = `// Generator Functions
function* fibonacci() {
  let [a, b] = [0, 1];
  while (true) {
    yield a;
    [a, b] = [b, a + b];
  }
}

const fib = fibonacci();
fib.next(); // { value: 0, done: false }
fib.next(); // { value: 1, done: false }
fib.next(); // { value: 1, done: false }
fib.next(); // { value: 2, done: false }
fib.next(); // { value: 3, done: false }

// Generator with delegation
function* combined() {
  yield* [1, 2, 3];      // Delegate to iterable
  yield* range(4, 6);    // Delegate to generator
  yield 7;
}`;

const asyncGeneratorCode = `// Async Generators & for await
async function* fetchPages(urls: string[]) {
  for (const url of urls) {
    const response = await fetch(url);
    const data = await response.json();
    yield data;
  }
}

// Consuming async generator
async function processPages() {
  const urls = ['/api/page/1', '/api/page/2', '/api/page/3'];
  
  for await (const pageData of fetchPages(urls)) {
    console.log('Received:', pageData);
    // Process each page as it arrives
  }
}

// Streaming with async iteration
async function* streamData(source: ReadableStream) {
  const reader = source.getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      yield value;
    }
  } finally {
    reader.releaseLock();
  }
}`;

export default function Slide44({ isActive }: { isActive: boolean }) {
  const [fibSequence, setFibSequence] = useState<number[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    
    setFibSequence([]);
    setIsGenerating(true);

    const fibs = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];
    let index = 0;

    const interval = setInterval(() => {
      if (index < fibs.length) {
        setFibSequence(prev => [...prev, fibs[index]]);
        index++;
      } else {
        setIsGenerating(false);
        clearInterval(interval);
      }
    }, 400);

    return () => {
      clearInterval(interval);
      setIsGenerating(false);
    };
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Lazy Evaluation & Streaming Data"
      >
        Iterators & Generators
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Iterator code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-cyber-violet-400" />
            Custom Iterator
          </h4>
          <CodeBlock 
            code={iteratorCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Generator code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-matrix-green-400" />
            Generator Functions
          </h4>
          <CodeBlock 
            code={generatorCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Async generator code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-amber-400" />
            Async Generators
          </h4>
          <CodeBlock 
            code={asyncGeneratorCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Fibonacci visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-neon-pink-400" />
              Fibonacci Generator Visualization
            </h4>
            {isGenerating && (
              <motion.span 
                className="text-xs text-matrix-green-400"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                Yielding...
              </motion.span>
            )}
          </div>

          <div className="flex items-end gap-2 h-32 justify-center">
            {fibSequence.map((num, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
              >
                <motion.div
                  className="rounded-lg flex items-end justify-center text-xs font-mono"
                  style={{
                    width: '40px',
                    height: `${Math.max(20, Math.min(num * 3, 100))}px`,
                    backgroundColor: `hsl(${260 + i * 10}, 70%, 50%)`,
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: Math.max(20, Math.min(num * 3, 100)) }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="pb-1">{num}</span>
                </motion.div>
                <span className="text-[10px] text-white/50 mt-1">
                  yield {i + 1}
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Use cases */}
      <motion.div
        className="mt-4 grid grid-cols-4 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {[
          { icon: Box, title: 'Infinite Sequences', desc: 'Lazy evaluation', color: '#8b5cf6' },
          { icon: Network, title: 'Pagination', desc: 'Fetch on demand', color: '#10b981' },
          { icon: Clock, title: 'State Machines', desc: 'Step-by-step logic', color: '#f59e0b' },
          { icon: Zap, title: 'Streaming Data', desc: 'Process chunks', color: '#ec4899' },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title} className="p-3">
              <Icon className="w-5 h-5 mb-2" style={{ color: item.color }} />
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="text-xs text-white/50">{item.desc}</div>
            </GlassCard>
          );
        })}
      </motion.div>
    </SlideLayout>
  );
}
