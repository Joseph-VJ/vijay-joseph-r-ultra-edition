import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, Play, CheckCircle, XCircle, Clock, RefreshCw, Layers } from 'lucide-react';

const ciPipelineCode = `# GitHub Actions CI/CD Pipeline

name: CI/CD Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  # Run tests in parallel
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x]
        test-type: [unit, integration, e2e]
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js \${{ matrix.node-version }}
        uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node-version }}
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run \${{ matrix.test-type }} tests
        run: npm run test:\${{ matrix.test-type }}
      
      - name: Upload coverage
        if: matrix.test-type == 'unit'
        uses: codecov/codecov-action@v3
  
  # Quality gates
  quality:
    runs-on: ubuntu-latest
    needs: test
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      
      - name: Type check
        run: npm run typecheck
        
      - name: Lint
        run: npm run lint
        
      - name: Security audit
        run: npm audit --audit-level=moderate
        
      - name: Check coverage threshold
        run: npm run test:coverage -- --coverage-threshold 80`;

const testAutomationCode = `// Test Automation Best Practices

// 1. Parallel Test Execution
// vitest.config.ts
export default defineConfig({
  test: {
    // Run tests in parallel
    threads: true,
    maxThreads: 4,
    minThreads: 1,
    
    // Isolate tests
    isolate: true,
    
    // Retry flaky tests
    retry: 2,
    
    // Test timeouts
    testTimeout: 10000,
    hookTimeout: 10000,
    
    // Coverage
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: ['**/*.test.ts', '**/mocks/**'],
    },
  },
});

// 2. Test Sharding for Large Suites
// Run in CI with multiple jobs
// Job 1: npm test -- --shard=1/4
// Job 2: npm test -- --shard=2/4
// Job 3: npm test -- --shard=3/4
// Job 4: npm test -- --shard=4/4

// 3. Flaky Test Detection
describe('with retry', () => {
  let attempts = 0;
  
  test('handles network flakiness', async () => {
    attempts++;
    // Simulates flaky behavior - passes on 2nd try
    if (attempts < 2) {
      throw new Error('Network timeout');
    }
    expect(true).toBe(true);
  }, { retry: 3 });
});

// 4. Test Tagging & Selective Runs
describe('feature: payments', () => {
  test.skip('slow integration test', () => {});
  test.todo('implement refund flow');
  
  // Run with: npm test -- --grep="critical"
  test('critical: process payment', () => {});
});`;

interface PipelineJob {
  name: string;
  status: 'pending' | 'running' | 'passed' | 'failed';
  duration?: number;
}

