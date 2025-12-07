import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Activity, Gauge, AlertTriangle, Droplets, TrendingUp, ArrowDown } from 'lucide-react';

const backpressureCode = `// Backpressure Implementation

// 1. Reactive Streams with Backpressure
class BackpressureStream<T> {
  private buffer: T[] = [];
  private subscribers = new Map<string, Subscriber<T>>();
  
  constructor(
    private readonly options: {
      highWaterMark: number;     // When to slow down
      lowWaterMark: number;      // When to resume
      strategy: 'drop' | 'buffer' | 'block';
    }
  ) {}
  
  async push(item: T): Promise<boolean> {
    if (this.buffer.length >= this.options.highWaterMark) {
      switch (this.options.strategy) {
        case 'drop':
          console.warn('Buffer full, dropping item');
          return false;
          
        case 'buffer':
          // Continue buffering (risky!)
          break;
          
        case 'block':
          // Wait until buffer drains
          await this.waitForDrain();
          break;
      }
    }
    
    this.buffer.push(item);
    this.notifySubscribers();
    return true;
  }
  
  private async waitForDrain(): Promise<void> {
    return new Promise(resolve => {
      const check = setInterval(() => {
        if (this.buffer.length <= this.options.lowWaterMark) {
          clearInterval(check);
          resolve();
        }
      }, 10);
    });
  }
  
  subscribe(id: string, subscriber: Subscriber<T>): void {
    this.subscribers.set(id, subscriber);
  }
  
  // Consumer requests items (pull-based)
  request(subscriberId: string, count: number): T[] {
    const items = this.buffer.splice(0, count);
    
    if (this.buffer.length <= this.options.lowWaterMark) {
      this.emit('drain');  // Signal producer to resume
    }
    
    return items;
  }
}

// Usage with RxJS
const source$ = interval(10).pipe(  // Fast producer
  // Apply backpressure strategies
  bufferTime(100),                   // Batch items
  filter(items => items.length > 0),
  mergeMap(items => 
    from(processItems(items)),       // Slow consumer
    1                                // Concurrency limit
  ),
);`;

const flowControlCode = `// Flow Control Patterns

// 1. Token Bucket Rate Limiter
class TokenBucket {
  private tokens: number;
  private lastRefill: number = Date.now();
  
  constructor(
    private readonly capacity: number,
    private readonly refillRate: number, // tokens per second
  ) {
    this.tokens = capacity;
  }
  
  async acquire(tokens = 1): Promise<boolean> {
    this.refill();
    
    if (this.tokens >= tokens) {
      this.tokens -= tokens;
      return true;
    }
    
    return false;
  }
  
  private refill(): void {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(
      this.capacity,
      this.tokens + elapsed * this.refillRate
    );
    this.lastRefill = now;
  }
}

// 2. Leaky Bucket (Constant Output Rate)
class LeakyBucket {
  private queue: Request[] = [];
  private processing = false;
  
  constructor(
    private readonly capacity: number,
    private readonly leakRate: number, // requests per second
  ) {
    this.startLeaking();
  }
  
  add(request: Request): boolean {
    if (this.queue.length >= this.capacity) {
      return false; // Overflow
    }
    this.queue.push(request);
    return true;
  }
  
  private startLeaking(): void {
    setInterval(() => {
      const request = this.queue.shift();
      if (request) {
        this.processRequest(request);
      }
    }, 1000 / this.leakRate);
  }
}

// 3. Windowed Rate Limiter
class SlidingWindowLimiter {
  private timestamps: number[] = [];
  
  constructor(
    private readonly windowMs: number,
    private readonly maxRequests: number,
  ) {}
  
  tryAcquire(): boolean {
    const now = Date.now();
    const windowStart = now - this.windowMs;
    
    // Remove old timestamps
    this.timestamps = this.timestamps.filter(t => t > windowStart);
    
    if (this.timestamps.length < this.maxRequests) {
      this.timestamps.push(now);
      return true;
    }
    
    return false;
  }
}`;

