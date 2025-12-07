import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Box, Wand2, Layers, Zap } from 'lucide-react';

const genericsBasic = `// Generic Functions
function identity<T>(arg: T): T {
  return arg;
}

identity<string>("hello");  // Explicit
identity(42);                // Inferred as number

// Generic with constraints
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);  // ✓ Safe!
  return arg;
}

logLength("hello");     // ✓ string has length
logLength([1, 2, 3]);   // ✓ array has length
logLength(123);         // ✗ number has no length`;

const genericsAdvanced = `// Multiple Type Parameters
function merge<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const merged = merge(
  { name: "Vijay" },
  { age: 28 }
);
// Type: { name: string } & { age: number }

// keyof and Mapped Types
function getProperty<T, K extends keyof T>(
  obj: T, 
  key: K
): T[K] {
  return obj[key];
}

const person = { name: "Vijay", age: 28 };
getProperty(person, "name");  // ✓ returns string
getProperty(person, "foo");   // ✗ Error!`;

const utilityTypes = `// Built-in Utility Types (All Generic!)

// Partial - Make all properties optional
type PartialUser = Partial<User>;
// { name?: string; email?: string; age?: number; }

// Required - Make all properties required
type RequiredConfig = Required<Config>;

// Readonly - Make all properties immutable
type FrozenState = Readonly<State>;

// Pick - Select specific properties
type NameAndEmail = Pick<User, "name" | "email">;

// Omit - Exclude specific properties
type UserWithoutPassword = Omit<User, "password">;

// Record - Create object type with keys
type UserRoles = Record<string, "admin" | "user">;

// ReturnType - Extract function return type
type Result = ReturnType<typeof fetchData>;

// Parameters - Extract function parameters
type Args = Parameters<typeof fetchData>;`;

const conditionalTypes = `// Conditional Types
type IsString<T> = T extends string ? true : false;

type A = IsString<"hello">;  // true
type B = IsString<42>;       // false

// infer keyword - Extract types
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Resolved = UnwrapPromise<Promise<string>>;  // string
type NotPromise = UnwrapPromise<number>;         // number

// Distributive Conditional Types
type ToArray<T> = T extends any ? T[] : never;

type StrOrNumArray = ToArray<string | number>;
// string[] | number[] (not (string | number)[])

// Template Literal Types (TS 4.1+)
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickHandler = EventName<"click">;  // "onClick"`;

export default function Slide36({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Write once, use with any type"
      >
        Generics & Utility Types
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Basic generics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-cyber-violet-400" />
            Generic Basics
          </h4>
          <CodeBlock code={genericsBasic} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Advanced generics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Advanced Patterns
          </h4>
          <CodeBlock code={genericsAdvanced} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Utility types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-amber-400" />
            Built-in Utility Types
          </h4>
          <CodeBlock code={utilityTypes} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Conditional types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Conditional & Template Types
          </h4>
          <CodeBlock code={conditionalTypes} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Pro tips */}
      <motion.div
        className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GlassCard className="p-3">
          <p className="text-sm">
            <span className="text-matrix-green-400 font-semibold">✓ Use Generics When:</span>{' '}
            <span className="text-white/70">
              A function/class works with multiple types but needs type relationships preserved.
            </span>
          </p>
        </GlassCard>

        <GlassCard className="p-3">
          <p className="text-sm">
            <span className="text-amber-400 font-semibold">⚠️ Avoid Over-Engineering:</span>{' '}
            <span className="text-white/70">
              Start simple. Add generics when you find yourself duplicating code for different types.
            </span>
          </p>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
