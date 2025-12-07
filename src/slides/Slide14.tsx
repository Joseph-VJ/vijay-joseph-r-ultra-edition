import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Play, Pause, RotateCcw, ChevronRight, Zap, Cpu, Rocket, Binary } from 'lucide-react';

const pipelineStages = [
  {
    id: 'source',
    name: 'Source Code',
    icon: <Binary className="w-5 h-5" />,
    color: '#8b5cf6',
    description: 'JavaScript/TypeScript text',
    detail: 'Parser tokenizes code into AST',
  },
  {
    id: 'ast',
    name: 'AST',
    icon: <Binary className="w-5 h-5" />,
    color: '#06b6d4',
    description: 'Abstract Syntax Tree',
    detail: 'Tree representation of code structure',
  },
  {
    id: 'ignition',
    name: 'Ignition',
    icon: <Zap className="w-5 h-5" />,
    color: '#10b981',
    description: 'Bytecode Interpreter',
    detail: 'Fast startup, collects profiling data',
  },
  {
    id: 'turbofan',
    name: 'TurboFan',
    icon: <Rocket className="w-5 h-5" />,
    color: '#f59e0b',
    description: 'Optimizing Compiler',
    detail: 'JIT compiles hot functions to machine code',
  },
  {
    id: 'machine',
    name: 'Machine Code',
    icon: <Cpu className="w-5 h-5" />,
    color: '#ef4444',
    description: 'Native CPU Instructions',
    detail: 'Maximum speed, type-specialized',
  },
];

const codeTransformations = [
  // Source
  `function add(a, b) {
  return a + b;
}

// Called many times
for (let i = 0; i < 10000; i++) {
  add(i, i + 1);
}`,
  // AST
  `FunctionDeclaration {
  id: Identifier("add")
  params: [
    Identifier("a"),
    Identifier("b")
  ]
  body: BlockStatement {
    ReturnStatement {
      BinaryExpression("+")
    }
  }
}`,
  // Bytecode
  `LdaZero                  ; Load 0
Star r0                   ; Store in r0 (i)
Loop:
  LdaSmi [10000]           ; Load 10000
  TestLessThan r0          ; Compare i < 10000
  JumpIfFalse [End]        ; Exit if false
  Ldar r0                  ; Load i
  Add r0, [1]              ; Add i + 1
  Call [add], r0, a0       ; Call add(i, i+1)
  Inc r0                   ; i++
  Jump [Loop]
End:`,
  // Optimized IR
  `; TurboFan IR (Simplified)
CheckHeapObject a
CheckHeapObject b
CheckNumber a -> Int32
CheckNumber b -> Int32
; Type specialized!
Int32Add a, b -> result
Return result

; Deopt trigger if types change!`,
  // Machine Code
  `; x86-64 Assembly
add_hot:
  push rbp
  mov rbp, rsp
  ; Type check eliminated!
  mov eax, edi      ; a -> eax
  add eax, esi      ; eax += b
  pop rbp
  ret

; ~3 instructions vs 100s interpreted`,
];

