import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Database, Server, Clock, RefreshCw, Target } from 'lucide-react';

const redisCode = `// Redis Caching Patterns

import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);

// 1. Cache-Aside (Lazy Loading)
async function getUser(userId: string): Promise<User> {
  const cacheKey = \`user:\${userId}\`;
  
  // Check cache first
  const cached = await redis.get(cacheKey);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Cache miss - fetch from DB
  const user = await db.user.findUnique({ where: { id: userId } });
  
  // Store in cache with TTL
  await redis.setex(cacheKey, 3600, JSON.stringify(user));
  
  return user;
}

// 2. Write-Through
async function updateUser(userId: string, data: Partial<User>) {
  // Update DB first
  const user = await db.user.update({
    where: { id: userId },
    data
  });
  
  // Then update cache
  await redis.setex(\`user:\${userId}\`, 3600, JSON.stringify(user));
  
  return user;
}

// 3. Cache Invalidation
async function invalidateUserCache(userId: string) {
  // Delete specific key
  await redis.del(\`user:\${userId}\`);
  
  // Or pattern-based invalidation
  const keys = await redis.keys(\`user:\${userId}:*\`);
  if (keys.length) await redis.del(...keys);
}`;

const advancedCacheCode = `// Advanced Caching Strategies

// 4. Read-Through with Stale-While-Revalidate
class SmartCache {
  async get<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const cached = await redis.get(key);
    
    if (cached) {
      const { value, fetchedAt } = JSON.parse(cached);
      const age = Date.now() - fetchedAt;
      
      // Return stale data, but refresh in background
      if (age > this.staleThreshold) {
        this.refreshInBackground(key, fetcher);
      }
      
      return value;
    }
    
    // Cache miss
    return this.fetchAndCache(key, fetcher);
  }

  private async refreshInBackground<T>(key: string, fetcher: () => Promise<T>) {
    // Non-blocking refresh
    fetcher().then(value => {
      redis.setex(key, this.ttl, JSON.stringify({
        value,
        fetchedAt: Date.now()
      }));
    });
  }
}

// 5. Cache Stampede Prevention
class StampedeProtectedCache {
  private locks = new Map<string, Promise<any>>();

  async get<T>(key: string, fetcher: () => Promise<T>): Promise<T> {
    const cached = await redis.get(key);
    if (cached) return JSON.parse(cached);
    
    // Check if fetch already in progress
    if (this.locks.has(key)) {
      return this.locks.get(key)!;
    }
    
    // Set lock and fetch
    const fetchPromise = fetcher().then(async value => {
      await redis.setex(key, 3600, JSON.stringify(value));
      this.locks.delete(key);
      return value;
    });
    
    this.locks.set(key, fetchPromise);
    return fetchPromise;
  }
}`;

const distributedCode = `// Distributed Cache with Redis Cluster

// 1. Multi-Level Caching (L1 + L2)
class MultiLevelCache {
  private l1: Map<string, { value: any; expiry: number }> = new Map();
  private l2: Redis;

  async get<T>(key: string): Promise<T | null> {
    // L1: In-memory (fastest)
    const local = this.l1.get(key);
    if (local && local.expiry > Date.now()) {
      return local.value;
    }
    
    // L2: Redis (distributed)
    const remote = await this.l2.get(key);
    if (remote) {
      const value = JSON.parse(remote);
      // Backfill L1
      this.l1.set(key, { value, expiry: Date.now() + 60000 });
      return value;
    }
    
    return null;
  }
}

// 2. CDN Edge Caching Headers
app.get('/api/products/:id', async (req, res) => {
  const product = await getProduct(req.params.id);
  
  res.set({
    'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
    'CDN-Cache-Control': 'max-age=3600',
    'ETag': \`"\${product.version}"\`,
    'Last-Modified': product.updatedAt.toUTCString()
  });
  
  res.json(product);
});

// 3. Query Result Caching
const cachedQuery = async (sql: string, params: any[]) => {
  const cacheKey = \`query:\${hash(sql + JSON.stringify(params))}\`;
  
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);
  
  const result = await db.query(sql, params);
  await redis.setex(cacheKey, 300, JSON.stringify(result));
  
  return result;
};`;

const cacheStrategies = [
  { name: 'Cache-Aside', hitRate: 85, latency: 10, complexity: 'Low' },
  { name: 'Read-Through', hitRate: 90, latency: 15, complexity: 'Medium' },
  { name: 'Write-Through', hitRate: 95, latency: 20, complexity: 'Medium' },
  { name: 'Write-Behind', hitRate: 95, latency: 5, complexity: 'High' },
];

