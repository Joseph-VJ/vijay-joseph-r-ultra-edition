import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Cpu, MemoryStick, Zap, Database, GitBranch, ArrowRight } from 'lucide-react';

const weakMapCode = `// WeakMap - Keys are weakly held
const cache = new WeakMap();

function processUser(user) {
  if (cache.has(user)) {
    return cache.get(user);  // Return cached
  }
  
  const result = expensiveComputation(user);
  cache.set(user, result);  // Cache result
  return result;
}

let user = { name: 'Vijay' };
processUser(user);  // Computed & cached

// When user is dereferenced...
user = null;  // WeakMap entry is garbage collected!

// Use cases:
// - Private data storage
// - Caching without memory leaks
// - DOM node metadata`;

const weakSetCode = `// WeakSet - Weak object references
const visited = new WeakSet();

function traverseTree(node) {
  if (visited.has(node)) {
    return;  // Already visited (circular ref)
  }
  
  visited.add(node);
  
  for (const child of node.children) {
    traverseTree(child);
  }
}

// Use cases:
// - Track visited objects
// - Mark objects without modifying them
// - Detect circular references`;

const weakRefCode = `// WeakRef & FinalizationRegistry (ES2021)
const registry = new FinalizationRegistry((heldValue) => {
  console.log(\`Object \${heldValue} was garbage collected\`);
});

function createCachedImage(url) {
  const img = new Image();
  img.src = url;
  
  // Create weak reference
  const weakRef = new WeakRef(img);
  
  // Register for cleanup notification
  registry.register(img, url);
  
  return {
    getImage() {
      const img = weakRef.deref();
      if (img) {
        return img;  // Still alive
      }
      // Image was garbage collected, recreate
      return createCachedImage(url);
    }
  };
}`;

const memoryComparison = [
  {
    type: 'Map / Set',
    keyType: 'Any value',
    gc: 'Strong reference',
    iteration: 'Yes',
    size: 'Yes',
    color: '#8b5cf6',
  },
  {
    type: 'WeakMap / WeakSet',
    keyType: 'Objects only',
    gc: 'Weak reference',
    iteration: 'No',
    size: 'No',
    color: '#10b981',
  },
  {
    type: 'WeakRef',
    keyType: 'Any object',
    gc: 'Very weak',
    iteration: 'N/A',
    size: 'N/A',
    color: '#f59e0b',
  },
];

export default function Slide45({ isActive }: { isActive: boolean }) {
  const [gcDemo, setGcDemo] = useState<{ objects: string[]; collected: string[] }>({
    objects: [],
    collected: [],
  });

  useEffect(() => {
    if (!isActive) return;

    // Simulate GC cycle
    const objects = ['user1', 'user2', 'user3', 'user4'];
    setGcDemo({ objects: [], collected: [] });

    let step = 0;
    const interval = setInterval(() => {
      if (step < objects.length) {
        // Add object
        setGcDemo(prev => ({
          ...prev,
          objects: [...prev.objects, objects[step]],
        }));
      } else if (step < objects.length * 2) {
        // Collect object
        const collectIndex = step - objects.length;
        if (collectIndex % 2 === 1) { // Collect every other
          setGcDemo(prev => ({
            objects: prev.objects.filter(o => o !== objects[collectIndex]),
            collected: [...prev.collected, objects[collectIndex]],
          }));
        }
      } else {
        clearInterval(interval);
      }
      step++;
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Memory-Efficient Data Structures"
      >
        WeakMap, WeakSet & WeakRef
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* WeakMap */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-cyber-violet-400" />
            WeakMap
          </h4>
          <CodeBlock 
            code={weakMapCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* WeakSet */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-matrix-green-400" />
            WeakSet
          </h4>
          <CodeBlock 
            code={weakSetCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* WeakRef */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            WeakRef & FinalizationRegistry
          </h4>
          <CodeBlock 
            code={weakRefCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Comparison table */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MemoryStick className="w-4 h-4 text-neon-pink-400" />
            Comparison
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-white/50 border-b border-white/10">
                  <th className="py-2 px-2 text-left">Type</th>
                  <th className="py-2 px-2 text-left">Key Type</th>
                  <th className="py-2 px-2 text-left">GC</th>
                  <th className="py-2 px-2 text-center">Iterable</th>
                  <th className="py-2 px-2 text-center">.size</th>
                </tr>
              </thead>
              <tbody>
                {memoryComparison.map((item) => (
                  <tr key={item.type} className="border-b border-white/5">
                    <td className="py-2 px-2">
                      <span 
                        className="font-mono font-semibold"
                        style={{ color: item.color }}
                      >
                        {item.type}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-white/70">{item.keyType}</td>
                    <td className="py-2 px-2 text-white/70">{item.gc}</td>
                    <td className="py-2 px-2 text-center">
                      {item.iteration === 'Yes' ? '✓' : item.iteration === 'No' ? '✗' : '-'}
                    </td>
                    <td className="py-2 px-2 text-center">
                      {item.size === 'Yes' ? '✓' : item.size === 'No' ? '✗' : '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        {/* GC Visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-matrix-green-400" />
            Garbage Collection Demo
          </h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs text-white/50 mb-2">Active in WeakMap:</div>
              <div className="space-y-2 min-h-[100px]">
                {gcDemo.objects.map((obj) => (
                  <motion.div
                    key={obj}
                    className="px-3 py-2 rounded bg-matrix-green-500/20 border border-matrix-green-500/40 text-sm font-mono"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    {obj}
                  </motion.div>
                ))}
                {gcDemo.objects.length === 0 && (
                  <div className="text-xs text-white/30 text-center py-4">
                    Loading...
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="text-xs text-white/50 mb-2">Garbage Collected:</div>
              <div className="space-y-2 min-h-[100px]">
                {gcDemo.collected.map((obj) => (
                  <motion.div
                    key={obj}
                    className="px-3 py-2 rounded bg-red-500/20 border border-red-500/40 text-sm font-mono text-red-400 line-through"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {obj}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
