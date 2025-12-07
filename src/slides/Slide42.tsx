import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Puzzle, Box, Cog, ArrowRight, Lightbulb } from 'lucide-react';

const genericsCode = `// Generic Functions & Constraints
function identity<T>(arg: T): T {
  return arg;
}

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Generic with constraints
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

// Multiple type parameters
function merge<T extends object, U extends object>(
  first: T, 
  second: U
): T & U {
  return { ...first, ...second };
}`;

const utilityTypesCode = `// Built-in Utility Types

// Partial - all props optional
type PartialUser = Partial<User>;

// Required - all props required  
type RequiredUser = Required<User>;

// Pick - select props
type UserName = Pick<User, 'name' | 'email'>;

// Omit - exclude props
type UserWithoutId = Omit<User, 'id'>;

// Record - key-value mapping
type UserRoles = Record<string, Role>;

// ReturnType - function return type
type FnResult = ReturnType<typeof myFunc>;

// Parameters - function params
type FnParams = Parameters<typeof myFunc>;

// Awaited - unwrap Promise
type Data = Awaited<Promise<User>>;`;

const conditionalTypesCode = `// Conditional Types
type IsString<T> = T extends string ? true : false;

type A = IsString<string>;  // true
type B = IsString<number>;  // false

// infer keyword - extract types
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type Unwrapped = UnwrapPromise<Promise<string>>;  // string

// Distributive conditional types
type ToArray<T> = T extends any ? T[] : never;

type Result = ToArray<string | number>;  // string[] | number[]

// Template literal types
type EventName<T extends string> = \`on\${Capitalize<T>}\`;

type ClickEvent = EventName<'click'>;  // "onClick"`;

const mappedTypesCode = `// Mapped Types
type ReadOnly<T> = {
  readonly [P in keyof T]: T[P];
};

type Optional<T> = {
  [P in keyof T]?: T[P];
};

// Key remapping (4.1+)
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K & string>}\`]: () => T[K];
};

type PersonGetters = Getters<{ name: string; age: number }>;
// { getName: () => string; getAge: () => number }`;

export default function Slide42({ isActive }: { isActive: boolean }) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: 'Generics', code: genericsCode },
    { label: 'Utility Types', code: utilityTypesCode },
    { label: 'Conditional', code: conditionalTypesCode },
    { label: 'Mapped', code: mappedTypesCode },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Type-Level Programming"
      >
        Advanced TypeScript Types
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Tabs and code */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4 h-full">
            <div className="flex gap-2 mb-4">
              {tabs.map((tab, i) => (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    activeTab === i
                      ? 'bg-cyber-violet-500 text-white'
                      : 'bg-white/10 text-white/60 hover:bg-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <CodeBlock 
                code={tabs[activeTab].code} 
                language="typescript" 
                showLineNumbers={false}
              />
            </motion.div>
          </GlassCard>
        </div>

        {/* Type concepts */}
        <div className="space-y-3">
          <GlassCard className="p-4">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Puzzle className="w-4 h-4 text-cyber-violet-400" />
              Type Inference
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-2 rounded bg-cyber-violet-500/10">
                <code className="text-cyber-violet-400">const x = 5;</code>
                <span className="text-white/50 ml-2">// x: number</span>
              </div>
              <div className="p-2 rounded bg-matrix-green-500/10">
                <code className="text-matrix-green-400">[1, 2, 3].map(x =&gt; x * 2)</code>
                <span className="text-white/50 ml-2">// number[]</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-4">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Box className="w-4 h-4 text-matrix-green-400" />
              Type Narrowing
            </h4>
            <pre className="text-[10px] font-mono text-white/70 bg-black/20 p-2 rounded">
{`if (typeof x === "string") {
  x.toUpperCase(); // ✓ OK
}

if ("name" in obj) {
  obj.name; // ✓ narrowed
}`}
            </pre>
          </GlassCard>

          <GlassCard className="p-4">
            <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Type Guards
            </h4>
            <pre className="text-[10px] font-mono text-white/70 bg-black/20 p-2 rounded">
{`function isUser(x: any): x is User {
  return "name" in x && "id" in x;
}

if (isUser(data)) {
  data.name; // ✓ User type
}`}
            </pre>
          </GlassCard>
        </div>
      </div>

      {/* Type relationships */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Type Relationships Flow</h4>
          
          <div className="flex items-center justify-center gap-3 overflow-x-auto py-2">
            {[
              { type: 'unknown', color: '#6b7280', desc: 'Top type' },
              { type: 'object', color: '#8b5cf6', desc: 'Objects' },
              { type: 'string | number', color: '#10b981', desc: 'Union' },
              { type: 'string & Branded', color: '#f59e0b', desc: 'Intersection' },
              { type: '"literal"', color: '#ec4899', desc: 'Literal' },
              { type: 'never', color: '#ef4444', desc: 'Bottom type' },
            ].map((item, i) => (
              <div key={item.type} className="flex items-center gap-3">
                <div
                  className="px-3 py-2 rounded-lg border text-center min-w-[100px]"
                  style={{
                    borderColor: `${item.color}60`,
                    backgroundColor: `${item.color}20`,
                  }}
                >
                  <code className="text-xs font-mono" style={{ color: item.color }}>
                    {item.type}
                  </code>
                  <div className="text-[10px] text-white/50">{item.desc}</div>
                </div>
                {i < 5 && (
                  <ArrowRight className="w-4 h-4 text-white/30 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
