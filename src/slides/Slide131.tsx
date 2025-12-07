import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Server, Layers, ArrowUp, Database, Globe, Zap, Copy } from 'lucide-react';

const horizontalScalingCode = `// Horizontal Scaling (Scale Out)

// Add more instances behind load balancer
// Stateless services scale linearly

interface ScalingConfig {
  minInstances: 2;
  maxInstances: 100;
  targetCPU: 70; // Scale up at 70% CPU
  targetMemory: 80;
  scaleUpCooldown: 300; // 5 minutes
  scaleDownCooldown: 600; // 10 minutes
}

// Kubernetes Horizontal Pod Autoscaler
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api
  minReplicas: 2
  maxReplicas: 50
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
    - type: Resource
      resource:
        name: memory
        target:
          type: Utilization
          averageUtilization: 80
    # Custom metrics (requests per second)
    - type: Pods
      pods:
        metric:
          name: http_requests_per_second
        target:
          type: AverageValue
          averageValue: 1000
  behavior:
    scaleUp:
      stabilizationWindowSeconds: 60
      policies:
        - type: Pods
          value: 4
          periodSeconds: 60
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
        - type: Percent
          value: 10
          periodSeconds: 60`;

const verticalScalingCode = `// Vertical Scaling (Scale Up)

// Increase resources on existing instance
// Simpler but has upper limits

-- PostgreSQL: Vertical scaling considerations
-- Increase shared_buffers (25% of RAM)
-- Increase effective_cache_size (75% of RAM)
-- Increase work_mem for complex queries

ALTER SYSTEM SET shared_buffers = '8GB';
ALTER SYSTEM SET effective_cache_size = '24GB';
ALTER SYSTEM SET work_mem = '256MB';
ALTER SYSTEM SET max_connections = 500;

// AWS RDS: Modify instance class
aws rds modify-db-instance \\
  --db-instance-identifier mydb \\
  --db-instance-class db.r6g.4xlarge \\
  --apply-immediately

// Database Read Replicas for Read Scaling
class DatabasePool {
  private writer: Connection;
  private readers: Connection[];
  private roundRobin = 0;
  
  // Write operations go to primary
  async write(query: string, params: any[]) {
    return this.writer.query(query, params);
  }
  
  // Read operations distributed to replicas
  async read(query: string, params: any[]) {
    const reader = this.readers[this.roundRobin];
    this.roundRobin = (this.roundRobin + 1) % this.readers.length;
    return reader.query(query, params);
  }
}

// Connection pooling for efficiency
const pool = new Pool({
  host: 'primary.db.example.com',
  min: 5,      // Minimum connections
  max: 50,     // Maximum connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});`;

const shardingCode = `// Database Sharding Strategies

// 1. Range-based Sharding
class RangeSharder {
  private shards = [
    { range: [0, 1000000], host: 'shard1.db' },
    { range: [1000001, 2000000], host: 'shard2.db' },
    { range: [2000001, 3000000], host: 'shard3.db' },
  ];
  
  getShard(userId: number): string {
    for (const shard of this.shards) {
      if (userId >= shard.range[0] && userId <= shard.range[1]) {
        return shard.host;
      }
    }
    throw new Error('No shard found');
  }
}

// 2. Hash-based Sharding (Consistent Hashing)
class HashSharder {
  private shardCount = 8;
  
  getShard(key: string): number {
    const hash = this.murmurHash(key);
    return hash % this.shardCount;
  }
  
  // Virtual nodes for better distribution
  private virtualNodes = 150;
  getShardConsistent(key: string): string {
    return this.consistentHash.get(key);
  }
}

// 3. Directory-based Sharding
class DirectorySharder {
  // Lookup table for shard mapping
  async getShard(entityId: string): Promise<string> {
    const mapping = await this.cache.get(\`shard:\${entityId}\`);
    if (mapping) return mapping;
    
    // Fallback to directory service
    const result = await this.directory.lookup(entityId);
    await this.cache.set(\`shard:\${entityId}\`, result);
    return result;
  }
}

// Cross-shard queries
class ShardedQuery {
  async queryAll(sql: string): Promise<any[]> {
    // Fan out to all shards
    const results = await Promise.all(
      this.shards.map(shard => shard.query(sql))
    );
    
    // Aggregate results
    return results.flat();
  }
}`;

