import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Play, RotateCcw, Eye, Shield, Zap } from 'lucide-react';

const proxyCode = `// Proxy - Intercept object operations
const target = { name: "Vijay", age: 28 };

const handler = {
  get(target, prop) {
    console.log(\`Getting \${prop}\`);
    return prop in target ? target[prop] : "Not found";
  },
  
  set(target, prop, value) {
    console.log(\`Setting \${prop} = \${value}\`);
    if (prop === "age" && typeof value !== "number") {
      throw new TypeError("Age must be a number");
    }
    target[prop] = value;
    return true;
  },
  
  deleteProperty(target, prop) {
    console.log(\`Deleting \${prop}\`);
    delete target[prop];
    return true;
  }
};

const proxy = new Proxy(target, handler);

proxy.name;       // Logs: "Getting name" → "Vijay"
proxy.age = 30;   // Logs: "Setting age = 30"
proxy.age = "30"; // Throws TypeError!`;

const reflectCode = `// Reflect - Object operation methods
const obj = { x: 1, y: 2 };

// Instead of: obj.x
Reflect.get(obj, "x");  // 1

// Instead of: obj.z = 3
Reflect.set(obj, "z", 3);

// Instead of: "x" in obj
Reflect.has(obj, "x");  // true

// Instead of: delete obj.x
Reflect.deleteProperty(obj, "x");

// Instead of: Object.keys(obj)
Reflect.ownKeys(obj);  // ["y", "z"]

// Proxy + Reflect (best practice)
const handler = {
  get(target, prop, receiver) {
    console.log(\`Accessing \${prop}\`);
    return Reflect.get(target, prop, receiver);
  }
};`;

const useCases = [
  {
    title: 'Validation',
    description: 'Validate data before setting properties',
    code: `set(target, prop, value) {
  if (prop === 'email' && !value.includes('@')) {
    throw new Error('Invalid email');
  }
  return Reflect.set(target, prop, value);
}`,
    color: '#8b5cf6',
  },
  {
    title: 'Reactive Data',
    description: 'Trigger UI updates on changes (Vue 3)',
    code: `set(target, prop, value) {
  const result = Reflect.set(target, prop, value);
  trigger(target, prop); // Update UI
  return result;
}`,
    color: '#10b981',
  },
  {
    title: 'Access Control',
    description: 'Hide or protect properties',
    code: `get(target, prop) {
  if (prop.startsWith('_')) {
    throw new Error('Private property!');
  }
  return Reflect.get(target, prop);
}`,
    color: '#f59e0b',
  },
];

export default function Slide39({ isActive }: { isActive: boolean }) {
  const [logs, setLogs] = useState<string[]>([]);
  const [proxyDemo, setProxyDemo] = useState({ name: 'Demo', count: 0 });

  const addLog = (message: string) => {
    setLogs(prev => [...prev.slice(-4), message]);
  };

  const handleGet = () => {
    addLog(`GET: name = "${proxyDemo.name}"`);
  };

  const handleSet = () => {
    const newCount = proxyDemo.count + 1;
    setProxyDemo(prev => ({ ...prev, count: newCount }));
    addLog(`SET: count = ${newCount}`);
  };

  const handleReset = () => {
    setProxyDemo({ name: 'Demo', count: 0 });
    setLogs([]);
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Meta-programming in JavaScript"
      >
        Proxy & Reflect Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Proxy code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyber-violet-400" />
            Proxy API
          </h4>
          <CodeBlock code={proxyCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Reflect code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Reflect API
          </h4>
          <CodeBlock code={reflectCode} language="javascript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Use cases */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-matrix-green-400" />
            Real-World Use Cases
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {useCases.map((useCase, i) => (
              <motion.div
                key={useCase.title}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${useCase.color}40`,
                  backgroundColor: `${useCase.color}10`,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <h5 className="font-semibold text-sm mb-1" style={{ color: useCase.color }}>
                  {useCase.title}
                </h5>
                <p className="text-xs text-white/60 mb-2">{useCase.description}</p>
                <pre className="text-[9px] bg-black/30 p-2 rounded font-mono text-white/70 overflow-x-auto">
                  {useCase.code}
                </pre>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Interactive demo */}
      <motion.div
        className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold mb-3">Interactive Proxy Demo</h5>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-cyber-violet-500/10 border border-cyber-violet-500/30 flex-1">
              <div className="text-xs text-white/50">name</div>
              <div className="font-mono">{proxyDemo.name}</div>
            </div>
            <div className="p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-500/30 flex-1">
              <div className="text-xs text-white/50">count</div>
              <div className="font-mono text-2xl">{proxyDemo.count}</div>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleGet}
              className="flex-1 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 text-sm"
            >
              Get name
            </button>
            <button
              onClick={handleSet}
              className="flex-1 py-2 rounded-lg bg-matrix-green-500/20 hover:bg-matrix-green-500/30 text-sm"
            >
              Increment
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold mb-3">Trap Logs</h5>
          
          <div className="space-y-1 min-h-[100px]">
            <AnimatePresence>
              {logs.map((log, i) => (
                <motion.div
                  key={`${log}-${i}`}
                  className="text-xs font-mono p-2 rounded bg-black/30 text-matrix-green-400"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {log}
                </motion.div>
              ))}
            </AnimatePresence>
            {logs.length === 0 && (
              <div className="text-xs text-white/30 text-center py-4">
                Click buttons to see trap logs
              </div>
            )}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
