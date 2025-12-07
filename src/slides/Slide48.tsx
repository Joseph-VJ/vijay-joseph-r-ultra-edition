import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Eye, Network, Cpu, Zap, FileCode, ArrowRight } from 'lucide-react';

const observableCode = `// Observable Pattern (RxJS-inspired)
class Observable {
  constructor(subscribe) {
    this._subscribe = subscribe;
  }
  
  subscribe(observer) {
    return this._subscribe(observer);
  }
  
  pipe(...operators) {
    return operators.reduce(
      (obs, op) => op(obs), 
      this
    );
  }
}

// Creating observables
const clicks$ = new Observable(observer => {
  document.addEventListener('click', e => {
    observer.next(e);
  });
  return () => document.removeEventListener('click');
});

const timer$ = new Observable(observer => {
  let i = 0;
  const id = setInterval(() => observer.next(i++), 1000);
  return () => clearInterval(id);
});`;

const operatorsCode = `// RxJS-style Operators
const map = fn => source => new Observable(observer => {
  return source.subscribe({
    next: value => observer.next(fn(value)),
    error: err => observer.error(err),
    complete: () => observer.complete()
  });
});

const filter = predicate => source => new Observable(observer => {
  return source.subscribe({
    next: value => predicate(value) && observer.next(value),
    error: err => observer.error(err),
    complete: () => observer.complete()
  });
});

const debounce = ms => source => new Observable(observer => {
  let timeout;
  return source.subscribe({
    next: value => {
      clearTimeout(timeout);
      timeout = setTimeout(() => observer.next(value), ms);
    }
  });
});

// Usage
const subscription = clicks$.pipe(
  debounce(300),
  map(e => ({ x: e.clientX, y: e.clientY })),
  filter(pos => pos.x > 100)
).subscribe({
  next: pos => console.log('Click:', pos)
});`;

const signalsCode = `// Signals Pattern (Solid/Angular)
function createSignal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();
  
  const read = () => {
    // Track subscriber
    if (currentEffect) {
      subscribers.add(currentEffect);
    }
    return value;
  };
  
  const write = (newValue) => {
    value = newValue;
    // Notify all subscribers
    subscribers.forEach(fn => fn());
  };
  
  return [read, write];
}

// Usage
const [count, setCount] = createSignal(0);

createEffect(() => {
  console.log('Count changed:', count());
});

setCount(1);  // Logs: "Count changed: 1"
setCount(2);  // Logs: "Count changed: 2"`;

const patterns = [
  {
    name: 'Observable',
    lib: 'RxJS',
    style: 'Push-based',
    useCase: 'Event streams',
    color: '#ec4899',
  },
  {
    name: 'Signal',
    lib: 'Solid/Angular',
    style: 'Pull-based',
    useCase: 'Fine-grained reactivity',
    color: '#8b5cf6',
  },
  {
    name: 'Store',
    lib: 'Zustand/Redux',
    style: 'Pub/Sub',
    useCase: 'Global state',
    color: '#10b981',
  },
  {
    name: 'Ref',
    lib: 'Vue',
    style: 'Proxy-based',
    useCase: 'Reactive values',
    color: '#06b6d4',
  },
];

export default function Slide48({ isActive }: { isActive: boolean }) {
  const [events, setEvents] = useState<{ type: string; time: number }[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const eventTypes = ['click', 'scroll', 'keypress', 'mousemove', 'input'];
    setEvents([]);

    const interval = setInterval(() => {
      const type = eventTypes[Math.floor(Math.random() * eventTypes.length)];
      setEvents(prev => [...prev.slice(-5), { type, time: Date.now() }]);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Push vs Pull Reactive Patterns"
      >
        Observables & Signals
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Observable implementation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-neon-pink-400" />
            Observable Pattern
          </h4>
          <CodeBlock 
            code={observableCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Operators */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-cyber-violet-400" />
            Operators
          </h4>
          <CodeBlock 
            code={operatorsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Signals */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-matrix-green-400" />
            Signals Pattern
          </h4>
          <CodeBlock 
            code={signalsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Pattern comparison */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {/* Pattern types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-amber-400" />
            Reactive Patterns Comparison
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {patterns.map((pattern, i) => (
              <motion.div
                key={pattern.name}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${pattern.color}40`,
                  backgroundColor: `${pattern.color}10`,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold" style={{ color: pattern.color }}>
                    {pattern.name}
                  </span>
                  <span className="text-xs text-white/50">{pattern.lib}</span>
                </div>
                <div className="text-xs text-white/60">{pattern.style}</div>
                <div className="text-xs text-white/40 mt-1">→ {pattern.useCase}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Event stream visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-matrix-green-400" />
            Event Stream Simulation
          </h4>

          <div className="relative h-48 bg-black/20 rounded-lg p-3 overflow-hidden">
            <div className="absolute left-0 top-1/2 w-full h-0.5 bg-white/10" />
            
            <div className="flex items-center gap-2 absolute bottom-3 left-3 right-3">
              <span className="text-xs text-white/50">Events:</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
              
              {events.map((event, i) => (
                <motion.div
                  key={event.time}
                  className="px-2 py-1 rounded text-xs font-mono"
                  style={{
                    backgroundColor: `hsl(${(i * 60) % 360}, 70%, 40%)`,
                  }}
                  initial={{ opacity: 0, scale: 0, x: -20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                >
                  {event.type}
                </motion.div>
              ))}
            </div>

            <div className="text-xs text-white/30 absolute top-3 right-3">
              stream$
            </div>

            {/* Marble diagram */}
            <div className="absolute top-12 left-3 right-3 flex items-center gap-2">
              <span className="text-xs text-white/50 w-16">filter()</span>
              <div className="flex-1 h-0.5 bg-cyber-violet-500/30" />
            </div>
            <div className="absolute top-20 left-3 right-3 flex items-center gap-2">
              <span className="text-xs text-white/50 w-16">map()</span>
              <div className="flex-1 h-0.5 bg-matrix-green-500/30" />
            </div>
            <div className="absolute top-28 left-3 right-3 flex items-center gap-2">
              <span className="text-xs text-white/50 w-16">debounce()</span>
              <div className="flex-1 h-0.5 bg-neon-pink-500/30" />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
