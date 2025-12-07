import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Workflow, GitBranch, CheckCircle, Play, Clock, AlertTriangle, Cpu, Layers } from 'lucide-react';

const ciTestingCode = `// CI/CD Testing Integration - GitHub Actions

name: Testing Pipeline
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run test:unit -- --coverage
      
      - uses: codecov/codecov-action@v3
        with:
          token: \${{ secrets.CODECOV_TOKEN }}

  integration-tests:
    runs-on: ubuntu-latest
    needs: unit-tests
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: test
        ports:
          - 5432:5432
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm run test:integration
        env:
          DATABASE_URL: postgresql://postgres:test@localhost:5432

  e2e-tests:
    runs-on: ubuntu-latest
    needs: integration-tests
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - name: Install Playwright
        run: npx playwright install --with-deps
      - run: npm run test:e2e
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/`;

const parallelTestingCode = `// Parallel Test Execution Strategies

// Jest - Parallel workers
// jest.config.js
module.exports = {
  maxWorkers: '50%',           // Use 50% of CPU cores
  workerIdleMemoryLimit: '512MB',
  
  // Test sharding for CI
  testPathPattern: process.env.TEST_SHARD,
  
  // Custom test sequencer for optimal ordering
  testSequencer: './custom-sequencer.js',
};

// Custom Test Sequencer - Run slow tests first
class CustomSequencer extends Sequencer {
  sort(tests) {
    // Cache test duration from previous runs
    const durations = readCache();
    
    return tests.sort((a, b) => {
      const durationA = durations[a.path] || 0;
      const durationB = durations[b.path] || 0;
      return durationB - durationA; // Longest first
    });
  }
}

// GitHub Actions - Matrix strategy for sharding
jobs:
  test:
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - run: npm test -- --shard=\${{ matrix.shard }}/4

// Playwright - Built-in sharding
npx playwright test --shard=1/4  # Run 1st quarter
npx playwright test --shard=2/4  # Run 2nd quarter

// Cypress - Parallel on CI
cypress run --parallel --record --key \$KEY`;

interface PipelineStage {
  name: string;
  tests: number;
  status: 'pending' | 'running' | 'passed' | 'failed';
  duration?: number;
  parallel?: number;
}