export default function Slide131({ isActive }: { isActive: boolean }) {
  const [instances, setInstances] = useState(3);
  const [load, setLoad] = useState(45);
  const [scaling, setScaling] = useState<'up' | 'down' | null>(null);

  useEffect(() => {
    if (!isActive) {
      setInstances(3);
      setLoad(45);
      return;
    }

    const interval = setInterval(() => {
      setLoad(prev => {
        const newLoad = prev + (Math.random() - 0.4) * 20;
        const clampedLoad = Math.max(20, Math.min(95, newLoad));

        // Auto-scale based on load
        if (clampedLoad > 80 && instances < 8) {
          setScaling('up');
          setTimeout(() => {
            setInstances(prev => Math.min(8, prev + 1));
            setScaling(null);
          }, 500);
        } else if (clampedLoad < 40 && instances > 2) {
          setScaling('down');
          setTimeout(() => {
            setInstances(prev => Math.max(2, prev - 1));
            setScaling(null);
          }, 500);
        }

        return clampedLoad;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive, instances]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Horizontal, Vertical & Sharding Strategies">
        Scalability Patterns
      </SlideTitle>

      <div className="grid grid-cols-3 gap-4 flex-1">
        {/* Horizontal */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Copy className="w-4 h-4 text-blue-400" />
            Horizontal Scaling
          </h4>
          <CodeBlock code={horizontalScalingCode} language="yaml" showLineNumbers={false} />
        </GlassCard>

        {/* Vertical */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowUp className="w-4 h-4 text-green-400" />
            Vertical Scaling
          </h4>
          <CodeBlock code={verticalScalingCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Sharding */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            Database Sharding
          </h4>
          <CodeBlock code={shardingCode} language="typescript" showLineNumbers={false} />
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
            {/* Auto-scaling demo */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Horizontal Auto-Scaling Demo
              </h5>

              <div className="flex items-end gap-2 h-[140px]">
                {/* Load balancer */}
                <div className="flex flex-col items-center">
                  <motion.div
                    className="w-16 h-20 rounded-lg bg-purple-500/20 border-2 border-purple-500 flex items-center justify-center"
                    animate={scaling ? { scale: [1, 1.05, 1] } : {}}
                  >
                    <Globe className="w-8 h-8 text-purple-400" />
                  </motion.div>
                  <span className="text-[10px] text-white/50 mt-1">Load Balancer</span>
                </div>

                {/* Arrow */}
                <div className="flex items-center px-2">
                  <motion.div
                    className="w-8 h-0.5 bg-white/30"
                    animate={{ scaleX: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                </div>

                {/* Instances */}
                <div className="flex-1 flex gap-2 flex-wrap">
                  {Array.from({ length: instances }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-14 h-16 rounded-lg bg-blue-500/20 border border-blue-500 flex flex-col items-center justify-center"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring' }}
                    >
                      <Server className="w-5 h-5 text-blue-400" />
                      <span className="text-[8px] text-white/50">#{i + 1}</span>
                    </motion.div>
                  ))}

                  {scaling === 'up' && (
                    <motion.div
                      className="w-14 h-16 rounded-lg border-2 border-dashed border-green-500/50 flex items-center justify-center"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <span className="text-green-400 text-xl">+</span>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-xs text-white/50">Instances</div>
                  <div className="text-xl font-bold text-blue-400">{instances}</div>
                </div>
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-xs text-white/50">CPU Load</div>
                  <motion.div
                    className="text-xl font-bold"
                    style={{ color: load > 80 ? '#EF4444' : load > 60 ? '#F59E0B' : '#10b981' }}
                    key={Math.round(load)}
                    initial={{ scale: 1.2 }}
                    animate={{ scale: 1 }}
                  >
                    {Math.round(load)}%
                  </motion.div>
                </div>
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-xs text-white/50">Status</div>
                  <div className="text-sm font-bold text-green-400">
                    {scaling === 'up' ? '↑ Scaling Up' : scaling === 'down' ? '↓ Scaling Down' : 'Stable'}
                  </div>
                </div>
              </div>
            </div>

            {/* Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-matrix-400" />
                Scaling Comparison
              </h5>

              <div className="space-y-2">
                {[
                  {
                    type: 'Horizontal',
                    pros: ['Linear scaling', 'High availability', 'Cost-effective'],
                    cons: ['Complexity', 'State management'],
                    color: '#3B82F6',
                  },
                  {
                    type: 'Vertical',
                    pros: ['Simple', 'No code changes', 'ACID compliance'],
                    cons: ['Hardware limits', 'Single point of failure'],
                    color: '#10b981',
                  },
                  {
                    type: 'Sharding',
                    pros: ['Massive scale', 'Data locality'],
                    cons: ['Complex queries', 'Rebalancing'],
                    color: '#8B5CF6',
                  },
                ].map((strategy, i) => (
                  <motion.div
                    key={strategy.type}
                    className="p-2 rounded-lg bg-white/5 border-l-2"
                    style={{ borderColor: strategy.color }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-xs font-semibold mb-1" style={{ color: strategy.color }}>
                      {strategy.type}
                    </div>
                    <div className="text-[9px] space-y-0.5">
                      {strategy.pros.slice(0, 2).map(p => (
                        <div key={p} className="text-green-400">✓ {p}</div>
                      ))}
                      {strategy.cons.slice(0, 1).map(c => (
                        <div key={c} className="text-red-400">✗ {c}</div>
                      ))}
                    </div>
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
