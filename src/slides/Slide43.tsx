import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, AlertCircle, CheckCircle, XCircle, Workflow } from 'lucide-react';

const discriminatedUnionCode = `// Discriminated Unions - Type-Safe State
type NetworkState = 
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: User[] }
  | { status: 'error'; error: string };

function handleState(state: NetworkState) {
  switch (state.status) {
    case 'idle':
      return <Idle />;
    case 'loading':
      return <Spinner />;
    case 'success':
      // TypeScript knows data exists here!
      return <UserList users={state.data} />;
    case 'error':
      // TypeScript knows error exists here!
      return <Error message={state.error} />;
  }
}`;

const exhaustiveCheckCode = `// Exhaustive Checking with never
type Shape = 
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number }
  | { kind: 'triangle'; base: number; height: number };

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2;
    case 'square':
      return shape.side ** 2;
    case 'triangle':
      return (shape.base * shape.height) / 2;
    default:
      // This ensures all cases are handled!
      const _exhaustiveCheck: never = shape;
      return _exhaustiveCheck;
  }
}`;

const resultTypeCode = `// Result Type Pattern (Rust-inspired)
type Result<T, E = Error> = 
  | { ok: true; value: T }
  | { ok: false; error: E };

function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return { ok: false, error: "Division by zero" };
  }
  return { ok: true, value: a / b };
}

// Usage with type narrowing
const result = divide(10, 2);

if (result.ok) {
  console.log(result.value);  // ✓ value is number
} else {
  console.error(result.error); // ✓ error is string
}`;

const stateTransitions = [
  { from: 'idle', to: 'loading', action: 'fetch()' },
  { from: 'loading', to: 'success', action: 'response' },
  { from: 'loading', to: 'error', action: 'catch()' },
  { from: 'error', to: 'loading', action: 'retry()' },
  { from: 'success', to: 'loading', action: 'refetch()' },
];

const stateColors: Record<string, string> = {
  idle: '#6b7280',
  loading: '#8b5cf6',
  success: '#10b981',
  error: '#ef4444',
};

export default function Slide43({ isActive }: { isActive: boolean }) {
  const [currentState, setCurrentState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (!isActive) return;

    const states: Array<'idle' | 'loading' | 'success' | 'error'> = 
      ['idle', 'loading', 'success', 'loading', 'error', 'loading', 'success'];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % states.length;
      setCurrentState(states[index]);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Type-Safe State Machines"
      >
        Discriminated Unions
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Discriminated Union code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-cyber-violet-400" />
            Network State Pattern
          </h4>
          <CodeBlock 
            code={discriminatedUnionCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Interactive State Machine */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Workflow className="w-4 h-4 text-matrix-green-400" />
            State Machine Visualization
          </h4>

          {/* States */}
          <div className="flex justify-center gap-4 mb-6">
            {(['idle', 'loading', 'success', 'error'] as const).map((state) => {
              const isActive = currentState === state;
              const Icon = state === 'success' ? CheckCircle : 
                          state === 'error' ? XCircle : 
                          state === 'loading' ? motion.div : AlertCircle;
              
              return (
                <motion.div
                  key={state}
                  className="flex flex-col items-center gap-2"
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                >
                  <motion.div
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2"
                    style={{
                      borderColor: stateColors[state],
                      backgroundColor: isActive ? `${stateColors[state]}30` : 'transparent',
                    }}
                    animate={{
                      boxShadow: isActive 
                        ? `0 0 20px ${stateColors[state]}60`
                        : 'none',
                    }}
                  >
                    {state === 'loading' && isActive ? (
                      <motion.div
                        className="w-6 h-6 border-2 border-t-transparent rounded-full"
                        style={{ borderColor: stateColors[state] }}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : (
                      <span style={{ color: stateColors[state] }}>
                        {state === 'success' && <CheckCircle className="w-6 h-6" />}
                        {state === 'error' && <XCircle className="w-6 h-6" />}
                        {state === 'idle' && <span className="text-2xl">○</span>}
                        {state === 'loading' && <span className="text-2xl">◐</span>}
                      </span>
                    )}
                  </motion.div>
                  <span 
                    className="text-xs font-mono capitalize"
                    style={{ color: stateColors[state] }}
                  >
                    {state}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* Transitions */}
          <div className="space-y-2">
            <div className="text-xs text-white/50 mb-2">Possible Transitions:</div>
            {stateTransitions.map((t, i) => (
              <div 
                key={i}
                className="flex items-center gap-2 text-xs p-2 rounded bg-black/20"
              >
                <span 
                  className="px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${stateColors[t.from]}30`, color: stateColors[t.from] }}
                >
                  {t.from}
                </span>
                <span className="text-white/30">→</span>
                <code className="text-cyber-violet-400">{t.action}</code>
                <span className="text-white/30">→</span>
                <span 
                  className="px-2 py-0.5 rounded"
                  style={{ backgroundColor: `${stateColors[t.to]}30`, color: stateColors[t.to] }}
                >
                  {t.to}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Additional patterns */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Exhaustive Checking</h4>
          <CodeBlock 
            code={exhaustiveCheckCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Result Type Pattern</h4>
          <CodeBlock 
            code={resultTypeCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
