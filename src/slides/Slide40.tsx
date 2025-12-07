import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { FileCode, Settings, Zap, Box, Workflow, GitBranch } from 'lucide-react';

const tsconfigCode = `{
  "compilerOptions": {
    // Strictness
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    
    // Modules
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    
    // Emit
    "target": "ES2022",
    "outDir": "./dist",
    "declaration": true,
    "sourceMap": true,
    
    // Path mapping
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}`;

const compilerPhases = [
  {
    id: 'parse',
    name: 'Parser',
    description: 'Source → AST',
    color: '#8b5cf6',
    icon: FileCode,
    output: 'Abstract Syntax Tree',
  },
  {
    id: 'bind',
    name: 'Binder',
    description: 'AST → Symbols',
    color: '#10b981',
    icon: GitBranch,
    output: 'Symbol Table',
  },
  {
    id: 'check',
    name: 'Type Checker',
    description: 'Type Analysis',
    color: '#f59e0b',
    icon: Settings,
    output: 'Type Information',
  },
  {
    id: 'transform',
    name: 'Transformer',
    description: 'AST → AST',
    color: '#ec4899',
    icon: Workflow,
    output: 'Transformed AST',
  },
  {
    id: 'emit',
    name: 'Emitter',
    description: 'AST → JS/d.ts',
    color: '#06b6d4',
    icon: Box,
    output: '.js + .d.ts files',
  },
];

const strictOptions = [
  { flag: 'strict', desc: 'Enable all strict checks', impact: 'Maximum type safety' },
  { flag: 'noImplicitAny', desc: 'Error on implied any', impact: 'Catches missing types' },
  { flag: 'strictNullChecks', desc: 'null/undefined strict', impact: 'Prevents null errors' },
  { flag: 'noUnusedLocals', desc: 'Error unused variables', impact: 'Cleaner code' },
  { flag: 'noImplicitReturns', desc: 'All paths must return', impact: 'Logic completeness' },
  { flag: 'exactOptionalPropertyTypes', desc: 'Exact optional types', impact: 'Precise undefined' },
];

export default function Slide40({ isActive }: { isActive: boolean }) {
  const [activePhase, setActivePhase] = useState(0);
  const [showFlow, setShowFlow] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    
    const timer = setTimeout(() => setShowFlow(true), 300);
    return () => clearTimeout(timer);
  }, [isActive]);

  useEffect(() => {
    if (!isActive || !showFlow) return;

    const interval = setInterval(() => {
      setActivePhase(prev => (prev + 1) % compilerPhases.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive, showFlow]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="From Source to JavaScript"
      >
        TypeScript Compiler Pipeline
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Compiler Pipeline Visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyber-violet-400" />
            Compiler Phases
          </h4>

          <div className="relative space-y-3">
            {compilerPhases.map((phase, i) => {
              const Icon = phase.icon;
              const isActive = i === activePhase;
              
              return (
                <motion.div
                  key={phase.id}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 ${
                      isActive ? 'scale-[1.02]' : ''
                    }`}
                    style={{
                      borderColor: isActive ? phase.color : `${phase.color}40`,
                      backgroundColor: isActive ? `${phase.color}20` : `${phase.color}10`,
                      boxShadow: isActive ? `0 0 20px ${phase.color}40` : 'none',
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: `${phase.color}30` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: phase.color }} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{phase.name}</span>
                        <span className="text-xs text-white/50">{phase.description}</span>
                      </div>
                      <div className="text-xs text-white/40">{phase.output}</div>
                    </div>

                    {isActive && (
                      <motion.div
                        className="absolute -right-1 top-1/2 -translate-y-1/2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: phase.color }}
                        />
                      </motion.div>
                    )}
                  </div>

                  {i < compilerPhases.length - 1 && (
                    <div className="absolute left-5 top-full h-3 w-0.5 bg-white/20" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        {/* tsconfig.json */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-matrix-green-400" />
            tsconfig.json Best Practices
          </h4>
          <CodeBlock code={tsconfigCode} language="json" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Strict Options Table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4">Strict Mode Flags</h4>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {strictOptions.map((opt, i) => (
              <motion.div
                key={opt.flag}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <code className="text-xs text-cyber-violet-400 font-mono">
                  {opt.flag}
                </code>
                <p className="text-xs text-white/60 mt-1">{opt.desc}</p>
                <div className="text-[10px] text-matrix-green-400 mt-1">
                  → {opt.impact}
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Build Tools Comparison */}
      <motion.div
        className="mt-4 grid grid-cols-4 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[
          { name: 'tsc', desc: 'Official compiler', speed: '1x', feature: 'Type checking' },
          { name: 'esbuild', desc: 'Go-based bundler', speed: '100x', feature: 'No type check' },
          { name: 'swc', desc: 'Rust-based', speed: '70x', feature: 'Drop-in' },
          { name: 'tsx', desc: 'TS execution', speed: '50x', feature: 'Dev runner' },
        ].map((tool, i) => (
          <GlassCard key={tool.name} className="p-3 text-center">
            <div className="font-mono font-bold text-lg text-cyber-violet-400">
              {tool.name}
            </div>
            <div className="text-xs text-white/50">{tool.desc}</div>
            <div className="text-sm font-semibold text-matrix-green-400 mt-1">
              {tool.speed}
            </div>
            <div className="text-[10px] text-white/40">{tool.feature}</div>
          </GlassCard>
        ))}
      </motion.div>
    </SlideLayout>
  );
}
