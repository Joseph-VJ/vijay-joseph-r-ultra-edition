import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Package, Zap, RefreshCw, Settings, Layers, Gauge } from 'lucide-react';

const viteConfigCode = `// vite.config.ts - Modern Build Setup
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc'; // SWC for speed
import tsconfigPaths from 'vite-tsconfig-paths';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tsconfigPaths(),
    mode === 'analyze' && visualizer({
      open: true,
      gzipSize: true,
    }),
  ],
  
  resolve: {
    alias: {
      '@': '/src',
      '@components': '/src/components',
      '@utils': '/src/utils',
    },
  },
  
  build: {
    target: 'esnext',
    minify: 'esbuild', // or 'terser' for smaller
    sourcemap: mode !== 'production',
    
    rollupOptions: {
      output: {
        // Manual chunk splitting
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-router': ['react-router-dom'],
          'vendor-ui': ['framer-motion', '@radix-ui/react-dialog'],
        },
      },
    },
  },
  
  // Dev server
  server: {
    port: 3000,
    hmr: { overlay: true },
  },
  
  // Env variables
  envPrefix: 'VITE_',
}));`;

const lazyLoadingCode = `// Code Splitting & Lazy Loading
import { lazy, Suspense, startTransition } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

// 1. Route-based splitting (React Router)
const Dashboard = lazy(() => import('./pages/Dashboard'));
const Settings = lazy(() => import('./pages/Settings'));
const Analytics = lazy(() => 
  import('./pages/Analytics').then(m => ({ default: m.Analytics }))
);

// 2. Component-based splitting
const HeavyChart = lazy(() => import('./components/HeavyChart'));
const MarkdownEditor = lazy(() => import('./components/MarkdownEditor'));

// 3. Prefetching on hover
function NavLink({ to, children }) {
  const handleMouseEnter = () => {
    // Prefetch the route on hover
    const route = routes.find(r => r.path === to);
    if (route?.component) {
      route.component.preload?.();
    }
  };
  
  return (
    <Link to={to} onMouseEnter={handleMouseEnter}>
      {children}
    </Link>
  );
}

// 4. Intersection Observer loading
function LazySection({ component: Component, ...props }) {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '100px',
  });
  
  return (
    <div ref={ref}>
      {isIntersecting ? (
        <Suspense fallback={<Skeleton />}>
          <Component {...props} />
        </Suspense>
      ) : (
        <Skeleton />
      )}
    </div>
  );
}`;

const treeshakingCode = `// Tree Shaking Best Practices

// ❌ BAD: Imports entire library
import _ from 'lodash';
const debounced = _.debounce(fn, 300);

// ✅ GOOD: Import only what you need
import debounce from 'lodash/debounce';
// Or use lodash-es (ESM version)
import { debounce } from 'lodash-es';

// ❌ BAD: Re-exporting everything
// utils/index.ts
export * from './string';
export * from './number';
export * from './date';

// ✅ GOOD: Named exports only
export { formatDate } from './date';
export { capitalize } from './string';

// Side-effect free marking in package.json
{
  "name": "my-lib",
  "sideEffects": false,
  // Or specify files with side effects
  "sideEffects": ["*.css", "*.scss"]
}

// Dynamic imports for large deps
const handleExport = async () => {
  // xlsx only loaded when needed
  const XLSX = await import('xlsx');
  const workbook = XLSX.utils.book_new();
  // ...
};`;

const performanceCode = `// Bundle Performance Optimization

// 1. Analyze your bundle
// npm run build -- --mode analyze

// 2. Image optimization
import image from './hero.png?w=800&format=webp';
// Or use vite-imagetools
<img 
  src={heroSmall} 
  srcSet={\`\${heroSmall} 400w, \${heroLarge} 800w\`}
  loading="lazy"
  decoding="async"
/>

// 3. Font optimization
// fonts.css
@font-face {
  font-family: 'Inter';
  src: url('/fonts/inter.woff2') format('woff2');
  font-display: swap; /* Prevent FOIT */
  unicode-range: U+0000-00FF; /* Latin only */
}

// 4. Preload critical assets
// index.html
<link rel="preload" href="/critical.js" as="script">
<link rel="preconnect" href="https://api.example.com">
<link rel="dns-prefetch" href="https://cdn.example.com">

// 5. Service Worker for caching
// vite-plugin-pwa
import { VitePWA } from 'vite-plugin-pwa';
VitePWA({
  registerType: 'autoUpdate',
  workbox: {
    globPatterns: ['**/*.{js,css,html,ico,png,svg}']
  }
})`;