export default function Slide14({ isActive }: { isActive: boolean }) {
  const [currentStage, setCurrentStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showOptimization, setShowOptimization] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setCurrentStage(0);
      setIsPlaying(false);
      setShowOptimization(false);
    }
  }, [isActive]);

  useEffect(() => {
    if (isPlaying && currentStage < pipelineStages.length - 1) {
      const timer = setTimeout(() => setCurrentStage(s => s + 1), 2000);
      return () => clearTimeout(timer);
    } else if (currentStage >= pipelineStages.length - 1) {
      setIsPlaying(false);
      setShowOptimization(true);
    }
  }, [isPlaying, currentStage]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="From JavaScript text to blazing-fast machine code"
      >
        V8 / Ignition / TurboFan Pipeline
      </SlideTitle>

      {/* Pipeline visualization */}
      <GlassCard className="p-4 mb-4">
        <div className="flex items-center justify-between overflow-x-auto pb-2">
          {pipelineStages.map((stage, i) => (
            <div key={stage.id} className="flex items-center">
              <motion.div
                className={`relative p-4 rounded-xl border-2 min-w-[120px] transition-all ${
                  i === currentStage
                    ? 'border-opacity-100 scale-105'
                    : i < currentStage
                    ? 'border-opacity-50 opacity-60'
                    : 'border-opacity-20 opacity-40'
                }`}
                style={{ 
                  borderColor: stage.color,
                  backgroundColor: i === currentStage ? `${stage.color}20` : 'transparent',
                }}
                animate={{
                  boxShadow: i === currentStage ? `0 0 30px ${stage.color}40` : 'none',
                }}
              >
                <div 
                  className="flex justify-center mb-2"
                  style={{ color: stage.color }}
                >
                  {stage.icon}
                </div>
                <div className="text-center">
                  <div className="text-sm font-semibold">{stage.name}</div>
                  <div className="text-[10px] text-white/50">{stage.description}</div>
                </div>
                
                {i === currentStage && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full"
                    style={{ backgroundColor: stage.color }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                  />
                )}
              </motion.div>

              {i < pipelineStages.length - 1 && (
                <motion.div
                  className="mx-2"
                  animate={{
                    opacity: i < currentStage ? 1 : 0.3,
                  }}
                >
                  <ChevronRight 
                    className="w-6 h-6"
                    style={{ color: i < currentStage ? pipelineStages[i + 1].color : '#ffffff30' }}
                  />
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Code transformation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span style={{ color: pipelineStages[currentStage].color }}>
              {pipelineStages[currentStage].icon}
            </span>
            {pipelineStages[currentStage].name}
          </h4>
          
          <AnimatePresence mode="wait">
            <motion.pre
              key={currentStage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-xs font-mono bg-black/30 rounded-lg p-4 overflow-auto max-h-[200px]"
            >
              <code className="text-matrix-green-400">
                {codeTransformations[currentStage]}
              </code>
            </motion.pre>
          </AnimatePresence>
          
          <p className="text-sm text-white/60 mt-3">
            {pipelineStages[currentStage].detail}
          </p>
        </GlassCard>

        {/* Performance metrics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Performance Comparison</h4>
          
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>Ignition (Interpreted)</span>
                <span className="text-white/60">~1x baseline</span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-emerald-500"
                  initial={{ width: 0 }}
                  animate={{ width: '20%' }}
                  transition={{ delay: 0.5 }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span>TurboFan (Optimized)</span>
                <span className="text-white/60">~100x faster</span>
              </div>
              <div className="h-3 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-500 to-red-500"
                  initial={{ width: 0 }}
                  animate={{ width: showOptimization ? '100%' : '0%' }}
                  transition={{ delay: 0.2, duration: 1 }}
                />
              </div>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
            <h5 className="text-sm font-semibold text-amber-400 mb-2">⚠️ Deoptimization</h5>
            <p className="text-xs text-white/70">
              If type assumptions are violated (e.g., passing strings instead of numbers), 
              V8 "deoptimizes" back to Ignition and re-learns the types.
            </p>
          </div>

          <div className="mt-4 p-3 rounded-lg bg-cyber-violet-500/10 border border-cyber-violet-500/30">
            <h5 className="text-sm font-semibold text-cyber-violet-400 mb-2">💡 Pro Tip</h5>
            <p className="text-xs text-white/70">
              Keep your types consistent! Monomorphic functions (single type) 
              optimize better than polymorphic ones (multiple types).
            </p>
          </div>
        </GlassCard>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          disabled={currentStage >= pipelineStages.length - 1}
          className="px-6 py-2 rounded-lg bg-cyber-violet-500/20 hover:bg-cyber-violet-500/30 transition-colors flex items-center gap-2 disabled:opacity-50"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isPlaying ? 'Pause' : 'Animate Pipeline'}
        </button>
        <button
          onClick={() => { setCurrentStage(0); setIsPlaying(false); setShowOptimization(false); }}
          className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
        {pipelineStages.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrentStage(i); setIsPlaying(false); }}
            className={`w-3 h-3 rounded-full transition-all ${
              i === currentStage ? 'bg-cyber-violet-400 scale-125' : 'bg-white/20'
            }`}
          />
        ))}
      </div>
    </SlideLayout>
  );
}
