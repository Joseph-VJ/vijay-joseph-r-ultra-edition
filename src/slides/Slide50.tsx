import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Cpu, Zap, HardDrive, Network, ArrowRight, Layers } from 'lucide-react';

const testingTypesCode = `// Testing Types with Conditional Types
type Expect<T extends true> = T;
type Equal<X, Y> = 
  (<T>() => T extends X ? 1 : 2) extends
  (<T>() => T extends Y ? 1 : 2) ? true : false;

// Type tests (compile-time assertions!)
type cases = [
  Expect<Equal<string, string>>,     // ✓ passes
  Expect<Equal<number, number>>,     // ✓ passes
  // Expect<Equal<string, number>>,  // ✗ would fail
];

// Testing utility types
type MyPick<T, K extends keyof T> = {
  [P in K]: T[P];
};

type User = { name: string; age: number; email: string };
type NameOnly = MyPick<User, "name">;

type test = Expect<Equal<NameOnly, { name: string }>>;`;

const typeGymnasticsCode = `// Advanced Type Gymnastics

// Deep Readonly
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object 
    ? DeepReadonly<T[P]> 
    : T[P];
};

// Tuple to Union
type TupleToUnion<T extends any[]> = T[number];
type Result = TupleToUnion<[1, 2, 3]>;  // 1 | 2 | 3

// String to Union
type StringToUnion<S extends string> = 
  S extends \`\${infer First}\${infer Rest}\`
    ? First | StringToUnion<Rest>
    : never;
type Chars = StringToUnion<"abc">;  // "a" | "b" | "c"

// Get Required Keys
type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K
}[keyof T];`;

const performanceCode = `// Type-Level Performance Tips

// ❌ Slow: Deep recursive types
type SlowFlatten<T> = T extends any[]
  ? SlowFlatten<T[number]>
  : T;

// ✓ Fast: Limit recursion depth
type Flatten<T, Depth extends number = 5> = {
  done: T;
  recur: T extends any[]
    ? Flatten<T[number], [-1, 0, 1, 2, 3, 4][Depth]>
    : T;
}[Depth extends -1 ? "done" : "recur"];

// ✓ Use interface extends over type intersections
interface Good extends Base {
  extra: string;
}

// ❌ Slow for large types
type Slow = Base & { extra: string };

// ✓ Prefer tuples over arrays for fixed sizes
type Point = [number, number, number];`;

const challenges = [
  { name: 'Type Challenges', difficulty: 'Beginner → Expert', color: '#8b5cf6' },
  { name: 'ts-reset', difficulty: 'Practical fixes', color: '#10b981' },
  { name: 'Effect-TS', difficulty: 'Functional TS', color: '#f59e0b' },
  { name: 'Zod', difficulty: 'Schema validation', color: '#ec4899' },
];

export default function Slide50({ isActive }: { isActive: boolean }) {
  const [complexity, setComplexity] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setComplexity(prev => (prev + 1) % 100);
    }, 50);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Type-Level Programming Mastery"
      >
        TypeScript Type Gymnastics
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Testing types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyber-violet-400" />
            Testing Types
          </h4>
          <CodeBlock 
            code={testingTypesCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Advanced patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Type Gymnastics
          </h4>
          <CodeBlock 
            code={typeGymnasticsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Performance */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Performance Tips
          </h4>
          <CodeBlock 
            code={performanceCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Type complexity visualization */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-neon-pink-400" />
            Type Complexity Meter
          </h4>

          <div className="relative h-32 bg-black/20 rounded-lg p-4">
            <div className="flex items-end h-full gap-1 justify-center">
              {Array.from({ length: 20 }).map((_, i) => {
                const height = Math.sin((i + complexity) * 0.3) * 30 + 50;
                const hue = 260 + (i * 5);
                return (
                  <motion.div
                    key={i}
                    className="w-3 rounded-t"
                    style={{
                      backgroundColor: `hsl(${hue}, 70%, 50%)`,
                    }}
                    animate={{ height }}
                    transition={{ duration: 0.1 }}
                  />
                );
              })}
            </div>
            <div className="absolute bottom-2 left-0 right-0 flex justify-between px-4 text-xs text-white/40">
              <span>Simple</span>
              <span>Complex</span>
              <span>🤯 Recursive</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Network className="w-4 h-4 text-cyber-violet-400" />
            Learning Resources
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {challenges.map((c, i) => (
              <motion.div
                key={c.name}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${c.color}40`,
                  backgroundColor: `${c.color}10`,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="font-semibold" style={{ color: c.color }}>
                  {c.name}
                </div>
                <div className="text-xs text-white/50">{c.difficulty}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-matrix-green-500/10 border border-matrix-green-500/30 rounded-lg">
            <div className="text-xs text-white/70">
              <strong className="text-matrix-green-400">Pro Tip:</strong>
              <p className="mt-1">
                Use <code className="bg-black/30 px-1 rounded">tsc --noEmit --extendedDiagnostics</code> to measure type-checking performance.
              </p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
