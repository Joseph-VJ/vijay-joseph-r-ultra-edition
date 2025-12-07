import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Database, RefreshCw, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const cachingStrategiesCode = `// Caching Strategies

// 1. Cache-Aside (Lazy Loading)
async function getUser(id: string): Promise<User> {
  // Try cache first
  const cached = await redis.get(\`user:\${id}\`);
  if (cached) return JSON.parse(cached);
  
  // Cache miss - load from DB
  const user = await db.users.findById(id);
  
  // Populate cache with TTL
  await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
  
  return user;
}

// 2. Write-Through Cache
async function updateUser(id: string, data: UserUpdate) {
  // Update DB first
  const user = await db.users.update(id, data);
  
  // Then update cache (synchronous)
  await redis.setex(\`user:\${id}\`, 3600, JSON.stringify(user));
  
  return user;
}

// 3. Write-Behind (Write-Back) Cache
class WriteBackCache {
  private writeBuffer = new Map<string, any>();
  
  async set(key: string, value: any) {
    // Write to cache immediately
    await redis.set(key, JSON.stringify(value));
    
    // Buffer for async DB write
    this.writeBuffer.set(key, value);
  }
  
  // Periodic flush to database
  @Scheduled('*/5 * * * * *') // Every 5 seconds
  async flushToDatabase() {
    const batch = Array.from(this.writeBuffer.entries());
    this.writeBuffer.clear();
    
    await db.batchUpsert(batch);
  }
}

// 4. Read-Through Cache
const readThroughCache = new Proxy(db, {
  get(target, prop) {
    return async (...args: any[]) => {
      const cacheKey = \`\${String(prop)}:\${JSON.stringify(args)}\`;
      
      const cached = await redis.get(cacheKey);
      if (cached) return JSON.parse(cached);
      
      const result = await target[prop](...args);
      await redis.setex(cacheKey, 300, JSON.stringify(result));
      
      return result;
    };
  },
});`;

const cacheInvalidationCode = `// Cache Invalidation Strategies

// 1. Time-based (TTL)
await redis.setex('product:123', 300, data); // 5 min TTL

// 2. Event-based Invalidation
class ProductEventHandler {
  @OnEvent('ProductUpdated')
  async handleUpdate(event: ProductUpdatedEvent) {
    // Invalidate specific cache
    await redis.del(\`product:\${event.productId}\`);
    
    // Invalidate related caches
    await redis.del(\`category:\${event.categoryId}:products\`);
    
    // Publish invalidation to other nodes
    await redis.publish('cache:invalidate', JSON.stringify({
      pattern: \`product:\${event.productId}*\`,
    }));
  }
}

// 3. Version-based (Cache Tags)
const CACHE_VERSION = 'v2';
const key = \`\${CACHE_VERSION}:user:\${userId}\`;

// On schema change: increment CACHE_VERSION
// Old keys expire naturally via TTL

// 4. Pattern-based Invalidation
await redis.eval(\`
  local keys = redis.call('KEYS', ARGV[1])
  for i, key in ipairs(keys) do
    redis.call('DEL', key)
  end
  return #keys
\`, 0, 'product:*:reviews');

// 5. Hierarchical Cache Invalidation
class CacheInvalidator {
  private dependencies = new Map<string, Set<string>>();
  
  register(key: string, dependsOn: string[]) {
    for (const dep of dependsOn) {
      if (!this.dependencies.has(dep)) {
        this.dependencies.set(dep, new Set());
      }
      this.dependencies.get(dep)!.add(key);
    }
  }
  
  async invalidate(key: string) {
    await redis.del(key);
    
    // Cascade to dependents
    const dependents = this.dependencies.get(key);
    if (dependents) {
      for (const dependent of dependents) {
        await this.invalidate(dependent);
      }
    }
  }
}

// Usage
invalidator.register('order:123', ['user:456', 'product:789']);
await invalidator.invalidate('product:789'); // Cascades to order:123`;

