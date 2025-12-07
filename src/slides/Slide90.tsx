import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { BarChart3, Zap, Box, Timer, Scale, Layers } from 'lucide-react';

interface FrameworkData {
  name: string;
  color: string;
  bundleSize: number; // KB
  renderTime: number; // ms
  memoryUsage: number; // MB
  dxScore: number; // 0-100
  ecosystem: number; // 0-100
  learningCurve: number; // 1-5 (1 = easy)
  features: string[];
  bestFor: string;
  icon: string;
}

const frameworkData: FrameworkData[] = [
  {
    name: 'React',
    color: '#61dafb',
    bundleSize: 42,
    renderTime: 15,
    memoryUsage: 12,
    dxScore: 85,
    ecosystem: 98,
    learningCurve: 3,
    features: ['Hooks', 'Server Components', 'Suspense', 'Concurrent'],
    bestFor: 'Large apps, ecosystem',
    icon: '⚛️'
  },
  {
    name: 'Vue',
    color: '#42b883',
    bundleSize: 16,
    renderTime: 12,
    memoryUsage: 10,
    dxScore: 92,
    ecosystem: 82,
    learningCurve: 2,
    features: ['Composition API', 'SFC', 'Reactivity', 'Pinia'],
    bestFor: 'Progressive adoption',
    icon: '💚'
  },
  {
    name: 'Angular',
    color: '#dd0031',
    bundleSize: 85,
    renderTime: 18,
    memoryUsage: 15,
    dxScore: 75,
    ecosystem: 78,
    learningCurve: 4,
    features: ['DI', 'RxJS', 'Signals', 'CLI'],
    bestFor: 'Enterprise apps',
    icon: '🅰️'
  },
  {
    name: 'Svelte',
    color: '#ff3e00',
    bundleSize: 1.6,
    renderTime: 8,
    memoryUsage: 6,
    dxScore: 95,
    ecosystem: 55,
    learningCurve: 1,
    features: ['Compiler', 'No VDOM', 'Runes', 'Transitions'],
    bestFor: 'Performance-critical',
    icon: '🔥'
  },
  {
    name: 'Solid',
    color: '#2c4f7c',
    bundleSize: 2.8,
    renderTime: 6,
    memoryUsage: 5,
    dxScore: 88,
    ecosystem: 45,
    learningCurve: 3,
    features: ['Fine-grained', 'No VDOM', 'Signals', 'Stores'],
    bestFor: 'React-like + performance',
    icon: '🧊'
  },
  {
    name: 'Qwik',
    color: '#ac7ef4',
    bundleSize: 0.5,
    renderTime: 2,
    memoryUsage: 3,
    dxScore: 78,
    ecosystem: 30,
    learningCurve: 4,
    features: ['Resumability', 'Lazy', 'O(1)', 'City'],
    bestFor: 'E-commerce, CWV',
    icon: '⚡'
  },
];