export default function Slide97({ isActive }: { isActive: boolean }) {
  const [chunkAnimation, setChunkAnimation] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setChunkAnimation(0);
      return;
    }

    const interval = setInterval(() => {
      setChunkAnimation(prev => (prev + 1) % 4);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const bundleChunks = [
    { name: 'vendor-react', size: 42, color: 'bg-cyan-400' },
    { name: 'vendor-router', size: 15, color: 'bg-blue-400' },
    { name: 'vendor-ui', size: 28, color: 'bg-purple-400' },
    { name: 'main', size: 35, color: 'bg-amber-400' },
    { name: 'analytics (lazy)', size: 18, color: 'bg-green-400', lazy: true },
    { name: 'admin (lazy)', size: 25, color: 'bg-red-400', lazy: true },
  ];

  const totalSize = bundleChunks.filter(c => !c.lazy).reduce((acc, c) => acc + c.size, 0);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Code Splitting, Tree Shaking, Lazy Loading"
      >
        Build Optimization: Ship Less JavaScript
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Vite Config */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-amber-400" />
            Vite Configuration
          </h4>
          <CodeBlock 
            code={viteConfigCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Lazy Loading */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            Lazy Loading Strategies
          </h4>
          <CodeBlock 
            code={lazyLoadingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Tree Shaking */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-green-400" />
            Tree Shaking
          </h4>
          <CodeBlock 
            code={treeshakingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Performance */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-purple-400" />
            Performance Tips
          </h4>
          <CodeBlock 
            code={performanceCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Bundle Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-neon-pink-400" />
            Bundle Chunk Visualization
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Chunk bars */}
            <div className="space-y-3">
              {bundleChunks.map((chunk, i) => (
                <motion.div
                  key={chunk.name}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className={`w-32 text-xs font-mono ${chunk.lazy ? 'text-white/50' : 'text-white/80'}`}>
                    {chunk.name}
                  </span>
                  <div className="flex-1 h-6 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full flex items-center justify-end pr-2 ${chunk.color} ${
                        chunk.lazy ? 'opacity-50' : ''
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(chunk.size / 50) * 100}%` }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                    >
                      <span className="text-xs font-bold text-black">{chunk.size}KB</span>
                    </motion.div>
                  </div>
                  {chunk.lazy && (
                    <span className="text-xs text-white/40">lazy</span>
                  )}
                </motion.div>
              ))}
              
              <div className="pt-3 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-white/60">Initial Bundle:</span>
                  <span className="font-bold text-matrix-green-400">{totalSize}KB</span>
                </div>
              </div>
            </div>

            {/* Optimization tips */}
            <div className="space-y-3">
              <div className="text-xs text-white/50 mb-2 flex items-center gap-2">
                <Zap className="w-3 h-3" />
                Quick Wins
              </div>
              
              {[
                { 
                  tip: 'Use dynamic imports for routes',
                  impact: 'High',
                  effort: 'Low',
                  color: 'bg-green-400'
                },
                { 
                  tip: 'Replace moment.js with date-fns',
                  impact: 'High',
                  effort: 'Low',
                  color: 'bg-green-400'
                },
                { 
                  tip: 'Enable compression (gzip/brotli)',
                  impact: 'High',
                  effort: 'Low',
                  color: 'bg-green-400'
                },
                { 
                  tip: 'Split vendor chunks',
                  impact: 'Medium',
                  effort: 'Low',
                  color: 'bg-amber-400'
                },
                { 
                  tip: 'Lazy load below-fold content',
                  impact: 'Medium',
                  effort: 'Medium',
                  color: 'bg-amber-400'
                },
              ].map((item, i) => (
                <motion.div
                  key={item.tip}
                  className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                >
                  <span className="text-xs text-white/70">{item.tip}</span>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold text-black ${item.color}`}>
                      {item.impact}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bundle budget */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { metric: 'Initial JS', budget: '<200KB', icon: '📦' },
              { metric: 'First Paint', budget: '<1.5s', icon: '🎨' },
              { metric: 'TTI', budget: '<3.5s', icon: '⚡' },
              { metric: 'Lighthouse', budget: '>90', icon: '💯' },
            ].map((item, i) => (
              <motion.div
                key={item.metric}
                className="text-center p-3 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="text-2xl mb-1">{item.icon}</div>
                <div className="text-xs text-white/50">{item.metric}</div>
                <div className="text-sm font-bold text-matrix-green-400">{item.budget}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
