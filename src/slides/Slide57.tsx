import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Package, Layers, Globe, TrendingUp, Clock } from 'lucide-react';

const bunBasicsCode = `// Bun - All-in-One JavaScript Runtime

// Package manager (blazingly fast)
$ bun install        // 10-25x faster than npm
$ bun add react      // Add dependency
$ bun remove lodash  // Remove dependency

// Run scripts
$ bun run dev        // Run package.json script
$ bun main.ts        // Direct execution

// Bun APIs (drop-in replacements)
import { serve } from "bun";

serve({
  port: 3000,
  fetch(req) {
    const url = new URL(req.url);
    
    if (url.pathname === "/") {
      return new Response("Hello Bun!");
    }
    
    // Serve static files
    return new Response(Bun.file("./public" + url.pathname));
  },
});`;

const bunAPIsCode = `// Bun Native APIs

// Fast file I/O
const file = Bun.file("data.json");
const text = await file.text();
const json = await file.json();
await Bun.write("output.txt", "Hello!");

// SQLite built-in
import { Database } from "bun:sqlite";
const db = new Database("mydb.sqlite");
db.run("CREATE TABLE users (id INT, name TEXT)");
const users = db.query("SELECT * FROM users").all();

// Hashing & passwords
const hash = Bun.hash("password123");
const bcrypt = await Bun.password.hash("password");
const valid = await Bun.password.verify("password", bcrypt);

// FFI (C libraries)
import { dlopen, FFIType, suffix } from "bun:ffi";
const lib = dlopen(\`libcrypto.\${suffix}\`, {
  SHA256: { args: [FFIType.ptr], returns: FFIType.ptr }
});`;

const bunBundlerCode = `// Bun as Bundler (like esbuild)

// Command line
$ bun build ./src/index.tsx --outdir ./dist

// Programmatic API
const result = await Bun.build({
  entrypoints: ['./src/index.tsx'],
  outdir: './dist',
  target: 'browser',
  minify: true,
  sourcemap: 'external',
  splitting: true,
  plugins: [/* custom plugins */],
});

// Bun Macros (compile-time evaluation)
import { readFileSync } from "fs" with { type: "macro" };

// File is read at BUILD time, not runtime!
const config = readFileSync("config.json");

// Test runner
$ bun test
import { expect, test, describe } from "bun:test";
test("2 + 2", () => expect(2 + 2).toBe(4));`;

const benchmarks = [
  { operation: 'npm install', node: 65, bun: 2.5, unit: 's' },
  { operation: 'HTTP req/s', node: 50, bun: 200, unit: 'K' },
  { operation: 'File read', node: 45, bun: 200, unit: 'MB/s' },
  { operation: 'Startup', node: 45, bun: 8, unit: 'ms' },
];

export default function Slide57({ isActive }: { isActive: boolean }) {
  const [animateBench, setAnimateBench] = useState<number[]>([]);

  useEffect(() => {
    if (!isActive) return;

    setAnimateBench([]);
    const interval = setInterval(() => {
      setAnimateBench(prev => {
        if (prev.length < benchmarks.length) {
          return [...prev, prev.length];
        }
        clearInterval(interval);
        return prev;
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="All-in-One Blazingly Fast Runtime"
      >
        Bun - Speed Demon 🔥
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Bun Basics
          </h4>
          <CodeBlock 
            code={bunBasicsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Native APIs */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-matrix-green-400" />
            Native APIs
          </h4>
          <CodeBlock 
            code={bunAPIsCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Bundler & Test */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyber-violet-400" />
            Bundler & Testing
          </h4>
          <CodeBlock 
            code={bunBundlerCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Benchmarks */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-pink-400" />
            Performance Benchmarks
          </h4>

          <div className="space-y-4">
            {benchmarks.map((bench, i) => (
              <motion.div
                key={bench.operation}
                initial={{ opacity: 0, x: -20 }}
                animate={{ 
                  opacity: animateBench.includes(i) ? 1 : 0.3,
                  x: 0 
                }}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/80">{bench.operation}</span>
                  <span className="text-matrix-green-400 font-bold">
                    {bench.operation === 'npm install' || bench.operation === 'Startup' 
                      ? `${Math.round(bench.node / bench.bun)}x faster`
                      : `${Math.round(bench.bun / bench.node)}x faster`
                    }
                  </span>
                </div>
                <div className="flex gap-2 h-6">
                  <motion.div
                    className="h-full bg-cyber-violet-500/60 rounded flex items-center px-2 text-xs"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: animateBench.includes(i) 
                        ? `${(bench.node / Math.max(bench.node, bench.bun)) * 100}%` 
                        : 0 
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    Node: {bench.node}{bench.unit}
                  </motion.div>
                </div>
                <div className="flex gap-2 h-6 mt-1">
                  <motion.div
                    className="h-full bg-amber-500/60 rounded flex items-center px-2 text-xs"
                    initial={{ width: 0 }}
                    animate={{ 
                      width: animateBench.includes(i) 
                        ? `${(bench.bun / Math.max(bench.node, bench.bun)) * 100}%` 
                        : 0 
                    }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    Bun: {bench.bun}{bench.unit}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-matrix-green-400" />
            Why Bun is Fast
          </h4>

          <div className="space-y-3">
            {[
              { reason: 'JavaScriptCore', desc: 'WebKit engine (faster startup than V8)', color: '#8b5cf6' },
              { reason: 'Zig Language', desc: 'Systems programming, no GC overhead', color: '#10b981' },
              { reason: 'Native I/O', desc: 'Direct syscalls, minimal abstraction', color: '#f59e0b' },
              { reason: 'Built-in Everything', desc: 'No external tool overhead', color: '#ec4899' },
            ].map((item, i) => (
              <motion.div
                key={item.reason}
                className="p-3 rounded-lg border"
                style={{
                  borderColor: `${item.color}40`,
                  backgroundColor: `${item.color}10`,
                }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="font-semibold text-sm" style={{ color: item.color }}>
                  {item.reason}
                </div>
                <div className="text-xs text-white/60">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
