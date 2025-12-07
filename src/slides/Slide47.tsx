import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Cpu, Zap, Binary, ArrowRight, Server } from 'lucide-react';

const wasmCode = `// Loading WebAssembly
async function loadWasm() {
  // Fetch and compile
  const response = await fetch('module.wasm');
  const bytes = await response.arrayBuffer();
  const module = await WebAssembly.compile(bytes);
  
  // Instantiate with imports
  const instance = await WebAssembly.instantiate(module, {
    env: {
      consoleLog: (x) => console.log(x),
      memory: new WebAssembly.Memory({ initial: 1 })
    }
  });
  
  // Use exported functions
  return instance.exports;
}

// One-liner instantiation
const { add, multiply } = await WebAssembly.instantiateStreaming(
  fetch('math.wasm')
);

console.log(add(40, 2));      // 42
console.log(multiply(6, 7));  // 42`;

const rustToWasmCode = `// Rust → WebAssembly (wasm-pack)

// lib.rs
use wasm_bindgen::prelude::*;

#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u32 {
    match n {
        0 => 0,
        1 => 1,
        _ => fibonacci(n - 1) + fibonacci(n - 2)
    }
}

#[wasm_bindgen]
pub fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

// JavaScript usage
import init, { fibonacci, greet } from './pkg/my_wasm.js';

await init();
console.log(fibonacci(10));  // 55
console.log(greet("Vijay")); // "Hello, Vijay!"`;

const wasmMemoryCode = `// Shared Memory & Complex Types
const memory = new WebAssembly.Memory({ 
  initial: 10,      // 10 pages (640KB)
  maximum: 100,     // Max 100 pages
  shared: true      // For threading
});

// Pass array to WASM
function processArray(arr) {
  const ptr = wasm.malloc(arr.length * 4);
  const view = new Float32Array(
    memory.buffer, ptr, arr.length
  );
  view.set(arr);
  
  wasm.processData(ptr, arr.length);
  
  const result = new Float32Array(
    memory.buffer, ptr, arr.length
  ).slice();
  
  wasm.free(ptr);
  return result;
}`;

const benchmarks = [
  { operation: 'Image Blur', js: 450, wasm: 45, speedup: '10x' },
  { operation: 'FFT', js: 120, wasm: 15, speedup: '8x' },
  { operation: 'Crypto', js: 200, wasm: 25, speedup: '8x' },
  { operation: 'Physics Sim', js: 80, wasm: 8, speedup: '10x' },
];

const languages = [
  { name: 'Rust', tool: 'wasm-pack', status: 'Excellent', color: '#f97316' },
  { name: 'C/C++', tool: 'Emscripten', status: 'Excellent', color: '#06b6d4' },
  { name: 'Go', tool: 'TinyGo', status: 'Good', color: '#10b981' },
  { name: 'AssemblyScript', tool: 'asc', status: 'Great', color: '#8b5cf6' },
];

export default function Slide47({ isActive }: { isActive: boolean }) {
  const [animatedBenchmarks, setAnimatedBenchmarks] = useState<number[]>([]);

  useEffect(() => {
    if (!isActive) return;

    setAnimatedBenchmarks([]);
    const interval = setInterval(() => {
      setAnimatedBenchmarks(prev => {
        if (prev.length < benchmarks.length) {
          return [...prev, prev.length];
        }
        clearInterval(interval);
        return prev;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Near-Native Performance in the Browser"
      >
        WebAssembly (WASM)
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Loading WASM */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Binary className="w-4 h-4 text-cyber-violet-400" />
            Loading WASM
          </h4>
          <CodeBlock 
            code={wasmCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Rust to WASM */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Rust → WASM
          </h4>
          <CodeBlock 
            code={rustToWasmCode} 
            language="rust" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Memory management */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-400" />
            Shared Memory
          </h4>
          <CodeBlock 
            code={wasmMemoryCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Performance benchmarks */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Performance Comparison (ms)
          </h4>

          <div className="space-y-3">
            {benchmarks.map((bench, i) => (
              <motion.div
                key={bench.operation}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: animatedBenchmarks.includes(i) ? 1 : 0.3,
                  x: 0 
                }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span>{bench.operation}</span>
                  <span className="text-matrix-green-400 font-bold">{bench.speedup}</span>
                </div>
                <div className="flex gap-2 h-6">
                  <motion.div
                    className="h-full bg-red-500/60 rounded flex items-center justify-end px-2 text-xs"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: animatedBenchmarks.includes(i) 
                        ? `${(bench.js / 500) * 100}%` 
                        : 0 
                    }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    JS: {bench.js}ms
                  </motion.div>
                  <motion.div
                    className="h-full bg-matrix-green-500/60 rounded flex items-center justify-end px-2 text-xs"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: animatedBenchmarks.includes(i) 
                        ? `${(bench.wasm / 500) * 100}%` 
                        : 0 
                    }}
                    transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                  >
                    WASM: {bench.wasm}ms
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Source languages */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Server className="w-4 h-4 text-cyber-violet-400" />
            Source Languages
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {languages.map((lang, i) => (
              <motion.div
                key={lang.name}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${lang.color}40`,
                  backgroundColor: `${lang.color}10`,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="font-semibold" style={{ color: lang.color }}>
                  {lang.name}
                </div>
                <div className="text-xs text-white/50">{lang.tool}</div>
                <div className="text-xs text-matrix-green-400 mt-1">
                  {lang.status}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-cyber-violet-500/10 border border-cyber-violet-500/30 rounded-lg">
            <div className="text-xs text-white/70">
              <strong className="text-cyber-violet-400">Use Cases:</strong>
              <ul className="mt-1 space-y-0.5">
                <li>• Image/Video processing</li>
                <li>• 3D graphics & games</li>
                <li>• Cryptography</li>
                <li>• Scientific computing</li>
              </ul>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
