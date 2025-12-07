import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Target, TrendingUp, AlertTriangle, CheckCircle, XCircle, BarChart3 } from 'lucide-react';

const coverageCode = `// Test Coverage Configuration

// jest.config.js
module.exports = {
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  
  // Coverage thresholds - fail if below
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
    // Per-file thresholds
    './src/critical/**/*.ts': {
      branches: 100,
      functions: 100,
      lines: 100,
    },
  },
  
  // What to collect coverage from
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.test.{ts,tsx}',
    '!src/**/__mocks__/**',
    '!src/index.ts',
  ],
};

// NYC (Istanbul) for Node.js
// package.json
{
  "nyc": {
    "check-coverage": true,
    "lines": 80,
    "branches": 80,
    "functions": 80,
    "statements": 80,
    "include": ["src/**/*.js"],
    "exclude": ["**/*.test.js", "**/__tests__/**"],
    "reporter": ["text", "html", "lcov"]
  }
}`;

const coverageTypesCode = `// Understanding Coverage Types

/**
 * 1. LINE COVERAGE
 * Measures which lines were executed
 */
function divide(a: number, b: number): number {
  if (b === 0) {                // Line covered
    throw new Error('Divide by zero');  // Not covered!
  }
  return a / b;                 // Line covered
}
// Test: divide(10, 2) → Line coverage: 66% (2/3 lines)


/**
 * 2. BRANCH COVERAGE
 * Measures which decision paths were taken
 */
function getGrade(score: number): string {
  if (score >= 90) {      // Branch 1: true/false
    return 'A';
  } else if (score >= 80) { // Branch 2: true/false
    return 'B';
  } else {
    return 'C';
  }
}
// Test: getGrade(95), getGrade(75)
// Branch coverage: 50% (only tested >=90 true, <80)


/**
 * 3. FUNCTION COVERAGE
 * Measures which functions were called
 */
class Calculator {
  add(a: number, b: number) { return a + b; }     // Covered
  subtract(a: number, b: number) { return a - b; } // Not covered
  multiply(a: number, b: number) { return a * b; } // Not covered
}
// Test: calc.add(1, 2)
// Function coverage: 33% (1/3 functions)


/**
 * 4. STATEMENT COVERAGE
 * Measures which statements were executed
 */
const result = items
  .filter(i => i.active)      // Statement 1
  .map(i => i.value)          // Statement 2  
  .reduce((a, b) => a + b, 0);// Statement 3
// All statements covered with one test`;

interface CoverageMetric {
  name: string;
  value: number;
  threshold: number;
  color: string;
}

