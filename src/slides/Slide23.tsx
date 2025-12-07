import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart } from '@/components/ui';
import { Gauge, Binary, Cpu, HardDrive, Zap } from 'lucide-react';

const executionTime = [
  { label: 'Rust', value: 12, color: '#f97316' },
  { label: 'C++', value: 15, color: '#00599C' },
  { label: 'Go', value: 45, color: '#00ADD8' },
  { label: 'Java (JIT)', value: 120, color: '#ED8B00' },
  { label: 'JavaScript', value: 180, color: '#F7DF1E' },
  { label: 'Python', value: 850, color: '#3776AB' },
];

const memoryUsage = [
  { label: 'Rust', value: 8, color: '#f97316' },
  { label: 'C++', value: 12, color: '#00599C' },
  { label: 'Python', value: 42, color: '#3776AB' },
  { label: 'Go', value: 28, color: '#00ADD8' },
  { label: 'JavaScript', value: 95, color: '#F7DF1E' },
  { label: 'Java', value: 156, color: '#ED8B00' },
];

const compileTime = [
  { label: 'Go', value: 2, color: '#00ADD8' },
  { label: 'Java', value: 5, color: '#ED8B00' },
  { label: 'TypeScript', value: 8, color: '#3178C6' },
  { label: 'C++', value: 45, color: '#00599C' },
  { label: 'Rust', value: 120, color: '#f97316' },
];

const binarySize = [
  { label: 'C (static)', value: 1.2, color: '#A8B9CC' },
  { label: 'Rust', value: 3.5, color: '#f97316' },
  { label: 'Go', value: 8.0, color: '#00ADD8' },
  { label: 'Java JAR', value: 25, color: '#ED8B00' },
  { label: 'Electron', value: 180, color: '#47848F' },
];

export default function Slide23({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The four dimensions of language performance"
      >
        Performance Comparison Matrix
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Execution Time */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Execution Time (ms) - Lower is better
          </h4>
          <AnimatedBarChart data={executionTime} maxValue={900} height={140} />
        </GlassCard>

        {/* Memory Usage */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <HardDrive className="w-4 h-4 text-cyber-violet-400" />
            Memory Usage (MB) - Lower is better
          </h4>
          <AnimatedBarChart data={memoryUsage} maxValue={170} height={140} />
        </GlassCard>

        {/* Compile Time */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-matrix-green-400" />
            Compile Time (s) - Lower is better
          </h4>
          <AnimatedBarChart data={compileTime} maxValue={130} height={140} />
          <p className="text-xs text-white/50 mt-2">
            *Python/JS are interpreted (0s compile)
          </p>
        </GlassCard>

        {/* Binary Size */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Binary className="w-4 h-4 text-neon-pink-400" />
            Binary Size (MB) - Smaller is better
          </h4>
          <AnimatedBarChart data={binarySize} maxValue={200} height={140} />
        </GlassCard>
      </div>

      {/* Summary insights */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          className="p-3 rounded-xl bg-orange-500/10 border border-orange-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-sm">
            <span className="text-orange-400 font-semibold">🦀 Rust:</span>{' '}
            <span className="text-white/80">
              Best execution + memory, but slow to compile
            </span>
          </p>
        </motion.div>

        <motion.div
          className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <p className="text-sm">
            <span className="text-cyan-400 font-semibold">🐹 Go:</span>{' '}
            <span className="text-white/80">
              Fastest compile, decent runtime, simple deployment
            </span>
          </p>
        </motion.div>

        <motion.div
          className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <p className="text-sm">
            <span className="text-blue-400 font-semibold">🐍 Python:</span>{' '}
            <span className="text-white/80">
              Slowest runtime, but unbeatable for productivity
            </span>
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
