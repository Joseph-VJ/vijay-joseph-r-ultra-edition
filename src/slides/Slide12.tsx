import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';

interface StackFrame {
  id: number;
  name: string;
  status: 'active' | 'waiting' | 'done';
  line: number;
}

interface HeapObject {
  id: number;
  name: string;
  type: string;
  refs: number[];
  x: number;
  y: number;
}

const codeExample = `function main() {
  let user = { name: "Vijay" };
  let greeting = greet(user);
  console.log(greeting);
}

function greet(person) {
  let message = "Hello, " + person.name;
  return format(message);
}

function format(text) {
  return text.toUpperCase() + "!";
}

main();`;

const executionSteps = [
  { stack: [{ id: 1, name: 'main()', status: 'active' as const, line: 1 }], heap: [{ id: 1, name: 'user', type: 'Object', refs: [], x: 50, y: 50 }], line: 2, description: 'main() called, user object created on heap' },
  { stack: [{ id: 1, name: 'main()', status: 'waiting' as const, line: 3 }, { id: 2, name: 'greet(person)', status: 'active' as const, line: 7 }], heap: [{ id: 1, name: 'user', type: 'Object', refs: [], x: 50, y: 50 }, { id: 2, name: 'person', type: 'Reference → user', refs: [1], x: 200, y: 50 }], line: 7, description: 'greet() pushed onto stack, person references user' },
  { stack: [{ id: 1, name: 'main()', status: 'waiting' as const, line: 3 }, { id: 2, name: 'greet(person)', status: 'waiting' as const, line: 8 }, { id: 3, name: 'format(text)', status: 'active' as const, line: 12 }], heap: [{ id: 1, name: 'user', type: 'Object', refs: [], x: 50, y: 50 }, { id: 2, name: 'message', type: 'String', refs: [], x: 200, y: 120 }], line: 12, description: 'format() pushed, message string created' },
  { stack: [{ id: 1, name: 'main()', status: 'waiting' as const, line: 3 }, { id: 2, name: 'greet(person)', status: 'active' as const, line: 9 }], heap: [{ id: 1, name: 'user', type: 'Object', refs: [], x: 50, y: 50 }, { id: 3, name: 'result', type: 'String', refs: [], x: 350, y: 80 }], line: 9, description: 'format() returns, popped from stack' },
  { stack: [{ id: 1, name: 'main()', status: 'active' as const, line: 4 }], heap: [{ id: 1, name: 'user', type: 'Object', refs: [], x: 50, y: 50 }, { id: 3, name: 'greeting', type: 'String', refs: [], x: 200, y: 50 }], line: 4, description: 'greet() returns, console.log called' },
  { stack: [], heap: [{ id: 4, name: '(GC candidates)', type: 'Unreachable', refs: [], x: 200, y: 100 }], line: 16, description: 'main() complete, objects eligible for GC' },
];

export default function Slide12({ isActive }: { isActive: boolean }) {
  const [step, setStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setStep(0);
      setIsPlaying(false);
    }
  }, [isActive]);

  useEffect(() => {
    if (isPlaying && step < executionSteps.length - 1) {
      const timer = setTimeout(() => setStep(s => s + 1), 2000);
      return () => clearTimeout(timer);
    } else if (step >= executionSteps.length - 1) {
      setIsPlaying(false);
    }
  }, [isPlaying, step]);

  const currentStep = executionSteps[step];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Watch the call stack grow and shrink as functions execute"
      >
        Call Stack & Heap Animation
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Code panel */}
        <GlassCard className="p-4 lg:col-span-1">
          <h4 className="text-sm font-semibold text-matrix-green-400 mb-3">Source Code</h4>
          <pre className="text-xs overflow-auto max-h-[280px]">
            {codeExample.split('\n').map((line, i) => (
              <div 
                key={i}
                className={`px-2 py-0.5 rounded transition-all ${
                  currentStep.line === i + 1 
                    ? 'bg-cyber-violet-500/30 text-white' 
                    : 'text-white/50'
                }`}
              >
                <span className="text-white/30 mr-3">{i + 1}</span>
                {line || ' '}
              </div>
            ))}
          </pre>
        </GlassCard>

        {/* Call Stack visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold text-cyber-violet-400 mb-3">Call Stack (LIFO)</h4>
          <div className="relative h-[250px] flex flex-col-reverse gap-2 items-center justify-start pb-4">
            {/* Stack base */}
            <div className="w-full h-2 bg-white/10 rounded-full" />
            
            <AnimatePresence mode="popLayout">
              {currentStep.stack.map((frame, i) => (
                <motion.div
                  key={frame.id}
                  initial={{ opacity: 0, y: -50, scale: 0.8 }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    boxShadow: frame.status === 'active' 
                      ? '0 0 20px rgba(139, 92, 246, 0.5)' 
                      : 'none'
                  }}
                  exit={{ opacity: 0, y: -30, scale: 0.8 }}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    frame.status === 'active' 
                      ? 'bg-cyber-violet-500/30 border-cyber-violet-400' 
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-sm">{frame.name}</span>
                    <span className="text-xs text-white/40">line {frame.line}</span>
                  </div>
                  {frame.status === 'active' && (
                    <motion.div 
                      className="w-2 h-2 rounded-full bg-matrix-green-400 absolute -left-1 top-1/2 -translate-y-1/2"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ repeat: Infinity, duration: 1 }}
                    />
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {currentStep.stack.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-white/40 text-sm"
              >
                Stack Empty
              </motion.div>
            )}
          </div>
        </GlassCard>

        {/* Heap visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold text-neon-pink-400 mb-3">Heap Memory</h4>
          <div className="relative h-[250px] bg-white/[0.02] rounded-lg overflow-hidden">
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
            
            <AnimatePresence>
              {currentStep.heap.map((obj) => (
                <motion.div
                  key={obj.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1, x: obj.x, y: obj.y }}
                  exit={{ opacity: 0, scale: 0 }}
                  className={`absolute p-2 rounded-lg border ${
                    obj.type === 'Unreachable' 
                      ? 'bg-red-500/20 border-red-400/50' 
                      : 'bg-matrix-green-500/20 border-matrix-green-400/50'
                  }`}
                  style={{ minWidth: '100px' }}
                >
                  <div className="text-xs font-mono">
                    <div className="font-semibold">{obj.name}</div>
                    <div className="text-white/50">{obj.type}</div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>

      {/* Controls and description */}
      <div className="mt-4 flex flex-col gap-3">
        <GlassCard className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="p-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => { setStep(0); setIsPlaying(false); }}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => step < executionSteps.length - 1 && setStep(s => s + 1)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                disabled={step >= executionSteps.length - 1}
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Step indicator */}
            <div className="flex gap-1">
              {executionSteps.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                    i === step ? 'bg-cyber-violet-400' : 'bg-white/20'
                  }`}
                  onClick={() => setStep(i)}
                />
              ))}
            </div>

            <span className="text-sm text-white/60">
              Step {step + 1} of {executionSteps.length}
            </span>
          </div>
        </GlassCard>

        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-3 rounded-lg bg-gradient-to-r from-cyber-violet-500/10 to-matrix-green-500/10 border border-white/10"
        >
          <span className="text-matrix-green-400">→</span>{' '}
          <span className="text-white/80">{currentStep.description}</span>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
