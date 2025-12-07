import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Chrome, Gauge, Clock, Zap, Eye, Layers } from 'lucide-react';

const cwvCode = `// Core Web Vitals: The Metrics That Matter

// 1. LCP (Largest Contentful Paint) - < 2.5s
// Measures loading performance
// Optimize: Images, fonts, server response

// 2. INP (Interaction to Next Paint) - < 200ms  
// Replaces FID in March 2024
// Measures ALL interactions, not just first

// 3. CLS (Cumulative Layout Shift) - < 0.1
// Measures visual stability
// Fix: Set dimensions, avoid injected content

// Measuring in code:
import { onCLS, onINP, onLCP } from 'web-vitals';

function sendToAnalytics(metric: Metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    id: metric.id,
    rating: metric.rating, // 'good' | 'needs-improvement' | 'poor'
    delta: metric.delta,
    navigationType: metric.navigationType,
  });
  
  // Use sendBeacon for reliability
  navigator.sendBeacon('/analytics', body);
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);

// React hook for monitoring
function useWebVitals() {
  useEffect(() => {
    onLCP(console.log);
    onINP(console.log);
    onCLS(console.log);
  }, []);
}`;

const lcpOptimization = `// LCP Optimization Techniques

// 1. Preload critical images
<link 
  rel="preload" 
  as="image" 
  href="/hero.webp"
  fetchpriority="high"
>

// 2. Optimize hero image
<img
  src={heroImage}
  alt="Hero"
  width={1200}
  height={600}
  loading="eager"           // Don't lazy load LCP
  fetchpriority="high"      // Priority hint
  decoding="async"          // Non-blocking decode
/>

// 3. Server-side rendering critical content
// Don't client-render your LCP element!

// 4. Inline critical CSS
<style>
  .hero { /* Critical styles */ }
</style>

// 5. Preconnect to origins
<link rel="preconnect" href="https://cdn.example.com">
<link rel="dns-prefetch" href="https://api.example.com">

// 6. Use CDN with edge caching
// 7. Enable HTTP/2 or HTTP/3
// 8. Use responsive images
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" alt="Hero">
</picture>`;

const inpOptimization = `// INP (Interaction to Next Paint) Optimization

// 1. Break up long tasks
function processLargeData(items: Item[]) {
  const CHUNK_SIZE = 100;
  let index = 0;
  
  function processChunk() {
    const end = Math.min(index + CHUNK_SIZE, items.length);
    
    while (index < end) {
      heavyProcessing(items[index]);
      index++;
    }
    
    if (index < items.length) {
      // Yield to browser
      requestIdleCallback(processChunk);
    }
  }
  
  processChunk();
}

// 2. Use startTransition for non-urgent updates
import { startTransition } from 'react';

function handleSearch(query: string) {
  // Urgent: update input immediately
  setInputValue(query);
  
  // Non-urgent: can be interrupted
  startTransition(() => {
    setSearchResults(search(query));
  });
}

// 3. Debounce expensive operations
const handleInput = useMemo(
  () => debounce((value) => {
    expensiveSearch(value);
  }, 300),
  []
);

// 4. Use Web Workers for CPU-heavy tasks
const worker = new Worker('./heavy-computation.js');
worker.postMessage(data);
worker.onmessage = (e) => setResult(e.data);

// 5. Virtualize long lists
import { FixedSizeList } from 'react-window';`;

const clsOptimization = `// CLS (Cumulative Layout Shift) Prevention

// 1. Always set dimensions
// ❌ Bad
<img src="photo.jpg" alt="">

// ✅ Good
<img src="photo.jpg" alt="" width="800" height="600">

// 2. Aspect ratio boxes
.image-container {
  aspect-ratio: 16 / 9;
}

// 3. Reserve space for dynamic content
.ad-container {
  min-height: 250px; /* Expected ad height */
}

// 4. Avoid injecting content above existing
// ❌ Bad: New content pushes everything down
{showBanner && <Banner />}
<MainContent />

// ✅ Good: Reserve space or use overlay
<div style={{ minHeight: showBanner ? 60 : 0 }}>
  {showBanner && <Banner />}
</div>
<MainContent />

// 5. Use CSS containment
.card {
  contain: layout;  /* Isolate layout calculations */
}

// 6. Font loading strategy
@font-face {
  font-family: 'MyFont';
  src: url('font.woff2') format('woff2');
  font-display: optional; /* Prevents CLS from font swap */
}

// 7. Transform animations (no layout shift)
.animate {
  transform: translateY(-10px); /* ✅ Composited */
  /* Not: margin-top: -10px; ❌ Causes reflow */
}`;

