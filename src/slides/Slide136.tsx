import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, AlertTriangle, RefreshCw, Clock, Zap, TrendingUp } from 'lucide-react';

const circuitBreakerCode = `// Circuit Breaker Pattern

enum CircuitState {
  CLOSED = 'CLOSED',     // Normal operation
  OPEN = 'OPEN',         // Failing, reject requests
  HALF_OPEN = 'HALF_OPEN' // Testing recovery
}

class CircuitBreaker {
  private state = CircuitState.CLOSED;
  private failures = 0;
  private lastFailure: number = 0;
  private successCount = 0;
  
  constructor(
    private readonly options: {
      failureThreshold: number;    // Failures before opening
      resetTimeout: number;         // Time before half-open
      successThreshold: number;     // Successes to close
    }
  ) {}
  
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === CircuitState.OPEN) {
      // Check if we should try half-open
      if (Date.now() - this.lastFailure > this.options.resetTimeout) {
        this.state = CircuitState.HALF_OPEN;
        this.successCount = 0;
      } else {
        throw new CircuitOpenError('Circuit is OPEN');
      }
    }
    
    try {
      const result = await fn();
      this.onSuccess();
      return result;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }
  
  private onSuccess() {
    this.failures = 0;
    
    if (this.state === CircuitState.HALF_OPEN) {
      this.successCount++;
      if (this.successCount >= this.options.successThreshold) {
        this.state = CircuitState.CLOSED;
      }
    }
  }
  
  private onFailure() {
    this.failures++;
    this.lastFailure = Date.now();
    
    if (this.failures >= this.options.failureThreshold) {
      this.state = CircuitState.OPEN;
    }
  }
}

// Usage with decorators
class PaymentService {
  @CircuitBreaker({
    failureThreshold: 5,
    resetTimeout: 30000,
    successThreshold: 3,
  })
  async charge(amount: number): Promise<PaymentResult> {
    return this.paymentGateway.charge(amount);
  }
}`;

const resilienceCode = `// Resilience Patterns

// 1. Retry with Exponential Backoff
async function withRetry<T>(
  fn: () => Promise<T>,
  options: { maxAttempts: number; baseDelay: number }
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 1; attempt <= options.maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt < options.maxAttempts) {
        // Exponential backoff with jitter
        const delay = options.baseDelay * Math.pow(2, attempt - 1);
        const jitter = delay * 0.2 * Math.random();
        await sleep(delay + jitter);
      }
    }
  }
  
  throw lastError!;
}

// 2. Timeout Pattern
async function withTimeout<T>(
  fn: () => Promise<T>,
  timeoutMs: number
): Promise<T> {
  const timeoutPromise = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new TimeoutError()), timeoutMs);
  });
  
  return Promise.race([fn(), timeoutPromise]);
}

// 3. Bulkhead Pattern (Resource Isolation)
class Bulkhead {
  private activeRequests = 0;
  private queue: Array<() => void> = [];
  
  constructor(
    private readonly maxConcurrent: number,
    private readonly maxQueue: number
  ) {}
  
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.activeRequests >= this.maxConcurrent) {
      if (this.queue.length >= this.maxQueue) {
        throw new BulkheadFullError();
      }
      
      await new Promise<void>(resolve => this.queue.push(resolve));
    }
    
    this.activeRequests++;
    
    try {
      return await fn();
    } finally {
      this.activeRequests--;
      const next = this.queue.shift();
      if (next) next();
    }
  }
}

// 4. Fallback Pattern
async function withFallback<T>(
  primary: () => Promise<T>,
  fallback: () => Promise<T>
): Promise<T> {
  try {
    return await primary();
  } catch (error) {
    console.warn('Primary failed, using fallback:', error);
    return fallback();
  }
}

// Combining patterns
const resilientCall = compose(
  withCircuitBreaker(circuitBreaker),
  withRetry({ maxAttempts: 3, baseDelay: 1000 }),
  withTimeout(5000),
  withFallback(cachedValue)
);`;

