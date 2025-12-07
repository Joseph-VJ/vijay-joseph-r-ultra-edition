import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { BarChart3, Clock, Zap, Box, Server, Globe, TrendingUp, Award } from 'lucide-react';

interface FrameworkMetrics {
  name: string;
  icon: string;
  color: string;
  bundleSize: number;
  renderTime: number;
  hydrationTime: number;
  ttfb: number;
  lcp: number;
  inp: number;
  dxScore: number;
  useCase: string;
}

const frameworkMetrics: FrameworkMetrics[] = [
  {
    name: 'React + Vite',
    icon: '⚛️',
    color: '#61dafb',
    bundleSize: 45,
    renderTime: 18,
    hydrationTime: 150,
    ttfb: 200,
    lcp: 2.1,
    inp: 180,
    dxScore: 90,
    useCase: 'SPAs, Large apps'
  },
  {
    name: 'Next.js 14',
    icon: '▲',
    color: '#ffffff',
    bundleSize: 85,
    renderTime: 12,
    hydrationTime: 100,
    ttfb: 50,
    lcp: 1.2,
    inp: 150,
    dxScore: 92,
    useCase: 'Full-stack apps'
  },
  {
    name: 'Vue 3 + Nuxt',
    icon: '💚',
    color: '#42b883',
    bundleSize: 38,
    renderTime: 14,
    hydrationTime: 120,
    ttfb: 60,
    lcp: 1.4,
    inp: 140,
    dxScore: 94,
    useCase: 'Progressive apps'
  },
  {
    name: 'Svelte + Kit',
    icon: '🔥',
    color: '#ff3e00',
    bundleSize: 12,
    renderTime: 8,
    hydrationTime: 50,
    ttfb: 45,
    lcp: 0.9,
    inp: 80,
    dxScore: 96,
    useCase: 'Performance-first'
  },
  {
    name: 'Solid + Start',
    icon: '🧊',
    color: '#2c4f7c',
    bundleSize: 8,
    renderTime: 6,
    hydrationTime: 30,
    ttfb: 40,
    lcp: 0.8,
    inp: 60,
    dxScore: 88,
    useCase: 'Fine-grained reactivity'
  },
  {
    name: 'Astro',
    icon: '🚀',
    color: '#bc52ee',
    bundleSize: 0,
    renderTime: 4,
    hydrationTime: 0,
    ttfb: 30,
    lcp: 0.6,
    inp: 50,
    dxScore: 90,
    useCase: 'Content sites'
  },
  {
    name: 'Qwik City',
    icon: '⚡',
    color: '#ac7ef4',
    bundleSize: 1,
    renderTime: 3,
    hydrationTime: 0,
    ttfb: 25,
    lcp: 0.5,
    inp: 40,
    dxScore: 82,
    useCase: 'E-commerce, CWV'
  },
];

