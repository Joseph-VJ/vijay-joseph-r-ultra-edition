import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Zap, Lock, Unlock, AlertTriangle } from 'lucide-react';

const basicTypes = `// Basic Types
let isDone: boolean = false;
let decimal: number = 6;
let color: string = "blue";
let list: number[] = [1, 2, 3];
let tuple: [string, number] = ["hello", 10];

// Special Types
let anything: any = 4;        // Escape hatch (avoid!)
let unknown: unknown = 4;     // Safe any
let nothing: void = undefined;
let nope: never;              // Function never returns

// Type Inference (preferred!)
let inferred = "TypeScript";  // Type: string
let nums = [1, 2, 3];         // Type: number[]`;

const interfaceCode = `// Interfaces - Shape of objects
interface User {
  id: number;
  name: string;
  email: string;
  age?: number;           // Optional
  readonly createdAt: Date; // Immutable
}

// Extending interfaces
interface Admin extends User {
  permissions: string[];
  level: "junior" | "senior" | "super";
}

// Type Alias (similar but different)
type ID = string | number;
type UserWithId = User & { uuid: ID };

// Generic Interface
interface Response<T> {
  data: T;
  status: number;
  message: string;
}

const userResponse: Response<User> = {
  data: { id: 1, name: "Vijay", ... },
  status: 200,
  message: "Success"
};`;

const advancedTypes = `// Union & Intersection
type StringOrNumber = string | number;
type Combined = TypeA & TypeB;

// Literal Types
type Direction = "up" | "down" | "left" | "right";
type HttpCode = 200 | 201 | 400 | 404 | 500;

// Type Guards
function process(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase(); // TS knows it's string
  }
  return value * 2; // TS knows it's number
}

// Utility Types
type Partial<T>;   // All optional
type Required<T>;  // All required  
type Readonly<T>;  // All readonly
type Pick<T, K>;   // Select properties
type Omit<T, K>;   // Exclude properties
type Record<K, V>; // Key-value object`;

const typeVsInterface = [
  { feature: 'Extend', type: '& intersection', interface: 'extends keyword' },
  { feature: 'Primitives', type: '✓ type ID = string', interface: '✗ Not possible' },
  { feature: 'Union', type: '✓ type A = B | C', interface: '✗ Not possible' },
  { feature: 'Merge', type: '✗ Error on duplicate', interface: '✓ Auto-merged' },
  { feature: 'Implement', type: '✓ class implements', interface: '✓ class implements' },
];

export default function Slide35({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="TypeScript's type system from basics to advanced"
      >
        TypeScript Type System Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basic types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            Basic Types
          </h4>
          <CodeBlock code={basicTypes} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Interfaces */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-matrix-green-400" />
            Interfaces & Types
          </h4>
          <CodeBlock code={interfaceCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Advanced types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Advanced Patterns
          </h4>
          <CodeBlock code={advancedTypes} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Type vs Interface comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Type vs Interface</h4>
          
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="font-semibold text-white/60 py-1">Feature</div>
            <div className="font-semibold text-center py-1 text-amber-400">type</div>
            <div className="font-semibold text-center py-1 text-blue-400">interface</div>
            
            {typeVsInterface.map((row, i) => (
              <>
                <div key={`f-${i}`} className="py-2 text-white/70 border-t border-white/5">{row.feature}</div>
                <div key={`t-${i}`} className="py-2 text-center font-mono text-white/60 border-t border-white/5">{row.type}</div>
                <div key={`i-${i}`} className="py-2 text-center font-mono text-white/60 border-t border-white/5">{row.interface}</div>
              </>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Best practice */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm">
          <span className="text-blue-400 font-semibold">💡 Best Practice:</span>{' '}
          <span className="text-white/80">
            Use <code className="text-matrix-green-400">interface</code> for objects and classes.
            Use <code className="text-amber-400">type</code> for unions, primitives, and computed types.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