export default function Slide98({ isActive }: { isActive: boolean }) {
  const [activeMetric, setActiveMetric] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveMetric(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveMetric(prev => (prev + 1) % 3);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  const metrics = [
    { 
      name: 'LCP',
      full: 'Largest Contentful Paint',
      good: '< 2.5s',
      poor: '> 4s',
      icon: Eye,
      color: 'bg-green-400',
      impact: 'Loading Experience'
    },
    { 
      name: 'INP',
      full: 'Interaction to Next Paint',
      good: '< 200ms',
      poor: '> 500ms',
      icon: Zap,
      color: 'bg-amber-400',
      impact: 'Responsiveness'
    },
    { 
      name: 'CLS',
      full: 'Cumulative Layout Shift',
      good: '< 0.1',
      poor: '> 0.25',
      icon: Layers,
      color: 'bg-blue-400',
      impact: 'Visual Stability'
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="LCP, INP, CLS - Google's Ranking Signals"
      >
        Core Web Vitals: Performance That Matters
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* CWV Overview */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Chrome className="w-4 h-4 text-blue-400" />
            Web Vitals API
          </h4>
          <CodeBlock 
            code={cwvCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* LCP */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-green-400" />
            LCP Optimization
          </h4>
          <CodeBlock 
            code={lcpOptimization} 
            language="html" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* INP */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            INP Optimization
          </h4>
          <CodeBlock 
            code={inpOptimization} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* CLS */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            CLS Prevention
          </h4>
          <CodeBlock 
            code={clsOptimization} 
            language="css" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Metrics Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-neon-pink-400" />
            Core Web Vitals Dashboard
          </h4>

          <div className="grid grid-cols-3 gap-4">
            {metrics.map((metric, i) => {
              const Icon = metric.icon;
              const isActive = i === activeMetric;

              return (
                <motion.div
                  key={metric.name}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white/10 border-white/50 shadow-lg'
                      : 'bg-white/5 border-white/10 hover:border-white/30'
                  }`}
                  onClick={() => setActiveMetric(i)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-10 h-10 rounded-lg ${metric.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-black" />
                      </div>
                      <div>
                        <div className="text-lg font-bold text-white">{metric.name}</div>
                        <div className="text-[10px] text-white/50">{metric.full}</div>
                      </div>
                    </div>
                  </div>

                  {/* Gauge */}
                  <div className="relative h-4 bg-white/10 rounded-full overflow-hidden mb-3">
                    <motion.div
                      className="absolute left-0 h-full bg-gradient-to-r from-green-400 via-amber-400 to-red-400"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                    />
                    {/* Good threshold marker */}
                    <div className="absolute h-full w-1 bg-white" style={{ left: '40%' }} />
                    {/* Poor threshold marker */}
                    <div className="absolute h-full w-1 bg-white" style={{ left: '70%' }} />
                  </div>

                  <div className="flex justify-between text-xs">
                    <div className="text-center">
                      <div className="text-green-400 font-semibold">Good</div>
                      <div className="text-white/50">{metric.good}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-red-400 font-semibold">Poor</div>
                      <div className="text-white/50">{metric.poor}</div>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-white/10 text-center">
                    <div className="text-xs text-white/40">Measures</div>
                    <div className="text-sm font-semibold text-violet-400">{metric.impact}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Tools */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { tool: 'PageSpeed', desc: 'Lab + Field data', icon: '🚀' },
              { tool: 'Lighthouse', desc: 'DevTools audit', icon: '🏠' },
              { tool: 'CrUX', desc: 'Real user data', icon: '📊' },
              { tool: 'web-vitals', desc: 'JavaScript library', icon: '📦' },
              { tool: 'Search Console', desc: 'Site-wide report', icon: '🔍' },
              { tool: 'DebugBear', desc: 'Continuous monitoring', icon: '🐻' },
            ].map((item, i) => (
              <motion.div
                key={item.tool}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.05 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-white/70">{item.tool}</div>
                <div className="text-[10px] text-white/40">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
