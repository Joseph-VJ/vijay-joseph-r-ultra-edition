import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart } from '@/components/ui';
import { Cpu, Zap, ArrowRight, Box, Layers } from 'lucide-react';

const memoryComparison = [
  { label: 'Rust (Zero-cost)', value: 5, color: '#f97316' },
  { label: 'Go (GC)', value: 45, color: '#00d9ff' },
  { label: 'Java (GC)', value: 120, color: '#ef4444' },
  { label: 'Python (GC)', value: 280, color: '#eab308' },
  { label: 'JavaScript (GC)', value: 150, color: '#8b5cf6' },
];

const rustOwnership = [
  { 
    title: 'Ownership', 
    code: `let s1 = String::from("hello");
let s2 = s1; // s1 moved to s2
// s1 no longer valid!`,
    description: 'Each value has exactly ONE owner. When owner goes out of scope, value is dropped.',
  },
  { 
    title: 'Borrowing', 
    code: `let s1 = String::from("hello");
let len = calculate_length(&s1);
// s1 still valid - only borrowed`,
    description: 'References allow temporary access without ownership transfer.',
  },
  { 
    title: 'Lifetimes', 
    code: `fn longest<'a>(x: &'a str, y: &'a str) 
  -> &'a str {
  if x.len() > y.len() { x } else { y }
}`,
    description: 'Compiler tracks how long references are valid to prevent dangling pointers.',
  },
];

const stackVsHeap = [
  { 
    location: 'Stack', 
    icon: <Layers className="w-5 h-5" />,
    color: '#10b981',
    characteristics: ['Fixed size at compile time', 'Super fast (LIFO)', 'Auto cleanup', 'Local variables'],
  },
  { 
    location: 'Heap', 
    icon: <Box className="w-5 h-5" />,
    color: '#8b5cf6',
    characteristics: ['Dynamic size', 'Slower (pointer indirection)', 'Manual/GC cleanup', 'Long-lived data'],
  },
];

export default function Slide17({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Rust's ownership vs Garbage Collection - the fundamental tradeoff"
      >
        Memory Management: Rust vs GC Languages
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Memory overhead chart */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyber-violet-400" />
            Memory Overhead (MB for 100k objects)
          </h4>
          
          <AnimatedBarChart
            data={memoryComparison}
            maxValue={300}
            height={180}
          />
          
          <p className="text-xs text-white/50 mt-2 text-center">
            Lower is better. Rust has near-zero runtime overhead.
          </p>
        </GlassCard>

        {/* Stack vs Heap */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4">Stack vs Heap</h4>
          
          <div className="grid grid-cols-2 gap-3">
            {stackVsHeap.map((item, i) => (
              <motion.div
                key={item.location}
                className="p-3 rounded-lg border"
                style={{ 
                  borderColor: `${item.color}50`,
                  backgroundColor: `${item.color}10`,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-2" style={{ color: item.color }}>
                  {item.icon}
                  <span className="font-semibold">{item.location}</span>
                </div>
                <ul className="space-y-1">
                  {item.characteristics.map((char, j) => (
                    <li key={j} className="text-xs text-white/70 flex items-start gap-1">
                      <span className="text-white/30">•</span>
                      {char}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Rust's ownership model */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4">
            <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-4 h-4 text-orange-400" />
              Rust's Ownership Model
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {rustOwnership.map((concept, i) => (
                <motion.div
                  key={concept.title}
                  className="p-4 rounded-lg bg-orange-500/5 border border-orange-500/20"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <h5 className="font-semibold text-orange-400 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center text-xs">
                      {i + 1}
                    </span>
                    {concept.title}
                  </h5>
                  
                  <pre className="text-[10px] bg-black/30 p-2 rounded mb-2 overflow-x-auto">
                    <code className="text-orange-300">{concept.code}</code>
                  </pre>
                  
                  <p className="text-xs text-white/60">{concept.description}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Comparison insight */}
      <motion.div
        className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30">
          <p className="text-sm">
            <span className="text-orange-400 font-semibold">Rust:</span>{' '}
            <span className="text-white/80">
              Compiler enforces memory safety. No GC pauses, predictable performance. 
              Steeper learning curve but zero runtime cost.
            </span>
          </p>
        </div>
        
        <div className="p-3 rounded-xl bg-matrix-green-500/10 border border-matrix-green-500/30">
          <p className="text-sm">
            <span className="text-matrix-green-400 font-semibold">GC Languages:</span>{' '}
            <span className="text-white/80">
              Easier to write, but GC pauses can cause latency spikes. 
              Great for most apps, problematic for real-time systems.
            </span>
          </p>
        </div>
      </motion.div>
    </SlideLayout>
  );
}