export default function Slide139({ isActive }: { isActive: boolean }) {
  const [producerRate, setProducerRate] = useState(50);
  const [consumerRate, setConsumerRate] = useState(30);
  const [bufferLevel, setBufferLevel] = useState(0);
  const [droppedItems, setDroppedItems] = useState(0);
  const [processedItems, setProcessedItems] = useState(0);
  const [isBackpressureActive, setIsBackpressureActive] = useState(false);

  const BUFFER_MAX = 100;
  const HIGH_WATER_MARK = 80;
  const LOW_WATER_MARK = 20;

  useEffect(() => {
    if (!isActive) {
      setBufferLevel(0);
      setDroppedItems(0);
      setProcessedItems(0);
      setIsBackpressureActive(false);
      return;
    }

    const interval = setInterval(() => {
      setBufferLevel(prev => {
        const incoming = producerRate / 10;
        const outgoing = consumerRate / 10;
        
        // Check backpressure
        if (prev >= HIGH_WATER_MARK && !isBackpressureActive) {
          setIsBackpressureActive(true);
        } else if (prev <= LOW_WATER_MARK && isBackpressureActive) {
          setIsBackpressureActive(false);
        }

        // Calculate new level
        let newLevel = prev + (isBackpressureActive ? incoming * 0.5 : incoming) - outgoing;
        
        // Handle overflow
        if (newLevel > BUFFER_MAX) {
          setDroppedItems(d => d + (newLevel - BUFFER_MAX));
          newLevel = BUFFER_MAX;
        }
        
        if (newLevel < 0) {
          newLevel = 0;
        }
        
        // Track processed
        if (prev > newLevel) {
          setProcessedItems(p => p + (prev - newLevel));
        }
        
        return newLevel;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, producerRate, consumerRate, isBackpressureActive]);

  const getBufferColor = () => {
    if (bufferLevel >= HIGH_WATER_MARK) return '#EF4444';
    if (bufferLevel >= 50) return '#F59E0B';
    return '#10b981';
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Managing Flow Between Producers and Consumers">
        Backpressure & Flow Control
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Backpressure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-violet-400" />
            Backpressure Implementation
          </h4>
          <CodeBlock code={backpressureCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Flow Control */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-green-400" />
            Flow Control Patterns
          </h4>
          <CodeBlock code={flowControlCode} language="typescript" showLineNumbers={false} />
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
            {/* Producer-Consumer Flow */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-400" />
                Producer-Consumer Flow
                {isBackpressureActive && (
                  <span className="text-red-400 text-[10px] ml-2">⚠️ BACKPRESSURE ACTIVE</span>
                )}
              </h5>

              <svg width="100%" height="160" viewBox="0 0 500 160">
                {/* Producer */}
                <g>
                  <rect
                    x="10"
                    y="40"
                    width="80"
                    height="80"
                    rx="8"
                    fill={isBackpressureActive ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)'}
                    stroke={isBackpressureActive ? '#EF4444' : '#10b981'}
                    strokeWidth="2"
                  />
                  <text x="50" y="70" textAnchor="middle" className="text-xs font-bold fill-white">
                    Producer
                  </text>
                  <text
                    x="50"
                    y="90"
                    textAnchor="middle"
                    className="text-[10px]"
                    fill={isBackpressureActive ? '#EF4444' : '#10b981'}
                  >
                    {isBackpressureActive ? producerRate * 0.5 : producerRate} msg/s
                  </text>
                  <text x="50" y="108" textAnchor="middle" className="text-[9px] fill-white/50">
                    {isBackpressureActive ? '(throttled)' : '(full speed)'}
                  </text>
                </g>

                {/* Flow arrow to buffer */}
                <g>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.circle
                      key={i}
                      r="4"
                      fill="#10b981"
                      initial={{ cx: 100, cy: 80, opacity: 0 }}
                      animate={{
                        cx: [100, 160],
                        cy: 80,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: isBackpressureActive ? 1 : 0.5,
                        delay: i * (isBackpressureActive ? 0.2 : 0.1),
                        repeat: Infinity,
                        repeatDelay: isBackpressureActive ? 0.5 : 0,
                      }}
                    />
                  ))}
                </g>

                {/* Buffer */}
                <g>
                  <rect
                    x="170"
                    y="20"
                    width="160"
                    height="120"
                    rx="8"
                    fill="rgba(255, 255, 255, 0.05)"
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="2"
                  />
                  <text x="250" y="40" textAnchor="middle" className="text-[11px] font-bold fill-white">
                    Buffer Queue
                  </text>

                  {/* Buffer fill */}
                  <rect
                    x="180"
                    y="50"
                    width="140"
                    height="80"
                    rx="4"
                    fill="rgba(255, 255, 255, 0.1)"
                  />
                  <motion.rect
                    x="180"
                    y={50 + 80 - (bufferLevel / BUFFER_MAX) * 80}
                    width="140"
                    height={(bufferLevel / BUFFER_MAX) * 80}
                    rx="4"
                    fill={getBufferColor()}
                    animate={{ opacity: [0.5, 0.8, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />

                  {/* Water marks */}
                  <line
                    x1="175"
                    y1={50 + 80 - (HIGH_WATER_MARK / BUFFER_MAX) * 80}
                    x2="325"
                    y2={50 + 80 - (HIGH_WATER_MARK / BUFFER_MAX) * 80}
                    stroke="#EF4444"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                  />
                  <text
                    x="328"
                    y={54 + 80 - (HIGH_WATER_MARK / BUFFER_MAX) * 80}
                    className="text-[8px] fill-red-400"
                  >
                    HIGH
                  </text>

                  <line
                    x1="175"
                    y1={50 + 80 - (LOW_WATER_MARK / BUFFER_MAX) * 80}
                    x2="325"
                    y2={50 + 80 - (LOW_WATER_MARK / BUFFER_MAX) * 80}
                    stroke="#10b981"
                    strokeWidth="1"
                    strokeDasharray="4 2"
                  />
                  <text
                    x="328"
                    y={54 + 80 - (LOW_WATER_MARK / BUFFER_MAX) * 80}
                    className="text-[8px] fill-green-400"
                  >
                    LOW
                  </text>

                  {/* Buffer percentage */}
                  <text x="250" y="95" textAnchor="middle" className="text-lg font-bold fill-white">
                    {Math.round(bufferLevel)}%
                  </text>
                </g>

                {/* Flow arrow to consumer */}
                <g>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.circle
                      key={i}
                      r="4"
                      fill="#3B82F6"
                      initial={{ cx: 340, cy: 80, opacity: 0 }}
                      animate={{
                        cx: [340, 400],
                        cy: 80,
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 0.6,
                        delay: i * 0.12,
                        repeat: Infinity,
                      }}
                    />
                  ))}
                </g>

                {/* Consumer */}
                <g>
                  <rect
                    x="410"
                    y="40"
                    width="80"
                    height="80"
                    rx="8"
                    fill="rgba(59, 130, 246, 0.2)"
                    stroke="#3B82F6"
                    strokeWidth="2"
                  />
                  <text x="450" y="70" textAnchor="middle" className="text-xs font-bold fill-white">
                    Consumer
                  </text>
                  <text x="450" y="90" textAnchor="middle" className="text-[10px] fill-blue-400">
                    {consumerRate} msg/s
                  </text>
                  <text x="450" y="108" textAnchor="middle" className="text-[9px] fill-white/50">
                    (constant)
                  </text>
                </g>

                {/* Backpressure signal */}
                {isBackpressureActive && (
                  <motion.path
                    d="M 200 140 C 150 140, 100 130, 50 130"
                    fill="none"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeDasharray="6 3"
                    markerEnd="url(#backpressureArrow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                )}

                <defs>
                  <marker id="backpressureArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                    <polygon points="0 0, 8 4, 0 8" fill="#EF4444" />
                  </marker>
                </defs>
              </svg>

              {/* Controls */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <div className="flex justify-between text-[10px] text-white/50 mb-1">
                    <span>Producer Rate</span>
                    <span>{producerRate} msg/s</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={producerRate}
                    onChange={e => setProducerRate(Number(e.target.value))}
                    className="w-full accent-green-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[10px] text-white/50 mb-1">
                    <span>Consumer Rate</span>
                    <span>{consumerRate} msg/s</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={consumerRate}
                    onChange={e => setConsumerRate(Number(e.target.value))}
                    className="w-full accent-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Stats & Strategies */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-violet-400" />
                Flow Statistics
              </h5>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className="p-2 rounded bg-green-500/20 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {Math.round(processedItems)}
                  </div>
                  <div className="text-[9px] text-white/50">Processed</div>
                </div>
                <div className="p-2 rounded bg-red-500/20 text-center">
                  <div className="text-lg font-bold text-red-400">
                    {Math.round(droppedItems)}
                  </div>
                  <div className="text-[9px] text-white/50">Dropped</div>
                </div>
              </div>

              {/* Strategies */}
              <div className="space-y-2">
                <div className="text-[10px] font-semibold text-white/70 mb-2">
                  Backpressure Strategies
                </div>
                
                {[
                  { name: 'Drop', desc: 'Discard excess items', icon: ArrowDown, color: '#EF4444' },
                  { name: 'Buffer', desc: 'Queue items (risk OOM)', icon: Droplets, color: '#F59E0B' },
                  { name: 'Block', desc: 'Wait for drain', icon: AlertTriangle, color: '#10b981' },
                  { name: 'Throttle', desc: 'Slow producer', icon: Gauge, color: '#3B82F6' },
                ].map((strategy, i) => {
                  const Icon = strategy.icon;
                  return (
                    <motion.div
                      key={strategy.name}
                      className="p-2 rounded bg-white/5 flex items-center gap-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className="w-4 h-4" style={{ color: strategy.color }} />
                      <div>
                        <div className="text-[10px] font-semibold" style={{ color: strategy.color }}>
                          {strategy.name}
                        </div>
                        <div className="text-[8px] text-white/40">{strategy.desc}</div>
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
