import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Split, Database, Copy, ArrowRight, Zap, Scale } from 'lucide-react';

const shardingCode = `// Horizontal Sharding Strategies

// 1. Range-based Sharding
class RangeSharding {
  private shards = [
    { min: 'A', max: 'M', node: 'shard-1' },
    { min: 'N', max: 'Z', node: 'shard-2' }
  ];

  getShard(key: string): string {
    const firstChar = key[0].toUpperCase();
    const shard = this.shards.find(
      s => firstChar >= s.min && firstChar <= s.max
    );
    return shard?.node ?? 'default';
  }
  
  // Problem: Hotspots if data isn't evenly distributed
}

// 2. Hash-based Sharding
class HashSharding {
  private numShards = 4;

  getShard(key: string): number {
    const hash = this.murmurHash(key);
    return hash % this.numShards;
  }

  // Consistent Hashing (for dynamic scaling)
  private ring: Map<number, string> = new Map();
  
  addNode(nodeId: string, virtualNodes = 100) {
    for (let i = 0; i < virtualNodes; i++) {
      const hash = this.murmurHash(\`\${nodeId}-\${i}\`);
      this.ring.set(hash, nodeId);
    }
  }
}`;

const replicationCode = `// Replication Strategies

// 1. Single-Leader (Primary-Replica)
class SingleLeaderReplication {
  private leader: Node;
  private replicas: Node[];

  async write(data: any) {
    // All writes go to leader
    await this.leader.write(data);
    
    // Sync replication (strong consistency)
    await Promise.all(
      this.replicas.map(r => r.replicate(data))
    );
    
    // OR async replication (better performance)
    this.replicas.forEach(r => r.replicateAsync(data));
  }

  async read() {
    // Can read from any replica (may be stale)
    return this.selectReplica().read();
  }
}

// 2. Multi-Leader (Master-Master)
class MultiLeaderReplication {
  private leaders: Node[];
  
  async write(data: any) {
    // Write to nearest leader
    const leader = this.getNearestLeader();
    await leader.write(data);
    
    // Async replicate to other leaders
    // Conflict resolution needed!
  }
}

// 3. Leaderless (Dynamo-style)
class LeaderlessReplication {
  async write(key: string, value: any) {
    // Write to W nodes
    const writeNodes = this.selectNodes(key, this.W);
    await Promise.all(writeNodes.map(n => n.write(key, value)));
  }

  async read(key: string) {
    // Read from R nodes, take newest
    const readNodes = this.selectNodes(key, this.R);
    const values = await Promise.all(readNodes.map(n => n.read(key)));
    return this.resolveConflicts(values);
  }
  // Quorum: W + R > N for consistency
}`;

const partitionCode = `-- PostgreSQL Table Partitioning

-- Range Partitioning (by date)
CREATE TABLE orders (
    id BIGSERIAL,
    customer_id INT,
    created_at TIMESTAMP,
    total DECIMAL(10,2)
) PARTITION BY RANGE (created_at);

-- Create partitions
CREATE TABLE orders_2024_q1 PARTITION OF orders
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');

CREATE TABLE orders_2024_q2 PARTITION OF orders
    FOR VALUES FROM ('2024-04-01') TO ('2024-07-01');

-- List Partitioning (by region)
CREATE TABLE customers (
    id SERIAL,
    name TEXT,
    region TEXT
) PARTITION BY LIST (region);

CREATE TABLE customers_us PARTITION OF customers
    FOR VALUES IN ('US', 'CA');

CREATE TABLE customers_eu PARTITION OF customers
    FOR VALUES IN ('UK', 'DE', 'FR');

-- Hash Partitioning (even distribution)
CREATE TABLE events (
    id UUID,
    user_id INT,
    data JSONB
) PARTITION BY HASH (user_id);

CREATE TABLE events_0 PARTITION OF events
    FOR VALUES WITH (MODULUS 4, REMAINDER 0);
CREATE TABLE events_1 PARTITION OF events
    FOR VALUES WITH (MODULUS 4, REMAINDER 1);`;

interface ShardNode {
  id: string;
  data: number;
  active: boolean;
}

const shardNodes: ShardNode[] = [
  { id: 'Shard 1', data: 25, active: true },
  { id: 'Shard 2', data: 30, active: true },
  { id: 'Shard 3', data: 20, active: true },
  { id: 'Shard 4', data: 25, active: true },
];