export default function Slide147({ isActive }: { isActive: boolean }) {
  const [metrics, setMetrics] = useState<CoverageMetric[]>([
    { name: 'Lines', value: 0, threshold: 80, color: '#10b981' },
    { name: 'Branches', value: 0, threshold: 80, color: '#3B82F6' },
    { name: 'Functions', value: 0, threshold: 80, color: '#8B5CF6' },
    { name: 'Statements', value: 0, threshold: 80, color: '#F59E0B' },
  ]);

  useEffect(() => {
    if (!isActive) {
      setMetrics(m => m.map(metric => ({ ...metric, value: 0 })));
      return;
    }

    // Animate coverage values
    const targets = [87, 72, 91, 85];
    let frame = 0;
    const maxFrames = 60;

    const interval = setInterval(() => {
      if (frame < maxFrames) {
        setMetrics(prev =>
          prev.map((metric, i) => ({
            ...metric,
            value: Math.min(targets[i], (targets[i] * frame) / maxFrames),
          }))
        );
        frame++;
      } else {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Measuring Test Effectiveness">
        Test Coverage
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Coverage Config */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-green-400" />
            Coverage Configuration
          </h4>
          <CodeBlock code={coverageCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Coverage Types */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-blue-400" />
            Coverage Types Explained
          </h4>
          <CodeBlock code={coverageTypesCode} language="typescript" showLineNumbers={false} />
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
            {/* Coverage Gauges */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-matrix-400" />
                Coverage Report
              </h5>

              <div className="grid grid-cols-4 gap-4">
                {metrics.map((metric, i) => {
                  const passing = metric.value >= metric.threshold;
                  const circumference = 2 * Math.PI * 40;
                  const offset = circumference - (metric.value / 100) * circumference;

                  return (
                    <motion.div
                      key={metric.name}
                      className="text-center"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <svg width="100" height="100" viewBox="0 0 100 100">
                        {/* Background circle */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="8"
                        />

                        {/* Threshold marker */}
                        <circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth="8"
                          strokeDasharray={`${(metric.threshold / 100) * circumference} ${circumference}`}
                          strokeDashoffset={circumference * 0.25}
                          transform="rotate(-90 50 50)"
                        />

                        {/* Progress circle */}
                        <motion.circle
                          cx="50"
                          cy="50"
                          r="40"
                          fill="none"
                          stroke={passing ? metric.color : '#EF4444'}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          transform="rotate(-90 50 50)"
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset: offset }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                        />

                        {/* Percentage text */}
                        <text
                          x="50"
                          y="45"
                          textAnchor="middle"
                          className="text-lg font-bold"
                          fill={passing ? metric.color : '#EF4444'}
                        >
                          {Math.round(metric.value)}%
                        </text>
                        <text
                          x="50"
                          y="60"
                          textAnchor="middle"
                          className="text-[8px]"
                          fill="rgba(255,255,255,0.4)"
                        >
                          /{metric.threshold}% min
                        </text>

                        {/* Status icon */}
                        {metric.value > 0 && (
                          <g transform="translate(70, 70)">
                            <circle
                              r="10"
                              fill={passing ? '#10b98130' : '#EF444430'}
                              stroke={passing ? '#10b981' : '#EF4444'}
                              strokeWidth="1"
                            />
                            {passing ? (
                              <text x="0" y="4" textAnchor="middle" className="text-[10px] fill-green-400">✓</text>
                            ) : (
                              <text x="0" y="4" textAnchor="middle" className="text-[10px] fill-red-400">✗</text>
                            )}
                          </g>
                        )}
                      </svg>

                      <div className="text-[11px] font-semibold" style={{ color: metric.color }}>
                        {metric.name}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* File coverage table */}
              <div className="mt-4 text-[10px]">
                <div className="grid grid-cols-5 gap-2 p-2 bg-white/5 rounded-t font-semibold text-white/60">
                  <span className="col-span-2">File</span>
                  <span>Lines</span>
                  <span>Branch</span>
                  <span>Funcs</span>
                </div>
                {[
                  { file: 'src/services/user.ts', lines: 92, branch: 85, funcs: 100 },
                  { file: 'src/services/order.ts', lines: 78, branch: 65, funcs: 88 },
                  { file: 'src/utils/validate.ts', lines: 100, branch: 100, funcs: 100 },
                  { file: 'src/api/handlers.ts', lines: 85, branch: 72, funcs: 90 },
                ].map((file, i) => (
                  <motion.div
                    key={file.file}
                    className="grid grid-cols-5 gap-2 p-2 border-b border-white/5"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                  >
                    <span className="col-span-2 text-white/70 font-mono">{file.file}</span>
                    <span className={file.lines >= 80 ? 'text-green-400' : 'text-red-400'}>{file.lines}%</span>
                    <span className={file.branch >= 80 ? 'text-green-400' : 'text-red-400'}>{file.branch}%</span>
                    <span className={file.funcs >= 80 ? 'text-green-400' : 'text-red-400'}>{file.funcs}%</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Coverage Insights */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Coverage Insights
              </h5>

              <div className="space-y-2">
                <div className="p-2 rounded bg-green-500/10 border border-green-500/30">
                  <div className="flex items-center gap-2 text-[10px] text-green-400 font-semibold mb-1">
                    <CheckCircle className="w-3 h-3" />
                    Good Coverage ≠ Good Tests
                  </div>
                  <div className="text-[9px] text-white/50">
                    100% coverage doesn't mean bug-free code. Quality &gt; Quantity.
                  </div>
                </div>

                <div className="p-2 rounded bg-red-500/10 border border-red-500/30">
                  <div className="flex items-center gap-2 text-[10px] text-red-400 font-semibold mb-1">
                    <XCircle className="w-3 h-3" />
                    Coverage Pitfalls
                  </div>
                  <ul className="text-[9px] text-white/50 space-y-1">
                    <li>• Tests without assertions</li>
                    <li>• Happy path only</li>
                    <li>• Ignoring edge cases</li>
                    <li>• Testing implementation</li>
                  </ul>
                </div>

                <div className="p-2 rounded bg-blue-500/10 border border-blue-500/30">
                  <div className="flex items-center gap-2 text-[10px] text-blue-400 font-semibold mb-1">
                    <Target className="w-3 h-3" />
                    Recommended Targets
                  </div>
                  <ul className="text-[9px] text-white/50 space-y-1">
                    <li>• Overall: 80%+</li>
                    <li>• Critical paths: 100%</li>
                    <li>• New code: 90%+</li>
                    <li>• Focus on branches!</li>
                  </ul>
                </div>

                <motion.div
                  className="p-2 rounded bg-violet-500/10 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <div className="text-[10px] text-violet-400 font-semibold">
                    💡 Pro Tip
                  </div>
                  <div className="text-[9px] text-white/50">
                    Use mutation testing to validate test quality
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
