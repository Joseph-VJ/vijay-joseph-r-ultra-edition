import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Atom, RefreshCw, Zap, GitBranch, Box, Timer } from 'lucide-react';

const solidSignalCode = `// SolidJS: Fine-Grained Reactivity
import { createSignal, createEffect, createMemo } from 'solid-js';

function Counter() {
  // Signals: reactive primitives
  const [count, setCount] = createSignal(0);
  const [name, setName] = createSignal('Solid');
  
  // Derived computations (lazy & cached)
  const doubled = createMemo(() => count() * 2);
  const message = createMemo(() => 
    \`\${name()} count: \${doubled()}\`
  );
  
  // Side effects (auto-track dependencies)
  createEffect(() => {
    // Only re-runs when count() changes
    console.log('Count:', count());
    
    // Cleanup (optional)
    onCleanup(() => {
      console.log('Effect cleanup');
    });
  });
  
  return (
    <>
      {/* count() is a getter - JSX stays reactive */}
      <button onClick={() => setCount(c => c + 1)}>
        {count()} × 2 = {doubled()}
      </button>
      <p>{message()}</p>
    </>
  );
}`;

const solidStoreCode = `// Solid Stores: Nested Reactive State
import { createStore, produce } from 'solid-js/store';

function TodoApp() {
  const [state, setState] = createStore({
    user: { name: 'Vijay', role: 'admin' },
    todos: [
      { id: 1, text: 'Learn Solid', done: false },
      { id: 2, text: 'Build app', done: false }
    ],
    filter: 'all'
  });
  
  // Path-based updates (fine-grained!)
  const toggleTodo = (id: number) => {
    setState('todos', 
      todo => todo.id === id, 
      'done', 
      done => !done
    );
  };
  
  // Immer-style mutations
  const addTodo = (text: string) => {
    setState(produce(s => {
      s.todos.push({ 
        id: Date.now(), 
        text, 
        done: false 
      });
    }));
  };
  
  // Only components using state.filter re-render
  return (
    <For each={state.todos}>
      {(todo) => (
        <TodoItem 
          todo={todo} 
          onToggle={() => toggleTodo(todo.id)}
        />
      )}
    </For>
  );
}`;

const solidControlFlow = `// Solid Control Flow Components
import { Show, For, Switch, Match, Index } from 'solid-js';

function App() {
  const [items] = createSignal([1, 2, 3, 4, 5]);
  const [loading] = createSignal(false);
  const [status] = createSignal('success');
  
  return (
    <>
      {/* Conditional rendering */}
      <Show 
        when={!loading()} 
        fallback={<Loading />}
      >
        <Content />
      </Show>
      
      {/* Keyed iteration (items can move) */}
      <For each={items()}>
        {(item, index) => (
          <div>Item {item} at {index()}</div>
        )}
      </For>
      
      {/* By index (items don't move) */}
      <Index each={items()}>
        {(item, index) => (
          <input value={item()} />
        )}
      </Index>
      
      {/* Pattern matching */}
      <Switch fallback={<Error />}>
        <Match when={status() === 'loading'}>
          <Loading />
        </Match>
        <Match when={status() === 'success'}>
          <Success />
        </Match>
      </Switch>
    </>
  );
}`;