export default function Slide90({ isActive }: { isActive: boolean }) {
  const [selectedMetric, setSelectedMetric] = useState<'bundle' | 'render' | 'memory' | 'dx'>('bundle');
  const [hoveredFramework, setHoveredFramework] = useState<string | null>(null);

  useEffect(() => {
    if (!isActive) {
      setSelectedMetric('bundle');
      setHoveredFramework(null);
      return;
    }

    const interval = setInterval(() => {
      setSelectedMetric(prev => {
        const metrics = ['bundle', 'render', 'memory', 'dx'] as const;
        const currentIndex = metrics.indexOf(prev);
        return metrics[(currentIndex + 1) % metrics.length];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isActive]);

  const metrics = [
    { key: 'bundle' as const, label: 'Bundle Size', unit: 'KB', icon: Box, max: 100, invert: true },
    { key: 'render' as const, label: 'Render Time', unit: 'ms', icon: Timer, max: 20, invert: true },
    { key: 'memory' as const, label: 'Memory Usage', unit: 'MB', icon: Layers, max: 20, invert: true },
    { key: 'dx' as const, label: 'DX Score', unit: '%', icon: Zap, max: 100, invert: false },
  ];

  const getMetricValue = (fw: FrameworkData, metric: typeof selectedMetric) => {
    switch (metric) {
      case 'bundle': return fw.bundleSize;
      case 'render': return fw.renderTime;
      case 'memory': return fw.memoryUsage;
      case 'dx': return fw.dxScore;
    }
  };

  const currentMetric = metrics.find(m => m.key === selectedMetric)!;

  const sortedFrameworks = useMemo(() => {
    return [...frameworkData].sort((a, b) => {
      const aVal = getMetricValue(a, selectedMetric);
      const bVal = getMetricValue(b, selectedMetric);
      return currentMetric.invert ? aVal - bVal : bVal - aVal;
    });
  }, [selectedMetric, currentMetric]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Performance, DX, and Ecosystem Analysis"
      >
        Framework Showdown: The Ultimate Comparison
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Interactive Bar Chart */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-violet-400" />
              {currentMetric.label}
            </h4>
            <div className="flex gap-1">
              {metrics.map((m) => {
                const Icon = m.icon;
                return (
                  <button
                    key={m.key}
                    onClick={() => setSelectedMetric(m.key)}
                    className={`p-2 rounded transition-all ${
                      selectedMetric === m.key
                        ? 'bg-violet-500/30 text-violet-400'
                        : 'bg-white/5 text-white/50 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            {sortedFrameworks.map((fw, i) => {
              const value = getMetricValue(fw, selectedMetric);
              const percentage = currentMetric.invert
                ? ((currentMetric.max - value) / currentMetric.max) * 100
                : (value / currentMetric.max) * 100;
              const isHovered = hoveredFramework === fw.name;

              return (
                <motion.div
                  key={fw.name}
                  className="relative"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onMouseEnter={() => setHoveredFramework(fw.name)}
                  onMouseLeave={() => setHoveredFramework(null)}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl w-8">{fw.icon}</span>
                    <span className="w-20 text-sm font-semibold text-white/80">{fw.name}</span>
                    <div className="flex-1 h-6 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full flex items-center justify-end pr-2"
                        style={{ backgroundColor: fw.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(percentage, 5)}%` }}
                        transition={{ duration: 0.5, delay: i * 0.05 }}
                      >
                        <span className="text-xs font-bold text-black">
                          {value}{currentMetric.unit}
                        </span>
                      </motion.div>
                    </div>
                    {i === 0 && (
                      <motion.span
                        className="text-lg"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        🏆
                      </motion.span>
                    )}
                  </div>

                  {/* Hover details */}
                  {isHovered && (
                    <motion.div
                      className="absolute left-8 top-full mt-1 z-10 p-2 rounded-lg border text-xs"
                      style={{ 
                        backgroundColor: `${fw.color}20`,
                        borderColor: `${fw.color}50`
                      }}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="font-semibold" style={{ color: fw.color }}>
                        {fw.bestFor}
                      </div>
                      <div className="text-white/60 mt-1">
                        {fw.features.join(' • ')}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        {/* Radar Chart / Feature Grid */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Scale className="w-4 h-4 text-matrix-green-400" />
            Multi-Dimensional Comparison
          </h4>

          <div className="space-y-4">
            {/* Feature comparison grid */}
            <div className="grid grid-cols-7 gap-1 text-xs">
              <div className="font-semibold text-white/50"></div>
              {frameworkData.map(fw => (
                <div 
                  key={fw.name} 
                  className="text-center font-semibold"
                  style={{ color: fw.color }}
                >
                  {fw.icon}
                </div>
              ))}
              
              {/* Bundle Size */}
              <div className="text-white/50 py-1">Bundle</div>
              {frameworkData.map(fw => (
                <motion.div
                  key={`bundle-${fw.name}`}
                  className="text-center py-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className={`text-xs font-mono ${
                    fw.bundleSize < 5 ? 'text-matrix-green-400' :
                    fw.bundleSize < 20 ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {fw.bundleSize}
                  </div>
                </motion.div>
              ))}

              {/* Render Time */}
              <div className="text-white/50 py-1">Speed</div>
              {frameworkData.map(fw => (
                <motion.div
                  key={`render-${fw.name}`}
                  className="text-center py-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <div className={`text-xs font-mono ${
                    fw.renderTime < 8 ? 'text-matrix-green-400' :
                    fw.renderTime < 15 ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {fw.renderTime}ms
                  </div>
                </motion.div>
              ))}

              {/* Ecosystem */}
              <div className="text-white/50 py-1">Ecosystem</div>
              {frameworkData.map(fw => (
                <motion.div
                  key={`eco-${fw.name}`}
                  className="text-center py-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full"
                      style={{ 
                        width: `${fw.ecosystem}%`,
                        backgroundColor: fw.color 
                      }}
                    />
                  </div>
                </motion.div>
              ))}

              {/* Learning Curve */}
              <div className="text-white/50 py-1">Learning</div>
              {frameworkData.map(fw => (
                <motion.div
                  key={`learn-${fw.name}`}
                  className="text-center py-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="flex justify-center gap-0.5">
                    {[1, 2, 3, 4, 5].map(star => (
                      <div
                        key={star}
                        className={`w-1.5 h-1.5 rounded-full ${
                          star <= fw.learningCurve ? 'bg-amber-400' : 'bg-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Recommendation boxes */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              {[
                { 
                  title: 'Best Performance', 
                  winner: 'Qwik/Solid',
                  reason: 'Smallest bundles, fastest TTI',
                  icon: '🚀',
                  color: 'border-purple-400/50 bg-purple-500/10'
                },
                { 
                  title: 'Best Ecosystem', 
                  winner: 'React',
                  reason: 'Most libraries & jobs',
                  icon: '🌐',
                  color: 'border-cyan-400/50 bg-cyan-500/10'
                },
                { 
                  title: 'Best DX', 
                  winner: 'Svelte/Vue',
                  reason: 'Easiest to learn & use',
                  icon: '💡',
                  color: 'border-green-400/50 bg-green-500/10'
                },
              ].map((rec, i) => (
                <motion.div
                  key={rec.title}
                  className={`p-3 rounded-lg border ${rec.color}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{rec.icon}</span>
                    <span className="text-xs font-semibold text-white/70">{rec.title}</span>
                  </div>
                  <div className="text-sm font-bold text-white">{rec.winner}</div>
                  <div className="text-[10px] text-white/50">{rec.reason}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Bottom summary */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-6 gap-3">
            {frameworkData.map((fw, i) => (
              <motion.div
                key={fw.name}
                className="text-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.05 }}
                whileHover={{ scale: 1.05 }}
                style={{ borderLeft: `3px solid ${fw.color}` }}
              >
                <div className="text-2xl mb-1">{fw.icon}</div>
                <div className="text-sm font-semibold" style={{ color: fw.color }}>
                  {fw.name}
                </div>
                <div className="text-[10px] text-white/40 mt-1">{fw.bestFor}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