export default function Slide76({ isActive }: { isActive: boolean }) {
  const [replicating, setReplicating] = useState<number | null>(null);
  const [dataFlow, setDataFlow] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setReplicating(null);
      setDataFlow(0);
      return;
    }

    const repInterval = setInterval(() => {
      setReplicating(prev => {
        if (prev === null) return 0;
        if (prev >= 3) return null;
        return prev + 1;
      });
    }, 600);

    const flowInterval = setInterval(() => {
      setDataFlow(prev => (prev + 1) % 100);
    }, 50);

    return () => {
      clearInterval(repInterval);
      clearInterval(flowInterval);
    };
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Horizontal Scaling Strategies"
      >
        Sharding & Replication
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Sharding */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Split className="w-4 h-4 text-cyber-violet-400" />
            Sharding Strategies
          </h4>
          <CodeBlock 
            code={shardingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Replication */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Copy className="w-4 h-4 text-matrix-green-400" />
            Replication Patterns
          </h4>
          <CodeBlock 
            code={replicationCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* PostgreSQL Partitioning */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            Table Partitioning
          </h4>
          <CodeBlock 
            code={partitionCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Scale className="w-4 h-4 text-neon-pink-400" />
            Sharding & Replication Visualization
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sharding diagram */}
            <div>
              <div className="text-xs text-white/50 mb-3 text-center">Hash-Based Sharding</div>
              <div className="flex items-center justify-center gap-4">
                {/* Router */}
                <motion.div
                  className="w-16 h-16 rounded-xl bg-cyber-violet-500/30 border-2 border-cyber-violet-400 flex items-center justify-center"
                  animate={{ 
                    boxShadow: ['0 0 0 rgba(139,92,246,0)', '0 0 20px rgba(139,92,246,0.5)', '0 0 0 rgba(139,92,246,0)']
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-xs text-center">
                    <Zap className="w-4 h-4 mx-auto text-cyber-violet-400" />
                    <span className="text-cyber-violet-400">Router</span>
                  </div>
                </motion.div>

                {/* Arrows */}
                <div className="flex flex-col gap-2">
                  {shardNodes.map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        x: dataFlow > i * 25 && dataFlow < (i + 1) * 25 ? [0, 10, 0] : 0,
                        opacity: dataFlow > i * 25 && dataFlow < (i + 1) * 25 ? 1 : 0.3,
                      }}
                    >
                      <ArrowRight className="w-4 h-4 text-matrix-green-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Shards */}
                <div className="space-y-2">
                  {shardNodes.map((shard, i) => (
                    <motion.div
                      key={shard.id}
                      className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Database className="w-4 h-4 text-matrix-green-400" />
                      <span className="text-xs font-mono">{shard.id}</span>
                      <div className="w-12 h-1.5 bg-white/10 rounded overflow-hidden">
                        <div 
                          className="h-full bg-matrix-green-400 rounded"
                          style={{ width: `${shard.data}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-white/50">{shard.data}%</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Replication diagram */}
            <div>
              <div className="text-xs text-white/50 mb-3 text-center">Leader-Follower Replication</div>
              <div className="flex items-start justify-center gap-6">
                {/* Leader */}
                <div className="flex flex-col items-center">
                  <motion.div
                    className="w-16 h-16 rounded-xl bg-amber-500/30 border-2 border-amber-400 flex items-center justify-center"
                    animate={{
                      boxShadow: replicating !== null 
                        ? ['0 0 0 rgba(251,191,36,0)', '0 0 20px rgba(251,191,36,0.5)', '0 0 0 rgba(251,191,36,0)']
                        : 'none'
                    }}
                    transition={{ duration: 0.5, repeat: replicating !== null ? Infinity : 0 }}
                  >
                    <div className="text-center">
                      <Database className="w-5 h-5 mx-auto text-amber-400" />
                      <span className="text-xs text-amber-400">Leader</span>
                    </div>
                  </motion.div>
                  <div className="text-[10px] text-white/40 mt-1">Writes</div>
                </div>

                {/* Replication arrows */}
                <div className="flex flex-col gap-3 pt-3">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="flex items-center"
                      animate={{
                        opacity: replicating === i ? 1 : 0.3,
                        x: replicating === i ? [0, 10, 0] : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowRight className={`w-6 h-6 ${
                        replicating === i ? 'text-amber-400' : 'text-white/20'
                      }`} />
                    </motion.div>
                  ))}
                </div>

                {/* Replicas */}
                <div className="space-y-2">
                  {['Replica 1', 'Replica 2', 'Replica 3'].map((name, i) => (
                    <motion.div
                      key={name}
                      className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                        replicating === i 
                          ? 'bg-matrix-green-500/20 border-matrix-green-400' 
                          : 'bg-white/5 border-white/10'
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      <Copy className={`w-4 h-4 ${
                        replicating === i ? 'text-matrix-green-400' : 'text-white/50'
                      }`} />
                      <span className="text-xs font-mono">{name}</span>
                    </motion.div>
                  ))}
                  <div className="text-[10px] text-white/40 text-center mt-1">Reads</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="p-3 rounded-lg bg-cyber-violet-500/10 border border-cyber-violet-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Split className="w-4 h-4 text-cyber-violet-400" />
                <span className="text-sm font-semibold text-cyber-violet-400">Sharding</span>
              </div>
              <div className="text-xs text-white/60 space-y-1">
                <div>✓ Horizontal write scaling</div>
                <div>✓ Distribute data across nodes</div>
                <div>✗ Cross-shard queries expensive</div>
                <div>✗ Resharding is complex</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Copy className="w-4 h-4 text-matrix-green-400" />
                <span className="text-sm font-semibold text-matrix-green-400">Replication</span>
              </div>
              <div className="text-xs text-white/60 space-y-1">
                <div>✓ Read scaling</div>
                <div>✓ High availability (failover)</div>
                <div>✓ Geographic distribution</div>
                <div>✗ Write bottleneck on leader</div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