export default function Slide86({ isActive }: { isActive: boolean }) {
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [updatePath, setUpdatePath] = useState<number[]>([]);

  useEffect(() => {
    if (!isActive) {
      setActiveNode(null);
      setUpdatePath([]);
      return;
    }

    const interval = setInterval(() => {
      const newNode = Math.floor(Math.random() * 6);
      setActiveNode(newNode);
      setUpdatePath([newNode]); // Only the affected node updates
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const reactivityNodes = [
    { id: 0, label: 'count', x: 100, y: 60, type: 'signal' },
    { id: 1, label: 'name', x: 100, y: 140, type: 'signal' },
    { id: 2, label: 'doubled', x: 250, y: 60, type: 'memo' },
    { id: 3, label: 'message', x: 250, y: 140, type: 'memo' },
    { id: 4, label: 'effect', x: 400, y: 100, type: 'effect' },
    { id: 5, label: 'DOM', x: 550, y: 100, type: 'output' },
  ];

  const edges = [
    { from: 0, to: 2 },
    { from: 0, to: 3 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 3, to: 4 },
    { from: 4, to: 5 },
  ];

  const getNodeColor = (type: string, isActive: boolean) => {
    if (isActive) return 'bg-matrix-green-500 shadow-lg shadow-matrix-green-500/50';
    switch (type) {
      case 'signal': return 'bg-blue-500/30 border-blue-400';
      case 'memo': return 'bg-purple-500/30 border-purple-400';
      case 'effect': return 'bg-amber-500/30 border-amber-400';
      case 'output': return 'bg-cyan-500/30 border-cyan-400';
      default: return 'bg-white/10';
    }
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Fine-Grained Reactivity Without Virtual DOM"
      >
        SolidJS: True Reactive Programming
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Signals & Effects */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Atom className="w-4 h-4 text-blue-400" />
            Signals & Effects
          </h4>
          <CodeBlock 
            code={solidSignalCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Stores */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-purple-400" />
            Stores & Fine Updates
          </h4>
          <CodeBlock 
            code={solidStoreCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Control Flow */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-amber-400" />
            Control Flow
          </h4>
          <CodeBlock 
            code={solidControlFlow} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Reactivity Graph Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-matrix-green-400" />
            Fine-Grained Dependency Graph (Live)
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Graph visualization */}
            <div className="relative h-48 bg-black/20 rounded-lg">
              <svg className="w-full h-full">
                {/* Edges */}
                {edges.map((edge, i) => {
                  const fromNode = reactivityNodes.find(n => n.id === edge.from)!;
                  const toNode = reactivityNodes.find(n => n.id === edge.to)!;
                  const isActiveEdge = updatePath.includes(edge.from) || updatePath.includes(edge.to);
                  
                  return (
                    <motion.line
                      key={i}
                      x1={fromNode.x}
                      y1={fromNode.y}
                      x2={toNode.x}
                      y2={toNode.y}
                      stroke={isActiveEdge ? '#10b981' : 'rgba(255,255,255,0.2)'}
                      strokeWidth={isActiveEdge ? 2 : 1}
                      strokeDasharray={isActiveEdge ? "0" : "4"}
                      animate={{
                        stroke: isActiveEdge ? ['#10b981', '#8B5CF6', '#10b981'] : 'rgba(255,255,255,0.2)',
                      }}
                      transition={{ duration: 0.5 }}
                    />
                  );
                })}
              </svg>

              {/* Nodes */}
              {reactivityNodes.map((node) => {
                const isNodeActive = activeNode === node.id;
                return (
                  <motion.div
                    key={node.id}
                    className={`absolute w-16 h-8 -translate-x-1/2 -translate-y-1/2 rounded-lg border flex items-center justify-center text-xs font-semibold transition-all ${getNodeColor(node.type, isNodeActive)}`}
                    style={{ left: node.x, top: node.y }}
                    animate={{
                      scale: isNodeActive ? 1.2 : 1,
                      y: isNodeActive ? -2 : 0,
                    }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    {node.label}
                  </motion.div>
                );
              })}

              {/* Legend */}
              <div className="absolute bottom-2 right-2 flex gap-3 text-xs">
                {[
                  { type: 'Signal', color: 'bg-blue-400' },
                  { type: 'Memo', color: 'bg-purple-400' },
                  { type: 'Effect', color: 'bg-amber-400' },
                  { type: 'DOM', color: 'bg-cyan-400' },
                ].map((item) => (
                  <div key={item.type} className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded ${item.color}`} />
                    <span className="text-white/50">{item.type}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comparison & features */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'React', updates: 'Entire component tree', icon: '🔄', bad: true },
                  { label: 'Solid', updates: 'Only exact node', icon: '🎯', bad: false },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className={`p-3 rounded-lg border ${
                      item.bad 
                        ? 'bg-red-500/10 border-red-400/30' 
                        : 'bg-matrix-green-500/10 border-matrix-green-400/30'
                    }`}
                    initial={{ opacity: 0, x: i === 0 ? -10 : 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-lg mb-1">{item.icon}</div>
                    <div className={`text-sm font-semibold ${
                      item.bad ? 'text-red-400' : 'text-matrix-green-400'
                    }`}>
                      {item.label}
                    </div>
                    <div className="text-xs text-white/50">{item.updates}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'No VDOM', icon: Zap, desc: 'Direct updates' },
                  { label: 'JSX Compiles', icon: Box, desc: 'Static analysis' },
                  { label: 'Zero Re-renders', icon: Timer, desc: 'True reactivity' },
                ].map((feat, i) => (
                  <motion.div
                    key={feat.label}
                    className="text-center p-2 rounded-lg bg-blue-500/10 border border-blue-400/30"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <feat.icon className="w-5 h-5 mx-auto mb-1 text-blue-400" />
                    <div className="text-xs font-semibold text-blue-400">{feat.label}</div>
                    <div className="text-[10px] text-white/50">{feat.desc}</div>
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