export default function Slide100({ isActive }: { isActive: boolean }) {
  const [selectedMetric, setSelectedMetric] = useState<'bundle' | 'lcp' | 'inp' | 'dx'>('bundle');
  const [sortedFrameworks, setSortedFrameworks] = useState(frameworkMetrics);

  useEffect(() => {
    if (!isActive) return;

    const sorted = [...frameworkMetrics].sort((a, b) => {
      switch (selectedMetric) {
        case 'bundle': return a.bundleSize - b.bundleSize;
        case 'lcp': return a.lcp - b.lcp;
        case 'inp': return a.inp - b.inp;
        case 'dx': return b.dxScore - a.dxScore;
        default: return 0;
      }
    });
    setSortedFrameworks(sorted);
  }, [selectedMetric, isActive]);

  useEffect(() => {
    if (!isActive) {
      setSelectedMetric('bundle');
      return;
    }

    const interval = setInterval(() => {
      setSelectedMetric(prev => {
        const metrics = ['bundle', 'lcp', 'inp', 'dx'] as const;
        const idx = metrics.indexOf(prev);
        return metrics[(idx + 1) % metrics.length];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive]);

  const metrics = [
    { key: 'bundle' as const, label: 'Bundle Size', unit: 'KB', icon: Box, max: 100 },
    { key: 'lcp' as const, label: 'LCP', unit: 's', icon: Clock, max: 3 },
    { key: 'inp' as const, label: 'INP', unit: 'ms', icon: Zap, max: 200 },
    { key: 'dx' as const, label: 'DX Score', unit: '%', icon: TrendingUp, max: 100 },
  ];

  const getMetricValue = (fw: FrameworkMetrics) => {
    switch (selectedMetric) {
      case 'bundle': return fw.bundleSize;
      case 'lcp': return fw.lcp;
      case 'inp': return fw.inp;
      case 'dx': return fw.dxScore;
    }
  };

  const currentMetric = metrics.find(m => m.key === selectedMetric)!;
  const isInverted = selectedMetric !== 'dx';

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Section Complete • Next: DevOps & Deployment"
      >
        Frontend Frameworks: Final Showdown
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Bar Chart */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-violet-400" />
              {currentMetric.label} Comparison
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
              const value = getMetricValue(fw);
              const percentage = isInverted
                ? ((currentMetric.max - value) / currentMetric.max) * 100
                : (value / currentMetric.max) * 100;

              return (
                <motion.div
                  key={fw.name}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  layout
                >
                  <span className="text-xl w-8">{fw.icon}</span>
                  <span className="w-28 text-xs font-semibold text-white/80 truncate">{fw.name}</span>
                  <div className="flex-1 h-5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full flex items-center justify-end pr-2"
                      style={{ backgroundColor: fw.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(percentage, 8)}%` }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-[10px] font-bold text-black">
                        {value}{currentMetric.unit}
                      </span>
                    </motion.div>
                  </div>
                  {i === 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      🏆
                    </motion.span>
                  )}
                </motion.div>
              );
            })}
          </div>
        </GlassCard>

        {/* Detailed Metrics Table */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Server className="w-4 h-4 text-matrix-green-400" />
            Full Metrics Dashboard
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left pb-2 text-white/50">Framework</th>
                  <th className="text-center pb-2 text-white/50">Bundle</th>
                  <th className="text-center pb-2 text-white/50">TTFB</th>
                  <th className="text-center pb-2 text-white/50">LCP</th>
                  <th className="text-center pb-2 text-white/50">INP</th>
                  <th className="text-center pb-2 text-white/50">Hydrate</th>
                </tr>
              </thead>
              <tbody>
                {frameworkMetrics.map((fw, i) => (
                  <motion.tr
                    key={fw.name}
                    className="border-b border-white/5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <td className="py-2">
                      <div className="flex items-center gap-2">
                        <span>{fw.icon}</span>
                        <span className="font-semibold" style={{ color: fw.color }}>{fw.name}</span>
                      </div>
                    </td>
                    <td className={`text-center ${fw.bundleSize < 15 ? 'text-matrix-green-400' : fw.bundleSize < 50 ? 'text-amber-400' : 'text-red-400'}`}>
                      {fw.bundleSize}KB
                    </td>
                    <td className={`text-center ${fw.ttfb < 50 ? 'text-matrix-green-400' : fw.ttfb < 100 ? 'text-amber-400' : 'text-white/60'}`}>
                      {fw.ttfb}ms
                    </td>
                    <td className={`text-center ${fw.lcp < 1 ? 'text-matrix-green-400' : fw.lcp < 2 ? 'text-amber-400' : 'text-red-400'}`}>
                      {fw.lcp}s
                    </td>
                    <td className={`text-center ${fw.inp < 100 ? 'text-matrix-green-400' : fw.inp < 200 ? 'text-amber-400' : 'text-red-400'}`}>
                      {fw.inp}ms
                    </td>
                    <td className={`text-center ${fw.hydrationTime === 0 ? 'text-matrix-green-400 font-bold' : fw.hydrationTime < 100 ? 'text-amber-400' : 'text-white/60'}`}>
                      {fw.hydrationTime === 0 ? '0 ✨' : `${fw.hydrationTime}ms`}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>

      {/* Decision Guide */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-neon-pink-400" />
            Framework Decision Guide
          </h4>

          <div className="grid grid-cols-7 gap-2">
            {frameworkMetrics.map((fw, i) => (
              <motion.div
                key={fw.name}
                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                style={{ borderTop: `3px solid ${fw.color}` }}
              >
                <div className="text-2xl mb-2">{fw.icon}</div>
                <div className="text-xs font-bold text-white mb-1">{fw.name.split(' ')[0]}</div>
                <div className="text-[10px] text-white/40 mb-2">{fw.useCase}</div>
                <div className="flex justify-center gap-1">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                    fw.bundleSize < 15 ? 'bg-matrix-green-500/30 text-matrix-green-400' : 'bg-white/10 text-white/40'
                  }`}>
                    Tiny
                  </span>
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                    fw.lcp < 1 ? 'bg-matrix-green-500/30 text-matrix-green-400' : 'bg-white/10 text-white/40'
                  }`}>
                    Fast
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Section complete message */}
          <motion.div
            className="mt-4 pt-4 border-t border-white/10 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <div className="flex items-center justify-center gap-3">
              <Globe className="w-5 h-5 text-matrix-green-400" />
              <span className="text-lg font-bold bg-gradient-to-r from-violet-400 via-matrix-green-400 to-neon-pink-400 bg-clip-text text-transparent">
                Section 7: Frontend Frameworks Deep Dive Complete!
              </span>
              <Globe className="w-5 h-5 text-matrix-green-400" />
            </div>
            <div className="text-sm text-white/50 mt-2">
              Next: Section 8 - DevOps, CI/CD & Cloud Deployment
            </div>
          </motion.div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
