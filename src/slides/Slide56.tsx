import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Globe, Shield, Package, Zap, Check, X } from 'lucide-react';

const denoBasicsCode = `// Deno - Secure Runtime for JavaScript/TypeScript

// Direct URL imports - no package.json!
import { serve } from "https://deno.land/std@0.200.0/http/server.ts";

// TypeScript works out of the box
interface User {
  id: number;
  name: string;
}

// Top-level await
const response = await fetch("https://api.example.com/users");
const users: User[] = await response.json();

// HTTP server
serve((req: Request) => {
  const url = new URL(req.url);
  
  if (url.pathname === "/api/users") {
    return Response.json(users);
  }
  
  return new Response("Hello from Deno!", {
    headers: { "content-type": "text/plain" }
  });
}, { port: 8000 });`;

const securityCode = `// Deno Permission System

// Run with explicit permissions
// deno run --allow-net --allow-read main.ts

// Request permissions at runtime
const status = await Deno.permissions.request({ 
  name: "read", 
  path: "/etc/passwd" 
});

if (status.state === "granted") {
  const data = await Deno.readTextFile("/etc/passwd");
}

// Permission flags:
// --allow-net          Network access
// --allow-read         File read access
// --allow-write        File write access
// --allow-env          Environment variables
// --allow-run          Run subprocesses
// --allow-ffi          FFI (foreign function interface)
// --allow-hrtime       High-resolution time
// -A                   Allow all (dev only!)`;

const denoToolsCode = `// Deno Built-in Tools

// Formatter (like Prettier)
$ deno fmt

// Linter (like ESLint)  
$ deno lint

// Type checker
$ deno check main.ts

// Test runner
$ deno test

// Documentation generator
$ deno doc main.ts

// Bundler
$ deno bundle main.ts bundle.js

// Compile to executable
$ deno compile --output app main.ts

// Package manager / registry
$ deno add @std/http
$ deno install --allow-net server.ts

// Dependencies lock file
$ deno cache --lock=lock.json main.ts`;

const comparisonPoints = [
  { feature: 'TypeScript', node: 'Config needed', deno: 'Built-in', denoWins: true },
  { feature: 'Package Manager', node: 'npm/yarn/pnpm', deno: 'URL imports', denoWins: null },
  { feature: 'Security', node: 'Full access', deno: 'Sandboxed', denoWins: true },
  { feature: 'Formatter', node: 'Prettier', deno: 'Built-in', denoWins: true },
  { feature: 'Linter', node: 'ESLint', deno: 'Built-in', denoWins: true },
  { feature: 'npm Compatibility', node: 'Native', deno: 'Via npm:', denoWins: false },
  { feature: 'Ecosystem', node: '2M+ packages', deno: 'Growing', denoWins: false },
];

export default function Slide56({ isActive }: { isActive: boolean }) {
  const [permissionDemo, setPermissionDemo] = useState<string[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const permissions = ['--allow-net', '--allow-read', '--allow-env'];
    setPermissionDemo([]);

    let index = 0;
    const interval = setInterval(() => {
      if (index < permissions.length) {
        setPermissionDemo(prev => [...prev, permissions[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Secure Runtime by Ryan Dahl"
      >
        Deno - The Next Generation
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-cyber-violet-400" />
            Deno Basics
          </h4>
          <CodeBlock 
            code={denoBasicsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Security */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green-400" />
            Permission System
          </h4>
          <CodeBlock 
            code={securityCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Built-in tools */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-amber-400" />
            Built-in Tools
          </h4>
          <CodeBlock 
            code={denoToolsCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Comparison */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Node.js vs Deno
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-white/50 border-b border-white/10">
                  <th className="py-2 text-left">Feature</th>
                  <th className="py-2 text-left">Node.js</th>
                  <th className="py-2 text-left">Deno</th>
                </tr>
              </thead>
              <tbody>
                {comparisonPoints.map((point) => (
                  <tr key={point.feature} className="border-b border-white/5">
                    <td className="py-2 text-white/80">{point.feature}</td>
                    <td className="py-2">
                      <span className={point.denoWins === false ? 'text-matrix-green-400' : 'text-white/50'}>
                        {point.node}
                      </span>
                    </td>
                    <td className="py-2">
                      <span className={point.denoWins === true ? 'text-matrix-green-400' : 'text-white/50'}>
                        {point.deno}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green-400" />
            Permission Demo
          </h4>

          <div className="bg-black/30 rounded-lg p-4 font-mono text-sm">
            <div className="text-white/50 mb-2">$ deno run</div>
            <div className="flex flex-wrap gap-2 mb-4">
              {permissionDemo.map((perm, i) => (
                <motion.span
                  key={perm}
                  className="px-2 py-1 bg-matrix-green-500/20 text-matrix-green-400 rounded"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  {perm}
                </motion.span>
              ))}
              {permissionDemo.length > 0 && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/70"
                >
                  main.ts
                </motion.span>
              )}
            </div>
            
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-matrix-green-400" />
                <span className="text-white/70">Network access: granted</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-matrix-green-400" />
                <span className="text-white/70">File read access: granted</span>
              </div>
              <div className="flex items-center gap-2">
                <X className="w-4 h-4 text-red-400" />
                <span className="text-white/50">File write access: denied</span>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
