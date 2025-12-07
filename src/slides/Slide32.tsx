import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Play, Eye, Box, ArrowRight } from 'lucide-react';

const closureCode = `function createCounter() {
  let count = 0;  // 👈 Private variable
  
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter1 = createCounter();
const counter2 = createCounter();

counter1.increment(); // 1
counter1.increment(); // 2
counter2.increment(); // 1 (separate closure!)

// count is NOT accessible directly!
// counter1.count → undefined`;

const executionContexts = [
  {
    name: 'Global Context',
    variables: ['createCounter: function', 'counter1: undefined', 'counter2: undefined'],
    color: '#8b5cf6',
  },
  {
    name: 'createCounter() Execution',
    variables: ['count: 0', '(returns object with methods)'],
    color: '#10b981',
  },
  {
    name: "counter1's Closure",
    variables: ['count: 0 → 1 → 2', '(preserved in memory!)'],
    color: '#f59e0b',
  },
];

export default function Slide32({ isActive }: { isActive: boolean }) {
  const [step, setStep] = useState(0);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setStep(0);
      setCount1(0);
      setCount2(0);
    }
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="How functions remember their birth environment"
      >
        Closures Visualized
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-cyber-violet-400" />
            The Counter Factory
          </h4>
          <CodeBlock code={closureCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-matrix-green-400" />
            Memory Visualization
          </h4>

          {/* Execution contexts */}
          <div className="space-y-3 mb-6">
            {executionContexts.map((ctx, i) => (
              <motion.div
                key={ctx.name}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${ctx.color}50`,
                  backgroundColor: `${ctx.color}10`,
                }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="text-sm font-semibold mb-1" style={{ color: ctx.color }}>
                  {ctx.name}
                </div>
                <div className="text-xs text-white/60 font-mono">
                  {ctx.variables.map((v, j) => (
                    <div key={j}>{v}</div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Interactive demo */}
          <div className="p-4 rounded-xl bg-black/20 border border-white/10">
            <h5 className="text-sm font-semibold mb-3">Interactive Demo</h5>
            
            <div className="grid grid-cols-2 gap-4">
              {/* Counter 1 */}
              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                <div className="text-xs text-amber-400 mb-2">counter1</div>
                <div className="text-3xl font-bold text-center mb-2">{count1}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCount1(c => c + 1)}
                    className="flex-1 py-1 text-sm rounded bg-amber-500/20 hover:bg-amber-500/30"
                  >
                    ++
                  </button>
                  <button
                    onClick={() => setCount1(c => c - 1)}
                    className="flex-1 py-1 text-sm rounded bg-amber-500/20 hover:bg-amber-500/30"
                  >
                    --
                  </button>
                </div>
              </div>

              {/* Counter 2 */}
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/30">
                <div className="text-xs text-cyan-400 mb-2">counter2</div>
                <div className="text-3xl font-bold text-center mb-2">{count2}</div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCount2(c => c + 1)}
                    className="flex-1 py-1 text-sm rounded bg-cyan-500/20 hover:bg-cyan-500/30"
                  >
                    ++
                  </button>
                  <button
                    onClick={() => setCount2(c => c - 1)}
                    className="flex-1 py-1 text-sm rounded bg-cyan-500/20 hover:bg-cyan-500/30"
                  >
                    --
                  </button>
                </div>
              </div>
            </div>

            <p className="text-xs text-white/50 mt-3 text-center">
              Each counter has its own private `count` - they don't interfere!
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Key insight */}
      <motion.div
        className="mt-4 p-4 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 to-matrix-green-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-cyber-violet-500/20">
            <ArrowRight className="w-5 h-5 text-cyber-violet-400" />
          </div>
          <div>
            <p className="font-semibold text-cyber-violet-400 mb-1">Closure = Function + Lexical Environment</p>
            <p className="text-sm text-white/70">
              When a function is created, it captures a reference to its surrounding scope. 
              This "backpack" of variables travels with the function wherever it goes, 
              even after the outer function has returned.
            </p>
          </div>
        </div>
      </motion.div>
    </SlideLayout>
  );
}
