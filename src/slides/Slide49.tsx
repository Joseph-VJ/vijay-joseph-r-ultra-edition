import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Sparkles, Eye, Code2, Layers, GitBranch, ArrowDown } from 'lucide-react';

const templateLiteralCode = `// Template Literal Types (4.1+)
type EventName<T extends string> = \`on\${Capitalize<T>}\`;
type ClickEvent = EventName<"click">;  // "onClick"

type HTTPMethod = "GET" | "POST" | "PUT" | "DELETE";
type Endpoint = \`/api/\${string}\`;
type APIRoute = \`\${HTTPMethod} \${Endpoint}\`;
// "GET /api/users" | "POST /api/users" | ...

// Getter/Setter patterns
type Getters<T> = {
  [K in keyof T as \`get\${Capitalize<K & string>}\`]: () => T[K];
};

type Setters<T> = {
  [K in keyof T as \`set\${Capitalize<K & string>}\`]: (v: T[K]) => void;
};

type Person = { name: string; age: number };
type PersonAccessors = Getters<Person> & Setters<Person>;
// { getName: () => string; getAge: () => number;
//   setName: (v: string) => void; setAge: (v: number) => void; }`;

const brandedTypesCode = `// Branded/Nominal Types
declare const brand: unique symbol;

type Brand<T, B> = T & { [brand]: B };

// Create branded types
type UserId = Brand<string, "UserId">;
type OrderId = Brand<string, "OrderId">;

// Constructor functions
const createUserId = (id: string): UserId => id as UserId;
const createOrderId = (id: string): OrderId => id as OrderId;

// Type-safe usage
function getUser(id: UserId) { /* ... */ }
function getOrder(id: OrderId) { /* ... */ }

const userId = createUserId("user_123");
const orderId = createOrderId("order_456");

getUser(userId);   // ✓ OK
getUser(orderId);  // ✗ Error! OrderId !== UserId`;

const satisfiesCode = `// 'satisfies' Operator (4.9+)
type Colors = "red" | "green" | "blue";
type RGB = [number, number, number];

// Before: loses literal types
const palette1: Record<Colors, string | RGB> = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255]
};
palette1.red.toUpperCase(); // Error: might be array!

// After: keeps literal types
const palette2 = {
  red: [255, 0, 0],
  green: "#00ff00",
  blue: [0, 0, 255]
} satisfies Record<Colors, string | RGB>;

palette2.green.toUpperCase(); // ✓ OK - knows it's string
palette2.red.map(x => x);     // ✓ OK - knows it's array`;

const constAssertionCode = `// 'as const' & Const Type Parameters (5.0)
const routes = {
  home: "/",
  about: "/about",
  users: "/users/:id"
} as const;

type Route = typeof routes[keyof typeof routes];
// "/" | "/about" | "/users/:id" (literal types!)

// Const type parameters
function createStore<const T>(initial: T) {
  return {
    value: initial,
    reset() { this.value = initial; }
  };
}

const store = createStore({ count: 0, name: "test" });
// store.value is { readonly count: 0; readonly name: "test"; }`;

const features = [
  { version: '4.1', feature: 'Template Literal Types', color: '#8b5cf6' },
  { version: '4.7', feature: 'Instantiation Expressions', color: '#10b981' },
  { version: '4.9', feature: 'satisfies Operator', color: '#f59e0b' },
  { version: '5.0', feature: 'const Type Parameters', color: '#ec4899' },
  { version: '5.2', feature: 'using Declarations', color: '#06b6d4' },
  { version: '5.4', feature: 'NoInfer Utility Type', color: '#84cc16' },
];

export default function Slide49({ isActive }: { isActive: boolean }) {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: 'Template Literals', code: templateLiteralCode },
    { label: 'Branded Types', code: brandedTypesCode },
    { label: 'satisfies', code: satisfiesCode },
    { label: 'as const', code: constAssertionCode },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Advanced Type-Level Features"
      >
        Modern TypeScript 4.x/5.x
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Code tabs */}
        <div className="lg:col-span-2">
          <GlassCard className="p-4 h-full">
            <div className="flex gap-2 mb-4 flex-wrap">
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

        {/* Version timeline */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-matrix-green-400" />
            TypeScript Evolution
          </h4>

          <div className="space-y-3">
            {features.map((f, i) => (
              <motion.div
                key={f.version}
                className="relative"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${f.color}30`, color: f.color }}
                  >
                    {f.version}
                  </div>
                  <div className="text-sm text-white/80">{f.feature}</div>
                </div>
                {i < features.length - 1 && (
                  <div className="absolute left-6 top-full h-3 w-0.5 bg-white/20" />
                )}
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Key concepts */}
      <motion.div
        className="mt-4 grid grid-cols-4 gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        {[
          { 
            icon: Sparkles, 
            title: 'Type Inference', 
            desc: 'Smarter automatic types',
            color: '#8b5cf6' 
          },
          { 
            icon: Eye, 
            title: 'Narrowing', 
            desc: 'Control flow analysis',
            color: '#10b981' 
          },
          { 
            icon: Code2, 
            title: 'Declaration Files', 
            desc: '.d.ts generation',
            color: '#f59e0b' 
          },
          { 
            icon: Layers, 
            title: 'Project References', 
            desc: 'Incremental builds',
            color: '#ec4899' 
          },
        ].map((item, i) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.title} className="p-3 text-center">
              <Icon className="w-5 h-5 mx-auto mb-2" style={{ color: item.color }} />
              <div className="text-sm font-semibold">{item.title}</div>
              <div className="text-xs text-white/50">{item.desc}</div>
            </GlassCard>
          );
        })}
      </motion.div>
    </SlideLayout>
  );
}