export default function Slide150({ isActive }: { isActive: boolean }) {
  const [jobs, setJobs] = useState<PipelineJob[]>([
    { name: 'Checkout', status: 'pending' },
    { name: 'Install', status: 'pending' },
    { name: 'Unit Tests', status: 'pending' },
    { name: 'Integration', status: 'pending' },
    { name: 'E2E Tests', status: 'pending' },
    { name: 'Type Check', status: 'pending' },
    { name: 'Lint', status: 'pending' },
    { name: 'Security', status: 'pending' },
    { name: 'Coverage', status: 'pending' },
    { name: 'Deploy', status: 'pending' },
  ]);
  const [currentJob, setCurrentJob] = useState(-1);

  useEffect(() => {
    if (!isActive) {
      setJobs(jobs.map(j => ({ ...j, status: 'pending', duration: undefined })));
      setCurrentJob(-1);
      return;
    }

    let jobIndex = 0;
    const durations = [2, 5, 12, 8, 15, 3, 4, 6, 2, 10];

    const interval = setInterval(() => {
      if (jobIndex < jobs.length) {
        setCurrentJob(jobIndex);
        setJobs(prev => {
          const updated = [...prev];
          updated[jobIndex].status = 'running';
          if (jobIndex > 0) {
            updated[jobIndex - 1].status = 'passed';
            updated[jobIndex - 1].duration = durations[jobIndex - 1];
          }
          return updated;
        });
        jobIndex++;
      } else {
        setJobs(prev => {
          const updated = [...prev];
          updated[updated.length - 1].status = 'passed';
          updated[updated.length - 1].duration = durations[durations.length - 1];
          return updated;
        });
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive]);

  const passedCount = jobs.filter(j => j.status === 'passed').length;
  const totalDuration = jobs.reduce((sum, j) => sum + (j.duration || 0), 0);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Automated Testing in CI/CD Pipelines">
        CI/CD Integration
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* CI Pipeline */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-green-400" />
            GitHub Actions Pipeline
          </h4>
          <CodeBlock code={ciPipelineCode} language="yaml" showLineNumbers={false} />
        </GlassCard>

        {/* Test Automation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-blue-400" />
            Test Automation Config
          </h4>
          <CodeBlock code={testAutomationCode} language="typescript" showLineNumbers={false} />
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
            {/* Pipeline Visualization */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-matrix-400" />
                Pipeline Execution
              </h5>

              <div className="flex flex-wrap gap-2">
                {jobs.map((job, i) => (
                  <motion.div
                    key={job.name}
                    className={`px-3 py-2 rounded-lg border relative ${
                      job.status === 'running'
                        ? 'border-blue-500 bg-blue-500/20'
                        : job.status === 'passed'
                        ? 'border-green-500 bg-green-500/10'
                        : job.status === 'failed'
                        ? 'border-red-500 bg-red-500/10'
                        : 'border-white/10 bg-white/5'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <div className="flex items-center gap-2">
                      {job.status === 'pending' && (
                        <Clock className="w-3 h-3 text-white/30" />
                      )}
                      {job.status === 'running' && (
                        <motion.div
                          className="w-3 h-3 rounded-full border-2 border-blue-400 border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                      {job.status === 'passed' && (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      )}
                      {job.status === 'failed' && (
                        <XCircle className="w-3 h-3 text-red-400" />
                      )}
                      <span className={`text-[11px] font-semibold ${
                        job.status === 'running' ? 'text-blue-400' :
                        job.status === 'passed' ? 'text-green-400' :
                        job.status === 'failed' ? 'text-red-400' :
                        'text-white/50'
                      }`}>
                        {job.name}
                      </span>
                    </div>
                    {job.duration && (
                      <div className="text-[9px] text-white/30 mt-0.5">
                        {job.duration}s
                      </div>
                    )}

                    {/* Connection line */}
                    {i < jobs.length - 1 && (
                      <motion.div
                        className="absolute -right-2 top-1/2 w-2 h-0.5 bg-white/20"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: job.status === 'passed' ? 1 : 0 }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-4 flex gap-6 justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{passedCount}/{jobs.length}</div>
                  <div className="text-[10px] text-white/40">Jobs Passed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-400">{totalDuration}s</div>
                  <div className="text-[10px] text-white/40">Total Duration</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-violet-400">
                    {passedCount === jobs.length ? '✓' : '...'}
                  </div>
                  <div className="text-[10px] text-white/40">
                    {passedCount === jobs.length ? 'Ready to Merge' : 'Running'}
                  </div>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-yellow-400" />
                CI/CD Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Run tests on every PR', icon: GitBranch },
                  { text: 'Parallelize test suites', icon: RefreshCw },
                  { text: 'Fail fast on errors', icon: XCircle },
                  { text: 'Cache dependencies', icon: Clock },
                  { text: 'Enforce coverage gates', icon: CheckCircle },
                  { text: 'Test multiple Node versions', icon: Layers },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.text}
                      className="flex items-center gap-2 p-2 rounded bg-white/5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className="w-3 h-3 text-violet-400" />
                      <span className="text-[10px] text-white/60">{item.text}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Pipeline Stages */}
              <div className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30">
                <div className="text-[10px] text-violet-400 font-semibold mb-2">
                  Pipeline Stages
                </div>
                <div className="flex items-center gap-1 text-[9px]">
                  {['Build', 'Test', 'Analyze', 'Deploy'].map((stage, i) => (
                    <div key={stage} className="flex items-center">
                      <span className="px-2 py-1 rounded bg-violet-500/20 text-violet-400">
                        {stage}
                      </span>
                      {i < 3 && <span className="text-white/30 mx-1">→</span>}
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-green-500/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-[10px] text-green-400 font-semibold">
                  🚀 Merge with Confidence
                </div>
                <div className="text-[9px] text-white/50">
                  Automated tests = Fearless deployments
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