export default function Slide126({ isActive }: { isActive: boolean }) {
  const [cacheHits, setCacheHits] = useState(0);
  const [cacheMisses, setCacheMisses] = useState(0);
  const [strategy, setStrategy] = useState<'aside' | 'through' | 'behind'>('aside');

  useEffect(() => {
    if (!isActive) {
      setCacheHits(0);
      setCacheMisses(0);
      return;
    }

    const interval = setInterval(() => {
      const isHit = Math.random() > 0.2; // 80% hit rate
      if (isHit) {
        setCacheHits(prev => prev + 1);
      } else {
        setCacheMisses(prev => prev + 1);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [isActive]);

  const hitRate = cacheHits + cacheMisses > 0 
    ? ((cacheHits / (cacheHits + cacheMisses)) * 100).toFixed(1)
    : 0;

  const strategies = [
    { 
      id: 'aside', 
      name: 'Cache-Aside', 
      desc: 'App manages cache',
      flow: ['App', 'Cache?', 'DB', 'Cache'],
      color: '#8B5CF6' 
    },
    { 
      id: 'through', 
      name: 'Read-Through', 
      desc: 'Cache manages DB',
      flow: ['App', 'Cache', 'DB'],
      color: '#3B82F6' 
    },
    { 
      id: 'behind', 
      name: 'Write-Behind', 
      desc: 'Async DB writes',
      flow: ['App', 'Cache', '(async)', 'DB'],
      color: '#10b981' 
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Strategies, Invalidation & Performance">
        Caching Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Caching Strategies */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Caching Strategies
          </h4>
          <CodeBlock code={cachingStrategiesCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Cache Invalidation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-red-400" />
            Cache Invalidation
          </h4>
          <CodeBlock code={cacheInvalidationCode} language="typescript" showLineNumbers={false} />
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
            {/* Strategy selector */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-purple-400" />
                Caching Patterns
              </h5>

              <div className="space-y-2">
                {strategies.map(s => (
                  <motion.button
                    key={s.id}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      strategy === s.id 
                        ? 'ring-2' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                    style={{ 
                      backgroundColor: strategy === s.id ? `${s.color}20` : undefined,
                      '--tw-ring-color': s.color 
                    } as React.CSSProperties}
                    onClick={() => setStrategy(s.id as any)}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-xs font-semibold" style={{ color: s.color }}>
                      {s.name}
                    </div>
                    <div className="text-[10px] text-white/50">{s.desc}</div>
                    <div className="flex items-center gap-1 mt-2">
                      {s.flow.map((step, i) => (
                        <span key={i} className="flex items-center">
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/10">
                            {step}
                          </span>
                          {i < s.flow.length - 1 && (
                            <span className="text-[8px] text-white/30 mx-1">→</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Live cache simulation */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Live Cache Simulation
              </h5>

              <div className="relative h-[140px]">
                {/* Cache visualization */}
                <svg width="100%" height="140" viewBox="0 0 200 140">
                  {/* Application */}
                  <rect x="10" y="50" width="40" height="40" rx="4" fill="rgba(139, 92, 246, 0.3)" stroke="#8B5CF6" />
                  <text x="30" y="75" textAnchor="middle" className="text-[9px] fill-purple-400">App</text>

                  {/* Cache */}
                  <rect x="80" y="40" width="50" height="60" rx="4" fill="rgba(245, 158, 11, 0.3)" stroke="#F59E0B" />
                  <text x="105" y="65" textAnchor="middle" className="text-[9px] fill-yellow-400">Cache</text>
                  <text x="105" y="80" textAnchor="middle" className="text-[8px] fill-yellow-400/60">Redis</text>

                  {/* Database */}
                  <ellipse cx="170" cy="70" rx="25" ry="20" fill="rgba(59, 130, 246, 0.3)" stroke="#3B82F6" />
                  <text x="170" y="74" textAnchor="middle" className="text-[9px] fill-blue-400">DB</text>

                  {/* Connections */}
                  <path d="M 50 70 L 80 70" stroke="#8B5CF6" strokeWidth="2" markerEnd="url(#arrowPurple)" />
                  <path d="M 130 70 L 145 70" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrowYellow)" />

                  {/* Hit/Miss indicators */}
                  <motion.circle
                    cx="105"
                    cy="25"
                    r="8"
                    fill="#10b981"
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 0.5 }}
                  />
                  <text x="105" y="28" textAnchor="middle" className="text-[7px] fill-white font-bold">HIT</text>

                  <defs>
                    <marker id="arrowPurple" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill="#8B5CF6" />
                    </marker>
                    <marker id="arrowYellow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                      <polygon points="0 0, 8 3, 0 6" fill="#F59E0B" />
                    </marker>
                  </defs>
                </svg>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="p-2 rounded bg-green-500/10 text-center">
                  <CheckCircle className="w-4 h-4 mx-auto mb-1 text-green-400" />
                  <div className="text-lg font-bold text-green-400">{cacheHits}</div>
                  <div className="text-[9px] text-white/50">Cache Hits</div>
                </div>
                <div className="p-2 rounded bg-red-500/10 text-center">
                  <AlertTriangle className="w-4 h-4 mx-auto mb-1 text-red-400" />
                  <div className="text-lg font-bold text-red-400">{cacheMisses}</div>
                  <div className="text-[9px] text-white/50">Cache Misses</div>
                </div>
                <div className="p-2 rounded bg-blue-500/10 text-center">
                  <Zap className="w-4 h-4 mx-auto mb-1 text-blue-400" />
                  <div className="text-lg font-bold text-blue-400">{hitRate}%</div>
                  <div className="text-[9px] text-white/50">Hit Rate</div>
                </div>
              </div>
            </div>

            {/* Cache problems */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                Cache Problems & Solutions
              </h5>

              <div className="space-y-2">
                {[
                  { 
                    problem: 'Cache Stampede', 
                    desc: 'Many requests hit expired key',
                    solution: 'Locking, probabilistic expiry' 
                  },
                  { 
                    problem: 'Cache Penetration', 
                    desc: 'Queries for non-existent data',
                    solution: 'Bloom filter, cache null' 
                  },
                  { 
                    problem: 'Hot Key', 
                    desc: 'Single key overloaded',
                    solution: 'Sharding, local cache' 
                  },
                  { 
                    problem: 'Stale Data', 
                    desc: 'Cache inconsistent with DB',
                    solution: 'TTL, event invalidation' 
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.problem}
                    className="p-2 rounded-lg bg-white/5 border-l-2 border-red-500"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-[10px] font-semibold text-red-400">{item.problem}</div>
                    <div className="text-[9px] text-white/40">{item.desc}</div>
                    <div className="text-[9px] text-green-400 mt-1">→ {item.solution}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
