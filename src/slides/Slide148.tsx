import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Clock, TrendingUp, AlertTriangle, Gauge, Activity } from 'lucide-react';

const loadTestCode = `// Performance Testing with k6

import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate, Trend } from 'k6/metrics';

// Custom metrics
const errorRate = new Rate('errors');
const responseTime = new Trend('response_time');

// Test configuration
export const options = {
  stages: [
    { duration: '30s', target: 20 },   // Ramp up
    { duration: '1m', target: 100 },   // Stay at peak
    { duration: '10s', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    errors: ['rate<0.01'],             // <1% error rate
    http_req_failed: ['rate<0.01'],
  },
};

export default function() {
  // API endpoint test
  const response = http.get('https://api.example.com/products');
  
  // Record metrics
  responseTime.add(response.timings.duration);
  errorRate.add(response.status !== 200);
  
  // Assertions
  check(response, {
    'status is 200': (r) => r.status === 200,
    'response time < 200ms': (r) => r.timings.duration < 200,
    'has products': (r) => r.json().length > 0,
  });
  
  sleep(1);
}

// Stress test scenario
export function stressTest() {
  const payload = JSON.stringify({
    items: Array(100).fill({ productId: 'p1', qty: 1 }),
  });
  
  const response = http.post('https://api.example.com/orders', payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(response, {
    'order created': (r) => r.status === 201,
  });
}`;

const benchmarkCode = `// Microbenchmarking with Vitest

import { bench, describe } from 'vitest';

describe('Array Operations Benchmark', () => {
  const data = Array.from({ length: 10000 }, (_, i) => ({
    id: i,
    value: Math.random(),
    active: Math.random() > 0.5,
  }));
  
  bench('filter + map (chained)', () => {
    data
      .filter(item => item.active)
      .map(item => item.value * 2);
  });
  
  bench('reduce (single pass)', () => {
    data.reduce((acc, item) => {
      if (item.active) {
        acc.push(item.value * 2);
      }
      return acc;
    }, [] as number[]);
  });
  
  bench('for loop (imperative)', () => {
    const result: number[] = [];
    for (const item of data) {
      if (item.active) {
        result.push(item.value * 2);
      }
    }
  });
});

// Results Example:
// ┌─────────────────────┬────────────┬─────────┐
// │ Task                │ ops/sec    │ Margin  │
// ├─────────────────────┼────────────┼─────────┤
// │ filter + map        │ 12,450     │ ±0.82%  │
// │ reduce (single)     │ 18,230     │ ±0.45%  │
// │ for loop            │ 24,100     │ ±0.38%  │
// └─────────────────────┴────────────┴─────────┘

// Memory profiling
bench('memory allocation', () => {
  // Force GC before
  if (global.gc) global.gc();
  
  const before = process.memoryUsage().heapUsed;
  
  // Operation to measure
  const arr = new Array(100000).fill({ data: 'x'.repeat(100) });
  
  const after = process.memoryUsage().heapUsed;
  console.log(\`Allocated: \${(after - before) / 1024}KB\`);
});`;

interface MetricData {
  time: number;
  responseTime: number;
  requests: number;
  errors: number;
}

