import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Database, Zap, Lock, RefreshCw, TrendingUp, Shield } from 'lucide-react';

const connectionPoolCode = `// Connection Pool Configuration
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.DB_HOST,
  port: 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  
  // Pool sizing
  min: 5,                    // Minimum connections
  max: 20,                   // Maximum connections
  idleTimeoutMillis: 30000,  // Close idle connections after 30s
  connectionTimeoutMillis: 10000, // Wait 10s for connection
  
  // Health checks
  allowExitOnIdle: true,
});

// Monitor pool health
pool.on('connect', (client) => {
  console.log('New client connected');
  metrics.gauge('db.pool.connected', pool.totalCount);
});

pool.on('acquire', () => {
  metrics.gauge('db.pool.active', pool.totalCount - pool.idleCount);
});

pool.on('remove', () => {
  metrics.gauge('db.pool.total', pool.totalCount);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  await pool.end();
});`;

const prismaPoolCode = `// Prisma Connection Pool
// schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// Connection string with pool params
// postgresql://user:pass@host:5432/db?
//   connection_limit=20
//   &pool_timeout=30
//   &statement_cache_size=100

// PrismaClient with logging
const prisma = new PrismaClient({
  log: [
    { level: 'query', emit: 'event' },
    { level: 'error', emit: 'stdout' },
    { level: 'warn', emit: 'stdout' },
  ],
});

prisma.$on('query', (e) => {
  console.log(\`Query: \${e.query}\`);
  console.log(\`Duration: \${e.duration}ms\`);
  
  // Alert on slow queries
  if (e.duration > 1000) {
    alertSlowQuery(e);
  }
});

// Connection resilience
const prismaWithRetry = prisma.$extends({
  query: {
    async $allOperations({ operation, model, args, query }) {
      const maxRetries = 3;
      let retries = 0;
      
      while (true) {
        try {
          return await query(args);
        } catch (error) {
          if (retries >= maxRetries || !isRetryable(error)) {
            throw error;
          }
          retries++;
          await sleep(Math.pow(2, retries) * 100);
        }
      }
    }
  }
});`;

const performanceCode = `// Database Performance Optimization

// 1. Query Analysis & Optimization
await prisma.$queryRaw\`
  EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON)
  SELECT * FROM orders
  WHERE user_id = \${userId}
  AND created_at > NOW() - INTERVAL '30 days'
  ORDER BY created_at DESC
  LIMIT 10
\`;

// 2. Batch Operations
// Bad: N+1 queries
for (const userId of userIds) {
  await prisma.user.findUnique({ where: { id: userId } });
}

// Good: Single query
await prisma.user.findMany({
  where: { id: { in: userIds } }
});

// 3. Pagination with Cursors (not offset!)
async function paginateOrders(cursor?: string, take = 20) {
  return prisma.order.findMany({
    take,
    skip: cursor ? 1 : 0,
    cursor: cursor ? { id: cursor } : undefined,
    orderBy: { createdAt: 'desc' }
  });
}

// 4. Read Replicas
const readReplica = new PrismaClient({
  datasources: { db: { url: process.env.READ_REPLICA_URL } }
});

// Route reads to replica
async function getAnalytics() {
  return readReplica.order.aggregate({
    _sum: { total: true },
    _count: true
  });
}

// 5. Connection Warmup
async function warmupPool() {
  const warmupQueries = Array(10).fill(0).map(() =>
    prisma.$queryRaw\`SELECT 1\`
  );
  await Promise.all(warmupQueries);
}`;

interface PoolMetric {
  name: string;
  value: number;
  max: number;
  color: string;
}