export default function Slide154({ isActive }: { isActive: boolean }) {
  const [stages, setStages] = useState<PipelineStage[]>([
    { name: 'Unit Tests', tests: 342, status: 'pending', parallel: 4 },
    { name: 'Integration', tests: 87, status: 'pending', parallel: 2 },
    { name: 'E2E Tests', tests: 45, status: 'pending', parallel: 4 },
    { name: 'Performance', tests: 12, status: 'pending', parallel: 1 },
  ]);
  const [currentStage, setCurrentStage] = useState(-1);
  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setStages(s => s.map(stage => ({ ...stage, status: 'pending' as const, duration: undefined })));
      setCurrentStage(-1);
      setTotalTime(0);
      return;
    }

    const durations = [8, 15, 25, 10];
    let stage = 0;
    
    const interval = setInterval(() => {
      if (stage < stages.length) {
        setCurrentStage(stage);
        setStages(prev => {
          const updated = [...prev];
          updated[stage].status = 'running';
          return updated;
        });

        setTimeout(() => {
          setStages(prev => {
            const updated = [...prev];
            updated[stage].status = 'passed';
            updated[stage].duration = durations[stage];
            return updated;
          });
          setTotalTime(t => t + durations[stage]);
          stage++;
        }, 600);
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, stages.length]);

  const totalTests = stages.reduce((sum, s) => sum + s.tests, 0);
  const passedStages = stages.filter(s => s.status === 'passed').length;

  return (
    <SlideLayout>
      <SlideTitle subtitle="CI Integration, Parallelization & Test Optimization">
        Test Automation Strategies
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* CI Integration */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Workflow className="w-4 h-4 text-blue-400" />
            CI/CD Testing Pipeline
          </h4>
          <CodeBlock code={ciTestingCode} language="yaml" showLineNumbers={false} />
        </GlassCard>

        {/* Parallel Testing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-violet-400" />
            Parallel Test Execution
          </h4>
          <CodeBlock code={parallelTestingCode} language="javascript" showLineNumbers={false} />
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
              <h5 className="text-xs font-semibold mb-4 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-matrix-400" />
                Test Pipeline Execution
              </h5>

              {/* Pipeline stages */}
              <div className="space-y-3">
                {stages.map((stage, i) => (
                  <motion.div
                    key={stage.name}
                    className={`rounded-lg p-3 ${
                      stage.status === 'running'
                        ? 'bg-blue-500/20 border border-blue-500/30'
                        : stage.status === 'passed'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : stage.status === 'failed'
                        ? 'bg-red-500/10 border border-red-500/30'
                        : 'bg-white/5 border border-white/10'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        {stage.status === 'pending' && (
                          <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                            <Clock className="w-3 h-3 text-white/40" />
                          </div>
                        )}
                        {stage.status === 'running' && (
                          <motion.div
                            className="w-6 h-6 rounded-full bg-blue-500/30 flex items-center justify-center"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Play className="w-3 h-3 text-blue-400" />
                          </motion.div>
                        )}
                        {stage.status === 'passed' && (
                          <div className="w-6 h-6 rounded-full bg-green-500/30 flex items-center justify-center">
                            <CheckCircle className="w-3 h-3 text-green-400" />
                          </div>
                        )}
                        {stage.status === 'failed' && (
                          <div className="w-6 h-6 rounded-full bg-red-500/30 flex items-center justify-center">
                            <AlertTriangle className="w-3 h-3 text-red-400" />
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-semibold text-white/90">{stage.name}</div>
                          <div className="text-[10px] text-white/40">
                            {stage.tests} tests • {stage.parallel} workers
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        {/* Parallel workers visualization */}
                        <div className="flex gap-1">
                          {Array.from({ length: stage.parallel || 1 }).map((_, wi) => (
                            <motion.div
                              key={wi}
                              className={`w-4 h-6 rounded ${
                                stage.status === 'running'
                                  ? 'bg-blue-500'
                                  : stage.status === 'passed'
                                  ? 'bg-green-500'
                                  : 'bg-white/20'
                              }`}
                              animate={stage.status === 'running' ? {
                                opacity: [0.5, 1, 0.5],
                              } : {}}
                              transition={{
                                duration: 0.5,
                                delay: wi * 0.1,
                                repeat: Infinity,
                              }}
                            />
                          ))}
                        </div>

                        {stage.duration !== undefined && (
                          <div className="text-sm text-white/60">
                            {stage.duration}s
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Progress bar */}
                    {stage.status === 'running' && (
                      <motion.div
                        className="h-1 bg-white/10 rounded-full overflow-hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <motion.div
                          className="h-full bg-blue-500"
                          initial={{ width: '0%' }}
                          animate={{ width: '100%' }}
                          transition={{ duration: 0.6 }}
                        />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <motion.div
                className="mt-4 flex justify-between items-center p-3 rounded-lg bg-gradient-to-r from-violet-500/10 to-matrix-500/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex gap-6">
                  <div className="text-center">
                    <div className="text-lg font-bold text-white">{totalTests}</div>
                    <div className="text-[10px] text-white/40">Total Tests</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-400">{passedStages}/{stages.length}</div>
                    <div className="text-[10px] text-white/40">Stages Passed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-400">{totalTime}s</div>
                    <div className="text-[10px] text-white/40">Total Time</div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-[10px] text-white/40">Without Parallelization</div>
                  <div className="text-sm text-white/60 line-through">~3.5 minutes</div>
                  <div className="text-[10px] text-matrix-400">
                    ⚡ 3.6x faster with parallel execution
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Optimization Tips */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-orange-400" />
                Test Optimization Strategies
              </h5>

              <div className="space-y-2">
                {[
                  { title: 'Run Tests in Parallel', desc: 'Use multiple workers/shards', icon: '⚡' },
                  { title: 'Test Caching', desc: 'Skip unchanged test files', icon: '💾' },
                  { title: 'Smart Ordering', desc: 'Run slow tests first', icon: '📊' },
                  { title: 'Selective Testing', desc: 'Only run affected tests', icon: '🎯' },
                  { title: 'Fail Fast', desc: 'Stop on first failure in PR', icon: '🛑' },
                  { title: 'Test Splitting', desc: 'Distribute across CI nodes', icon: '🔀' },
                ].map((tip, i) => (
                  <motion.div
                    key={tip.title}
                    className="p-2 rounded bg-white/5 flex items-start gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-sm">{tip.icon}</span>
                    <div>
                      <div className="text-[10px] font-semibold text-white/80">{tip.title}</div>
                      <div className="text-[9px] text-white/40">{tip.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-4 p-3 rounded-lg bg-gradient-to-br from-blue-500/10 to-violet-500/10 border border-blue-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-blue-400 font-semibold mb-1">
                  💡 Pro Tip: Test Impact Analysis
                </div>
                <div className="text-[9px] text-white/50">
                  Use tools like Jest's --changedSince or nx affected 
                  to only run tests affected by code changes
                </div>
              </motion.div>

              <motion.div
                className="mt-2 p-2 rounded bg-matrix-500/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-[10px] text-matrix-400">
                  🎯 Goal: {"<"}10min CI for fast feedback
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
