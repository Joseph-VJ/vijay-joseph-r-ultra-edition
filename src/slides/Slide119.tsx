import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, Zap, Shield, Cloud, Database, Server } from 'lucide-react';

const serviceMeshCode = `# Istio Service Mesh Configuration

# Virtual Service - Traffic routing
apiVersion: networking.istio.io/v1beta1
kind: VirtualService
metadata:
  name: api-routing
spec:
  hosts:
    - api.example.com
  http:
    # Canary routing
    - match:
        - headers:
            x-canary:
              exact: "true"
      route:
        - destination:
            host: api
            subset: canary
          weight: 100
    
    # A/B testing
    - match:
        - headers:
            x-user-tier:
              exact: "premium"
      route:
        - destination:
            host: api-premium
    
    # Default routing with weights
    - route:
        - destination:
            host: api
            subset: stable
          weight: 90
        - destination:
            host: api
            subset: canary
          weight: 10
      
      # Retry policy
      retries:
        attempts: 3
        perTryTimeout: 2s
        retryOn: 5xx,connect-failure
      
      # Timeout
      timeout: 10s

# Destination Rule - Load balancing
---
apiVersion: networking.istio.io/v1beta1
kind: DestinationRule
metadata:
  name: api-destination
spec:
  host: api
  trafficPolicy:
    connectionPool:
      tcp:
        maxConnections: 100
      http:
        h2UpgradePolicy: UPGRADE
        http1MaxPendingRequests: 100
        http2MaxRequests: 1000
    
    loadBalancer:
      simple: LEAST_REQUEST
    
    outlierDetection:
      consecutive5xxErrors: 5
      interval: 10s
      baseEjectionTime: 30s
      maxEjectionPercent: 50
  
  subsets:
    - name: stable
      labels:
        version: stable
    - name: canary
      labels:
        version: canary`;

const circuitBreakerCode = `// Circuit Breaker Pattern Implementation

type CircuitState = 'CLOSED' | 'OPEN' | 'HALF_OPEN';

class CircuitBreaker {
  private state: CircuitState = 'CLOSED';
  private failures = 0;
  private successes = 0;
  private lastFailureTime = 0;
  
  constructor(
    private readonly threshold = 5,
    private readonly timeout = 30000,
    private readonly halfOpenRequests = 3
  ) {}
  
  async execute<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === 'OPEN') {
      if (Date.now() - this.lastFailureTime > this.timeout) {
        this.state = 'HALF_OPEN';
        this.successes = 0;
      } else {
        throw new Error('Circuit breaker is OPEN');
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
  
  private onSuccess(): void {
    this.failures = 0;
    if (this.state === 'HALF_OPEN') {
      this.successes++;
      if (this.successes >= this.halfOpenRequests) {
        this.state = 'CLOSED';
      }
    }
  }
  
  private onFailure(): void {
    this.failures++;
    this.lastFailureTime = Date.now();
    
    if (this.failures >= this.threshold) {
      this.state = 'OPEN';
    }
  }
  
  getState(): CircuitState {
    return this.state;
  }
}

// Usage with retry
const circuitBreaker = new CircuitBreaker(5, 30000, 3);

async function callService() {
  return circuitBreaker.execute(async () => {
    const response = await fetch('https://api.example.com/data');
    if (!response.ok) throw new Error('Service error');
    return response.json();
  });
}`;

const resiliencePatternsCode = `// Resilience Patterns

// 1. Bulkhead Pattern - Isolate failures
import pLimit from 'p-limit';

const apiLimiter = pLimit(10);    // Max 10 concurrent API calls
const dbLimiter = pLimit(5);      // Max 5 concurrent DB queries
const cacheLimiter = pLimit(20);  // Max 20 concurrent cache ops

async function fetchWithBulkhead(userId: string) {
  // Each pool isolated from others
  const [userData, orders, preferences] = await Promise.all([
    apiLimiter(() => fetchUser(userId)),
    dbLimiter(() => queryOrders(userId)),
    cacheLimiter(() => getCachedPrefs(userId)),
  ]);
  return { userData, orders, preferences };
}

// 2. Timeout Pattern
async function withTimeout<T>(
  promise: Promise<T>,
  ms: number
): Promise<T> {
  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Timeout')), ms)
  );
  return Promise.race([promise, timeout]);
}

// 3. Retry with Exponential Backoff
async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  for (let i = 0; i <= maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      if (i === maxRetries) throw error;
      const delay = baseDelay * Math.pow(2, i) + Math.random() * 1000;
      await new Promise(r => setTimeout(r, delay));
    }
  }
  throw new Error('Unreachable');
}

// 4. Fallback Pattern
async function withFallback<T>(
  primary: () => Promise<T>,
  fallback: () => Promise<T>
): Promise<T> {
  try {
    return await primary();
  } catch {
    return await fallback();
  }
}

// Combined resilient call
const data = await withFallback(
  () => withTimeout(
    retryWithBackoff(() => circuitBreaker.execute(callService)),
    5000
  ),
  () => getCachedData()
);`;