export default function Slide80({ isActive }: { isActive: boolean }) {
  const [poolMetrics, setPoolMetrics] = useState<PoolMetric[]>([
    { name: 'Active', value: 8, max: 20, color: 'bg-matrix-green-400' },
    { name: 'Idle', value: 7, max: 20, color: 'bg-cyber-violet-400' },
    { name: 'Waiting', value: 0, max: 10, color: 'bg-amber-400' },
    { name: 'Total', value: 15, max: 20, color: 'bg-blue-400' },
  ]);

  const [queryTime, setQueryTime] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setPoolMetrics(prev => prev.map(m => ({
        ...m,
        value: Math.min(m.max, Math.max(0, m.value + Math.floor((Math.random() - 0.5) * 4)))
      })));
      setQueryTime(prev => Math.max(1, Math.min(50, prev + (Math.random() - 0.5) * 10)));
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Connection Pooling, Query Optimization & Monitoring"
      >
        Database Performance
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Connection Pool */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-cyber-violet-400" />
            Connection Pool (pg)
          </h4>
          <CodeBlock 
            code={connectionPoolCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Prisma Pool */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-matrix-green-400" />
            Prisma Connection
          </h4>
          <CodeBlock 
            code={prismaPoolCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Performance */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Performance Tips
          </h4>
          <CodeBlock 
            code={performanceCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Live Pool Monitor */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-pink-400" />
            Live Connection Pool Monitor
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pool metrics */}
            <div className="space-y-3">
              {poolMetrics.map((metric, i) => (
                <motion.div
                  key={metric.name}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className="w-20 text-sm text-white/70">{metric.name}</span>
                  <div className="flex-1 h-6 bg-white/10 rounded-lg overflow-hidden relative">
                    <motion.div
                      className={`h-full ${metric.color} rounded-lg`}
                      animate={{ width: `${(metric.value / metric.max) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-mono">
                      {metric.value} / {metric.max}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Query latency */}
            <div>
              <div className="text-xs text-white/50 mb-2">Average Query Latency</div>
              <div className="flex items-end gap-1 h-24">
                {[...Array(20)].map((_, i) => {
                  const height = 20 + Math.sin(i * 0.5 + queryTime * 0.1) * 30 + Math.random() * 20;
                  return (
                    <motion.div
                      key={i}
                      className={`flex-1 rounded-t ${
                        height > 50 ? 'bg-amber-400' :
                        height > 35 ? 'bg-matrix-green-400' : 'bg-cyber-violet-400'
                      }`}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  );
                })}
              </div>
              <div className="flex justify-between text-[10px] text-white/40 mt-1">
                <span>0s</span>
                <span className="text-matrix-green-400 font-mono">{Math.round(queryTime)}ms avg</span>
                <span>now</span>
              </div>
            </div>
          </div>

          {/* Best practices */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { icon: RefreshCw, label: 'Pool Size', desc: 'cores × 2 + spindle_count', value: '~20' },
              { icon: Zap, label: 'Idle Timeout', desc: 'Close unused connections', value: '30s' },
              { icon: Shield, label: 'Statement Cache', desc: 'Reuse prepared statements', value: '100' },
              { icon: Database, label: 'Query Timeout', desc: 'Prevent runaway queries', value: '30s' },
            ].map((tip, i) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.label}
                  className="p-3 rounded-lg bg-white/5 border border-white/10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-cyber-violet-400" />
                    <span className="text-sm font-semibold">{tip.label}</span>
                  </div>
                  <div className="text-xs text-white/50 mb-1">{tip.desc}</div>
                  <div className="text-lg font-mono text-matrix-green-400">{tip.value}</div>
                </motion.div>
              );
            })}
          </div>

          {/* Warning banner */}
          <motion.div
            className="mt-4 p-3 rounded-lg bg-gradient-to-r from-amber-500/10 to-red-500/10 border border-amber-400/30 flex items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <span className="text-2xl">⚠️</span>
            <div className="text-xs text-white/70">
              <span className="font-semibold text-amber-400">Common Pitfalls: </span>
              Opening new connections per request, Not closing connections, Missing indexes on JOINs, 
              N+1 queries in loops, Using OFFSET for pagination, Unbounded result sets
            </div>
          </motion.div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