export default function Slide136({ isActive }: { isActive: boolean }) {
  const [circuitState, setCircuitState] = useState<'closed' | 'open' | 'half-open'>('closed');
  const [failures, setFailures] = useState(0);
  const [requests, setRequests] = useState<Array<{ id: number; success: boolean }>>([]);
  const [successRate, setSuccessRate] = useState(100);

  useEffect(() => {
    if (!isActive) {
      setCircuitState('closed');
      setFailures(0);
      setRequests([]);
      setSuccessRate(100);
      return;
    }

    let requestId = 0;
    const interval = setInterval(() => {
      // Simulate requests with varying success rate
      const isSuccess = circuitState === 'open' ? false : Math.random() > 0.3;

      if (circuitState !== 'open') {
        setRequests(prev => [...prev.slice(-9), { id: requestId++, success: isSuccess }]);
      }

      if (!isSuccess && circuitState === 'closed') {
        setFailures(prev => {
          const newFailures = prev + 1;
          if (newFailures >= 5) {
            setCircuitState('open');
            setTimeout(() => {
              setCircuitState('half-open');
              setFailures(0);
            }, 3000);
          }
          return newFailures;
        });
      } else if (isSuccess && circuitState === 'half-open') {
        setCircuitState('closed');
        setFailures(0);
      }

      // Update success rate
      setSuccessRate(prev => {
        const newRate = isSuccess ? Math.min(100, prev + 5) : Math.max(0, prev - 15);
        return newRate;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, circuitState]);

  const stateColors = {
    closed: '#10b981',
    open: '#EF4444',
    'half-open': '#F59E0B',
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Circuit Breaker, Retry, Timeout & Bulkhead">
        Resilience Patterns
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Circuit Breaker */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            Circuit Breaker
          </h4>
          <CodeBlock code={circuitBreakerCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Resilience Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-blue-400" />
            Resilience Patterns
          </h4>
          <CodeBlock code={resilienceCode} language="typescript" showLineNumbers={false} />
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
            {/* Circuit Breaker State Machine */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-matrix-400" />
                Circuit Breaker State
              </h5>

              <svg width="100%" height="150" viewBox="0 0 200 150">
                {/* States */}
                {[
                  { state: 'closed', x: 30, y: 75, label: 'CLOSED' },
                  { state: 'open', x: 170, y: 75, label: 'OPEN' },
                  { state: 'half-open', x: 100, y: 130, label: 'HALF-OPEN' },
                ].map(({ state, x, y, label }) => (
                  <g key={state}>
                    <motion.circle
                      cx={x}
                      cy={y}
                      r={circuitState === state ? 28 : 25}
                      fill={`${stateColors[state as keyof typeof stateColors]}${circuitState === state ? '60' : '20'}`}
                      stroke={stateColors[state as keyof typeof stateColors]}
                      strokeWidth={circuitState === state ? 3 : 1}
                      animate={circuitState === state ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ duration: 0.5, repeat: circuitState === state ? Infinity : 0 }}
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      className="text-[9px] font-semibold"
                      fill={stateColors[state as keyof typeof stateColors]}
                    >
                      {label}
                    </text>
                  </g>
                ))}

                {/* Transitions */}
                <path d="M 55 60 Q 100 30 145 60" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" markerEnd="url(#arrowSmall)" />
                <text x="100" y="35" textAnchor="middle" className="text-[7px] fill-white/40">failures ≥ 5</text>

                <path d="M 145 90 Q 130 115 115 120" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" markerEnd="url(#arrowSmall)" />
                <text x="145" y="110" className="text-[7px] fill-white/40">timeout</text>

                <path d="M 85 120 Q 55 115 45 95" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" markerEnd="url(#arrowSmall)" />
                <text x="50" y="115" className="text-[7px] fill-white/40">success</text>

                <defs>
                  <marker id="arrowSmall" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="0 0, 6 3, 0 6" fill="rgba(255,255,255,0.3)" />
                  </marker>
                </defs>
              </svg>

              {/* Current state info */}
              <div
                className="mt-2 p-3 rounded-lg text-center"
                style={{ backgroundColor: `${stateColors[circuitState]}20` }}
              >
                <div className="text-xs font-bold" style={{ color: stateColors[circuitState] }}>
                  {circuitState.toUpperCase()}
                </div>
                <div className="text-[10px] text-white/50">
                  {circuitState === 'closed' && 'Normal operation'}
                  {circuitState === 'open' && 'Rejecting requests'}
                  {circuitState === 'half-open' && 'Testing recovery'}
                </div>
                <div className="text-[9px] text-white/30 mt-1">
                  Failures: {failures}/5
                </div>
              </div>
            </div>

            {/* Request visualization */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Request Stream
              </h5>

              <div className="flex flex-wrap gap-2 h-[100px] overflow-hidden">
                {requests.map((req, i) => (
                  <motion.div
                    key={req.id}
                    className={`w-8 h-8 rounded flex items-center justify-center text-sm font-bold ${
                      req.success ? 'bg-green-500/30 text-green-400' : 'bg-red-500/30 text-red-400'
                    }`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {req.success ? '✓' : '✗'}
                  </motion.div>
                ))}
              </div>

              {/* Success rate meter */}
              <div className="mt-4">
                <div className="flex justify-between text-[10px] text-white/50 mb-1">
                  <span>Success Rate</span>
                  <span>{Math.round(successRate)}%</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: successRate > 80 ? '#10b981' : successRate > 50 ? '#F59E0B' : '#EF4444',
                    }}
                    animate={{ width: `${successRate}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>

            {/* Pattern summary */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                Pattern Summary
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'Circuit Breaker', desc: 'Fail fast, prevent cascade', icon: Shield, color: '#10b981' },
                  { name: 'Retry', desc: 'Exponential backoff + jitter', icon: RefreshCw, color: '#3B82F6' },
                  { name: 'Timeout', desc: 'Bound response time', icon: Clock, color: '#F59E0B' },
                  { name: 'Bulkhead', desc: 'Isolate resources', icon: AlertTriangle, color: '#8B5CF6' },
                ].map((pattern, i) => {
                  const Icon = pattern.icon;
                  return (
                    <motion.div
                      key={pattern.name}
                      className="p-2 rounded-lg bg-white/5 flex items-center gap-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className="w-4 h-4" style={{ color: pattern.color }} />
                      <div>
                        <div className="text-[10px] font-semibold" style={{ color: pattern.color }}>
                          {pattern.name}
                        </div>
                        <div className="text-[9px] text-white/40">{pattern.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