export default function Slide148({ isActive }: { isActive: boolean }) {
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [currentVUs, setCurrentVUs] = useState(0);
  const [phase, setPhase] = useState<'rampup' | 'peak' | 'rampdown'>('rampup');

  useEffect(() => {
    if (!isActive) {
      setMetrics([]);
      setCurrentVUs(0);
      setPhase('rampup');
      return;
    }

    let time = 0;
    const interval = setInterval(() => {
      time++;

      // Simulate VU stages
      let vus = 0;
      if (time < 10) {
        vus = Math.floor((time / 10) * 100);
        setPhase('rampup');
      } else if (time < 25) {
        vus = 100;
        setPhase('peak');
      } else if (time < 30) {
        vus = Math.floor(100 - ((time - 25) / 5) * 100);
        setPhase('rampdown');
      } else {
        time = 0;
        setMetrics([]);
        return;
      }

      setCurrentVUs(vus);

      // Generate metrics with realistic variance
      const baseResponseTime = 50 + vus * 2;
      const responseTime = baseResponseTime + Math.random() * 50 - 25;
      const requests = vus * 10 + Math.random() * 100;
      const errors = vus > 80 ? Math.random() * 5 : Math.random() * 1;

      setMetrics(prev => [
        ...prev.slice(-29),
        { time, responseTime, requests, errors },
      ]);
    }, 300);

    return () => clearInterval(interval);
  }, [isActive]);

  const avgResponseTime = metrics.length
    ? metrics.reduce((sum, m) => sum + m.responseTime, 0) / metrics.length
    : 0;
  const totalRequests = metrics.reduce((sum, m) => sum + m.requests, 0);
  const errorRate = metrics.length
    ? (metrics.reduce((sum, m) => sum + m.errors, 0) / metrics.length / currentVUs) * 100 || 0
    : 0;

  return (
    <SlideLayout>
      <SlideTitle subtitle="Load Testing, Stress Testing & Benchmarking">
        Performance Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Load Testing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Load Testing with k6
          </h4>
          <CodeBlock code={loadTestCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Benchmarking */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-400" />
            Benchmarking
          </h4>
          <CodeBlock code={benchmarkCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Real-time Metrics Chart */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-matrix-400" />
                Live Load Test
                <span className={`ml-2 px-2 py-0.5 rounded text-[9px] font-bold ${
                  phase === 'rampup' ? 'bg-blue-500/30 text-blue-400' :
                  phase === 'peak' ? 'bg-red-500/30 text-red-400' :
                  'bg-green-500/30 text-green-400'
                }`}>
                  {phase.toUpperCase()}
                </span>
              </h5>

              <svg width="100%" height="140" viewBox="0 0 400 140">
                {/* Grid lines */}
                {[0, 1, 2, 3, 4].map(i => (
                  <g key={i}>
                    <line
                      x1="40"
                      y1={20 + i * 25}
                      x2="390"
                      y2={20 + i * 25}
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="1"
                    />
                    <text
                      x="35"
                      y={25 + i * 25}
                      textAnchor="end"
                      className="text-[8px] fill-white/30"
                    >
                      {300 - i * 75}ms
                    </text>
                  </g>
                ))}

                {/* Response time line */}
                {metrics.length > 1 && (
                  <motion.path
                    d={`M ${metrics.map((m, i) => 
                      `${40 + i * (350 / 30)} ${120 - (m.responseTime / 300) * 100}`
                    ).join(' L ')}`}
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                )}

                {/* Error spikes */}
                {metrics.map((m, i) => (
                  m.errors > 2 && (
                    <motion.circle
                      key={i}
                      cx={40 + i * (350 / 30)}
                      cy={120 - (m.responseTime / 300) * 100}
                      r="4"
                      fill="#EF4444"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )
                ))}

                {/* VU line (secondary axis) */}
                <motion.rect
                  x="40"
                  y="125"
                  width={currentVUs * 3.5}
                  height="8"
                  rx="2"
                  fill="rgba(139, 92, 246, 0.5)"
                />
                <text x="395" y="132" textAnchor="end" className="text-[8px] fill-violet-400">
                  {currentVUs} VUs
                </text>

                {/* Legend */}
                <g transform="translate(50, 8)">
                  <circle cx="0" cy="0" r="4" fill="#10b981" />
                  <text x="10" y="4" className="text-[8px] fill-white/50">Response Time</text>
                  <circle cx="100" cy="0" r="4" fill="#EF4444" />
                  <text x="110" y="4" className="text-[8px] fill-white/50">Errors</text>
                  <rect x="180" y="-4" width="12" height="8" rx="2" fill="rgba(139, 92, 246, 0.5)" />
                  <text x="198" y="4" className="text-[8px] fill-white/50">Virtual Users</text>
                </g>
              </svg>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-2 mt-2">
                {[
                  { label: 'Avg Response', value: `${avgResponseTime.toFixed(0)}ms`, color: '#10b981', icon: Clock },
                  { label: 'Total Requests', value: totalRequests.toFixed(0), color: '#3B82F6', icon: TrendingUp },
                  { label: 'Error Rate', value: `${errorRate.toFixed(2)}%`, color: errorRate > 1 ? '#EF4444' : '#10b981', icon: AlertTriangle },
                  { label: 'Active VUs', value: currentVUs.toString(), color: '#8B5CF6', icon: Gauge },
                ].map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="p-2 rounded bg-white/5 text-center"
                    >
                      <Icon className="w-4 h-4 mx-auto mb-1" style={{ color: stat.color }} />
                      <div className="text-[10px] text-white/50">{stat.label}</div>
                      <div className="text-sm font-bold" style={{ color: stat.color }}>
                        {stat.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Test Types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Performance Test Types
              </h5>

              <div className="space-y-2">
                {[
                  {
                    name: 'Load Test',
                    desc: 'Expected traffic patterns',
                    color: '#10b981',
                  },
                  {
                    name: 'Stress Test',
                    desc: 'Beyond normal capacity',
                    color: '#F59E0B',
                  },
                  {
                    name: 'Spike Test',
                    desc: 'Sudden traffic bursts',
                    color: '#EF4444',
                  },
                  {
                    name: 'Soak Test',
                    desc: 'Extended duration',
                    color: '#3B82F6',
                  },
                  {
                    name: 'Breakpoint Test',
                    desc: 'Find system limits',
                    color: '#8B5CF6',
                  },
                ].map((type, i) => (
                  <motion.div
                    key={type.name}
                    className="p-2 rounded bg-white/5 flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div
                      className="w-2 h-8 rounded-full"
                      style={{ backgroundColor: type.color }}
                    />
                    <div>
                      <div className="text-[10px] font-semibold" style={{ color: type.color }}>
                        {type.name}
                      </div>
                      <div className="text-[9px] text-white/40">{type.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-yellow-500/10 border border-yellow-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-yellow-400 font-semibold">
                  ⚡ Performance Budgets
                </div>
                <div className="text-[9px] text-white/50 mt-1">
                  p95 &lt; 200ms, p99 &lt; 500ms, Error rate &lt; 0.1%
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