export default function Slide119({ isActive }: { isActive: boolean }) {
  const [circuitState, setCircuitState] = useState<'CLOSED' | 'OPEN' | 'HALF_OPEN'>('CLOSED');
  const [failures, setFailures] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCircuitState('CLOSED');
      setFailures(0);
      return;
    }

    const interval = setInterval(() => {
      setFailures(prev => {
        if (circuitState === 'OPEN') {
          setTimeout(() => setCircuitState('HALF_OPEN'), 2000);
          return 0;
        }
        if (circuitState === 'HALF_OPEN') {
          if (Math.random() > 0.3) {
            setCircuitState('CLOSED');
            return 0;
          }
        }
        const newFailures = prev + (Math.random() > 0.7 ? 1 : 0);
        if (newFailures >= 5) {
          setCircuitState('OPEN');
          return 0;
        }
        return newFailures;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, circuitState]);

  const stateColors = {
    CLOSED: '#10b981',
    OPEN: '#ef4444',
    HALF_OPEN: '#f59e0b',
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Istio, Circuit Breakers & Resilience"
      >
        Service Mesh & Patterns
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Service Mesh */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-blue-400" />
            Istio Service Mesh
          </h4>
          <CodeBlock 
            code={serviceMeshCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Circuit Breaker */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Circuit Breaker
          </h4>
          <CodeBlock 
            code={circuitBreakerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Resilience Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            Resilience Patterns
          </h4>
          <CodeBlock 
            code={resiliencePatternsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Circuit Breaker Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Circuit breaker state machine */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-neon-pink-400" />
                Circuit Breaker State Machine
              </h4>

              <svg width="100%" height="180" viewBox="0 0 400 180">
                {/* States */}
                {[
                  { name: 'CLOSED', x: 80, y: 90, desc: 'Normal operation' },
                  { name: 'OPEN', x: 320, y: 90, desc: 'Rejecting requests' },
                  { name: 'HALF_OPEN', x: 200, y: 160, desc: 'Testing recovery' },
                ].map(state => {
                  const isActive = state.name === circuitState;
                  const color = stateColors[state.name as keyof typeof stateColors];
                  
                  return (
                    <g key={state.name}>
                      <motion.circle
                        cx={state.x}
                        cy={state.y}
                        r={isActive ? 35 : 30}
                        fill={`${color}${isActive ? '40' : '20'}`}
                        stroke={color}
                        strokeWidth={isActive ? 3 : 1}
                        animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                        transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
                      />
                      <text 
                        x={state.x} 
                        y={state.y} 
                        textAnchor="middle" 
                        className="text-[10px] font-bold"
                        fill={color}
                      >
                        {state.name}
                      </text>
                      <text 
                        x={state.x} 
                        y={state.y + 12} 
                        textAnchor="middle" 
                        className="text-[8px] fill-white/40"
                      >
                        {state.desc}
                      </text>
                    </g>
                  );
                })}

                {/* Transitions */}
                <path
                  d="M 115 90 C 180 50 240 50 285 90"
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.5)"
                  strokeWidth="2"
                  markerEnd="url(#arrowRed)"
                />
                <text x="200" y="45" textAnchor="middle" className="text-[8px] fill-red-400">failures ≥ threshold</text>

                <path
                  d="M 285 115 C 260 150 240 160 230 160"
                  fill="none"
                  stroke="rgba(245, 158, 11, 0.5)"
                  strokeWidth="2"
                  markerEnd="url(#arrowYellow)"
                />
                <text x="280" y="145" textAnchor="middle" className="text-[8px] fill-yellow-400">timeout</text>

                <path
                  d="M 170 160 C 140 160 120 130 110 115"
                  fill="none"
                  stroke="rgba(16, 185, 129, 0.5)"
                  strokeWidth="2"
                  markerEnd="url(#arrowGreen)"
                />
                <text x="120" y="145" textAnchor="middle" className="text-[8px] fill-green-400">success</text>

                <path
                  d="M 215 135 C 250 120 280 120 300 115"
                  fill="none"
                  stroke="rgba(239, 68, 68, 0.5)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  markerEnd="url(#arrowRed)"
                />
                <text x="260" y="115" textAnchor="middle" className="text-[8px] fill-red-400">failure</text>

                <defs>
                  <marker id="arrowRed" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(239, 68, 68, 0.7)" />
                  </marker>
                  <marker id="arrowYellow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(245, 158, 11, 0.7)" />
                  </marker>
                  <marker id="arrowGreen" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(16, 185, 129, 0.7)" />
                  </marker>
                </defs>
              </svg>

              <div className="flex items-center justify-center gap-4 mt-2">
                <div className="text-xs">
                  <span className="text-white/60">Current State: </span>
                  <span className="font-bold" style={{ color: stateColors[circuitState] }}>
                    {circuitState}
                  </span>
                </div>
                <div className="text-xs">
                  <span className="text-white/60">Failures: </span>
                  <span className="font-bold text-red-400">{failures}/5</span>
                </div>
              </div>
            </div>

            {/* Resilience patterns overview */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                Resilience Patterns
              </h4>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'Circuit Breaker', desc: 'Fail fast, prevent cascade', icon: Zap },
                  { name: 'Bulkhead', desc: 'Isolate failure domains', icon: Server },
                  { name: 'Retry', desc: 'Exponential backoff', icon: Cloud },
                  { name: 'Timeout', desc: 'Bound wait time', icon: Zap },
                  { name: 'Fallback', desc: 'Graceful degradation', icon: Database },
                  { name: 'Rate Limit', desc: 'Protect from overload', icon: Shield },
                ].map((pattern, i) => {
                  const Icon = pattern.icon;
                  return (
                    <motion.div
                      key={pattern.name}
                      className="p-3 rounded-lg bg-white/5 flex items-start gap-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className="w-4 h-4 text-primary-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-semibold">{pattern.name}</div>
                        <div className="text-[10px] text-white/50">{pattern.desc}</div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Service mesh features */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'mTLS', desc: 'Auto encryption' },
              { label: 'Traffic Split', desc: 'Canary/A-B' },
              { label: 'Observability', desc: 'Built-in tracing' },
              { label: 'Rate Limiting', desc: 'Per-service' },
              { label: 'Fault Injection', desc: 'Chaos testing' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-blue-400">{item.label}</div>
                <div className="text-[9px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
