import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart, RadialProgress } from '@/components/ui';
import { Gauge, Zap, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const performanceMetrics = [
  { label: 'Time to First Byte', value: 85, color: '#10b981' },
  { label: 'First Contentful Paint', value: 72, color: '#8b5cf6' },
  { label: 'Largest Contentful Paint', value: 65, color: '#f59e0b' },
  { label: 'Time to Interactive', value: 58, color: '#ec4899' },
  { label: 'Cumulative Layout Shift', value: 92, color: '#00d9ff' },
];

const optimizationTechniques = [
  {
    category: 'JavaScript',
    icon: <Zap className="w-5 h-5" />,
    color: '#f59e0b',
    techniques: [
      'Code splitting with dynamic imports',
      'Tree shaking dead code',
      'Debounce/throttle event handlers',
      'Virtualize long lists',
      'Avoid blocking the main thread',
    ],
  },
  {
    category: 'Network',
    icon: <TrendingUp className="w-5 h-5" />,
    color: '#10b981',
    techniques: [
      'HTTP/2 or HTTP/3 with multiplexing',
      'CDN for static assets',
      'Preconnect to critical origins',
      'Prefetch likely next pages',
      'Compress with Brotli/gzip',
    ],
  },
  {
    category: 'Rendering',
    icon: <Gauge className="w-5 h-5" />,
    color: '#8b5cf6',
    techniques: [
      'Avoid layout thrashing',
      'Use CSS containment',
      'Optimize images (WebP/AVIF)',
      'Lazy load below-the-fold content',
      'Minimize reflows and repaints',
    ],
  },
];

const coreWebVitals = [
  { name: 'LCP', full: 'Largest Contentful Paint', target: '< 2.5s', value: 78, color: '#10b981' },
  { name: 'INP', full: 'Interaction to Next Paint', target: '< 200ms', value: 85, color: '#8b5cf6' },
  { name: 'CLS', full: 'Cumulative Layout Shift', target: '< 0.1', value: 92, color: '#f59e0b' },
];

export default function Slide20({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Section 2 Conclusion - What makes code FAST"
      >
        Performance Metrics & Optimization
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Core Web Vitals */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-cyber-violet-400" />
            Core Web Vitals
          </h4>
          
          <div className="flex justify-around mb-4">
            {coreWebVitals.map((vital, i) => (
              <motion.div
                key={vital.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <RadialProgress
                  value={vital.value}
                  max={100}
                  size={70}
                  color={vital.color}
                  label={vital.name}
                />
                <p className="text-[10px] text-white/50 mt-1">{vital.target}</p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-2">
            {coreWebVitals.map((vital) => (
              <div 
                key={vital.name}
                className="p-2 rounded-lg bg-white/5 text-xs"
              >
                <span className="font-semibold" style={{ color: vital.color }}>
                  {vital.name}:
                </span>{' '}
                <span className="text-white/60">{vital.full}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Performance bar chart */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-matrix-green-400" />
            Lighthouse Scores
          </h4>
          
          <AnimatedBarChart
            data={performanceMetrics}
            maxValue={100}
            height={220}
          />
          
          <p className="text-xs text-white/50 mt-2 text-center">
            Target: All metrics &gt; 90 for optimal UX
          </p>
        </GlassCard>

        {/* Optimization techniques */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Optimization Checklist
          </h4>
          
          <div className="space-y-4 max-h-[260px] overflow-y-auto">
            {optimizationTechniques.map((cat, i) => (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <div 
                  className="flex items-center gap-2 mb-2"
                  style={{ color: cat.color }}
                >
                  {cat.icon}
                  <span className="font-semibold text-sm">{cat.category}</span>
                </div>
                <ul className="space-y-1 ml-7">
                  {cat.techniques.map((tech, j) => (
                    <li 
                      key={j}
                      className="text-xs text-white/70 flex items-start gap-1"
                    >
                      <CheckCircle className="w-3 h-3 text-matrix-green-400 mt-0.5 flex-shrink-0" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Bottom tips */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          className="p-3 rounded-xl bg-matrix-green-500/10 border border-matrix-green-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-start gap-2">
            <CheckCircle className="w-5 h-5 text-matrix-green-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-matrix-green-400">Golden Rule</p>
              <p className="text-xs text-white/70">
                Measure before optimizing. Use Chrome DevTools, Lighthouse, and Web Vitals to identify real bottlenecks.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0" />
            <div>
              <p className="text-sm font-semibold text-amber-400">Common Mistake</p>
              <p className="text-xs text-white/70">
                Premature optimization. Focus on correct code first, then profile and optimize hot paths.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Section complete marker */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <span className="text-xs text-white/40">
          ✓ Section 2 Complete - Next: Language Wars & Comparisons
        </span>
      </motion.div>
    </SlideLayout>
  );
}
