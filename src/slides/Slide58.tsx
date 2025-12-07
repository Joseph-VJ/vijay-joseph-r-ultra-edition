import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Server, Zap, Shield, Package, Check, X, Minus } from 'lucide-react';

const runtimes = [
  {
    name: 'Node.js',
    engine: 'V8',
    language: 'C++',
    year: 2009,
    color: '#10b981',
    logo: '⬢',
  },
  {
    name: 'Deno',
    engine: 'V8',
    language: 'Rust',
    year: 2018,
    color: '#8b5cf6',
    logo: '🦕',
  },
  {
    name: 'Bun',
    engine: 'JSC',
    language: 'Zig',
    year: 2022,
    color: '#f59e0b',
    logo: '🍞',
  },
];

const comparisonMatrix = [
  { feature: 'TypeScript', node: 'config', deno: 'native', bun: 'native' },
  { feature: 'Package Manager', node: 'npm/yarn', deno: 'URL/npm:', bun: 'native' },
  { feature: 'Bundler', node: 'webpack/etc', deno: 'built-in', bun: 'built-in' },
  { feature: 'Test Runner', node: 'jest/vitest', deno: 'built-in', bun: 'built-in' },
  { feature: 'npm Compatibility', node: '100%', deno: '~95%', bun: '~98%' },
  { feature: 'Startup Speed', node: 'slow', deno: 'medium', bun: 'fastest' },
  { feature: 'HTTP Speed', node: 'good', deno: 'good', bun: 'fastest' },
  { feature: 'Security', node: 'none', deno: 'sandbox', bun: 'none' },
  { feature: 'Ecosystem', node: 'massive', deno: 'growing', bun: 'npm compat' },
  { feature: 'Maturity', node: 'stable', deno: 'stable', bun: 'maturing' },
];

const getCellStyle = (value: string) => {
  if (value === 'native' || value === 'built-in' || value === '100%' || value === 'massive' || value === 'stable' || value === 'fastest' || value === 'sandbox') {
    return 'text-matrix-green-400';
  }
  if (value === 'none' || value === 'slow') {
    return 'text-red-400';
  }
  return 'text-white/60';
};

export default function Slide58({ isActive }: { isActive: boolean }) {
  const [hoveredRuntime, setHoveredRuntime] = useState<string | null>(null);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Node.js vs Deno vs Bun"
      >
        Runtime Comparison Matrix
      </SlideTitle>

      {/* Runtime cards */}
      <motion.div
        className="grid grid-cols-3 gap-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {runtimes.map((runtime, i) => (
          <motion.div
            key={runtime.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onMouseEnter={() => setHoveredRuntime(runtime.name)}
            onMouseLeave={() => setHoveredRuntime(null)}
          >
            <GlassCard
              className="p-4 text-center transition-all duration-300"
              style={{
                borderColor: hoveredRuntime === runtime.name ? runtime.color : undefined,
                boxShadow: hoveredRuntime === runtime.name ? `0 0 30px ${runtime.color}40` : undefined,
              }}
            >
              <div className="text-4xl mb-2">{runtime.logo}</div>
              <div className="text-lg font-bold" style={{ color: runtime.color }}>
                {runtime.name}
              </div>
              <div className="flex justify-center gap-4 mt-2 text-xs text-white/50">
                <span>Engine: {runtime.engine}</span>
                <span>•</span>
                <span>{runtime.language}</span>
                <span>•</span>
                <span>{runtime.year}</span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      {/* Comparison table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4 flex-1">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-3 px-4 text-left text-white/70">Feature</th>
                  <th className="py-3 px-4 text-center" style={{ color: runtimes[0].color }}>
                    Node.js ⬢
                  </th>
                  <th className="py-3 px-4 text-center" style={{ color: runtimes[1].color }}>
                    Deno 🦕
                  </th>
                  <th className="py-3 px-4 text-center" style={{ color: runtimes[2].color }}>
                    Bun 🍞
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonMatrix.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    className="border-b border-white/5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                  >
                    <td className="py-2 px-4 text-white/80">{row.feature}</td>
                    <td className={`py-2 px-4 text-center ${getCellStyle(row.node)}`}>
                      {row.node}
                    </td>
                    <td className={`py-2 px-4 text-center ${getCellStyle(row.deno)}`}>
                      {row.deno}
                    </td>
                    <td className={`py-2 px-4 text-center ${getCellStyle(row.bun)}`}>
                      {row.bun}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        className="mt-4 grid grid-cols-3 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[
          { runtime: 'Node.js', use: 'Enterprise, max ecosystem compatibility', color: '#10b981' },
          { runtime: 'Deno', use: 'Security-first, modern TypeScript', color: '#8b5cf6' },
          { runtime: 'Bun', use: 'Speed-critical, new projects', color: '#f59e0b' },
        ].map((rec) => (
          <GlassCard key={rec.runtime} className="p-3">
            <div className="text-sm font-semibold" style={{ color: rec.color }}>
              Choose {rec.runtime}
            </div>
            <div className="text-xs text-white/50 mt-1">{rec.use}</div>
          </GlassCard>
        ))}
      </motion.div>
    </SlideLayout>
  );
}