export default function Slide78({ isActive }: { isActive: boolean }) {
  const [cacheHit, setCacheHit] = useState(false);
  const [requestPhase, setRequestPhase] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCacheHit(false);
      setRequestPhase(0);
      return;
    }

    const interval = setInterval(() => {
      setRequestPhase(prev => {
        if (prev >= 4) {
          setCacheHit(p => !p);
          return 0;
        }
        return prev + 1;
      });
    }, 700);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Redis, CDN & Multi-Level Caching"
      >
        Caching Strategies
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basic Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyber-violet-400" />
            Basic Patterns
          </h4>
          <CodeBlock 
            code={redisCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Advanced Strategies */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-matrix-green-400" />
            Advanced Strategies
          </h4>
          <CodeBlock 
            code={advancedCacheCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Distributed Caching */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-amber-400" />
            Distributed Caching
          </h4>
          <CodeBlock 
            code={distributedCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Cache Flow Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Target className="w-4 h-4 text-neon-pink-400" />
              Cache Flow: {cacheHit ? 'Cache Hit' : 'Cache Miss'}
            </h4>
            <div className={`px-3 py-1 rounded-lg text-xs font-semibold ${
              cacheHit 
                ? 'bg-matrix-green-500/20 text-matrix-green-400' 
                : 'bg-amber-500/20 text-amber-400'
            }`}>
              {cacheHit ? '~10ms' : '~150ms'}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Flow diagram */}
            <div className="flex items-center justify-around">
              {/* Client */}
              <motion.div
                className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center transition-all ${
                  requestPhase === 0 ? 'bg-cyber-violet-500/30 border-2 border-cyber-violet-400' : 'bg-white/10 border border-white/20'
                }`}
              >
                <span className="text-2xl">👤</span>
                <span className="text-xs">Client</span>
              </motion.div>

              {/* Arrow 1 */}
              <motion.div
                animate={{ 
                  x: requestPhase === 1 ? [0, 10, 0] : 0,
                  opacity: requestPhase >= 1 ? 1 : 0.3
                }}
              >
                <span className="text-2xl">→</span>
              </motion.div>

              {/* Cache */}
              <motion.div
                className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center transition-all ${
                  requestPhase === 2 
                    ? cacheHit 
                      ? 'bg-matrix-green-500/30 border-2 border-matrix-green-400'
                      : 'bg-amber-500/30 border-2 border-amber-400'
                    : 'bg-white/10 border border-white/20'
                }`}
              >
                <Zap className={`w-6 h-6 ${cacheHit && requestPhase === 2 ? 'text-matrix-green-400' : 'text-amber-400'}`} />
                <span className="text-xs">Cache</span>
              </motion.div>

              {/* Arrow 2 (only on miss) */}
              {!cacheHit && (
                <>
                  <motion.div
                    animate={{ 
                      x: requestPhase === 3 ? [0, 10, 0] : 0,
                      opacity: requestPhase >= 3 ? 1 : 0.3
                    }}
                  >
                    <span className="text-2xl">→</span>
                  </motion.div>

                  {/* Database */}
                  <motion.div
                    className={`w-16 h-16 rounded-xl flex flex-col items-center justify-center transition-all ${
                      requestPhase >= 3 ? 'bg-blue-500/30 border-2 border-blue-400' : 'bg-white/10 border border-white/20'
                    }`}
                  >
                    <Database className="w-6 h-6 text-blue-400" />
                    <span className="text-xs">DB</span>
                  </motion.div>
                </>
              )}
            </div>

            {/* Strategy comparison */}
            <div className="space-y-2">
              {cacheStrategies.map((strategy, i) => (
                <motion.div
                  key={strategy.name}
                  className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="w-28 text-sm font-medium">{strategy.name}</div>
                  
                  <div className="flex-1 flex items-center gap-2">
                    <span className="text-[10px] text-white/50 w-12">Hit Rate</span>
                    <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-matrix-green-400 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${strategy.hitRate}%` }}
                        transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                      />
                    </div>
                    <span className="text-xs text-matrix-green-400 w-10">{strategy.hitRate}%</span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-white/50" />
                    <span className="text-xs text-white/60">{strategy.latency}ms</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Best practices */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Set TTL', desc: 'Prevent stale data' },
              { label: 'Cache Key Design', desc: 'Consistent naming' },
              { label: 'Invalidation', desc: 'On writes & updates' },
              { label: 'Monitor Hit Rate', desc: 'Aim for >90%' },
            ].map((practice, i) => (
              <motion.div
                key={practice.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-sm font-semibold text-cyber-violet-400">{practice.label}</div>
                <div className="text-xs text-white/50">{practice.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
