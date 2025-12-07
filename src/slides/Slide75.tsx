import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Triangle, Database, Wifi, Shield, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const capCode = `// CAP Theorem - Pick Two (during network partition)

// Consistency: All nodes see the same data
// Availability: Every request gets a response
// Partition Tolerance: System works despite network issues

// In practice: P is mandatory (networks fail!)
// So we choose between C and A during partitions

// CP Systems (Consistency + Partition Tolerance)
// Examples: MongoDB, Redis Cluster, HBase, Zookeeper
class CPSystem {
  async write(key: string, value: any) {
    // Wait for majority of nodes to acknowledge
    const acks = await Promise.all(
      this.nodes.map(n => n.write(key, value))
    );
    
    const successful = acks.filter(a => a.success);
    if (successful.length < this.quorum) {
      throw new Error('Write failed - insufficient acks');
    }
    
    return { success: true };
  }

  // During partition: writes may fail if quorum unreachable
  // But all successful reads return consistent data
}`;

const apCode = `// AP Systems (Availability + Partition Tolerance)
// Examples: Cassandra, DynamoDB, CouchDB

class APSystem {
  async write(key: string, value: any) {
    // Accept write on any available node
    const node = this.getAvailableNode();
    await node.write(key, value);
    
    // Eventually replicate to other nodes
    this.replicateAsync(key, value);
    
    return { success: true }; // Always available!
  }

  async read(key: string) {
    // Read from any available node
    // May return stale data during partition
    return this.getAvailableNode().read(key);
  }

  // Conflict resolution strategies:
  // - Last Write Wins (LWW) with vector clocks
  // - Merge with CRDTs
  // - Application-level resolution
}

// CRDT Example - Grow-Only Counter
class GCounter {
  private counts: Map<string, number> = new Map();

  increment(nodeId: string) {
    this.counts.set(nodeId, (this.counts.get(nodeId) || 0) + 1);
  }

  merge(other: GCounter) {
    for (const [nodeId, count] of other.counts) {
      this.counts.set(nodeId, 
        Math.max(this.counts.get(nodeId) || 0, count)
      );
    }
  }

  get value(): number {
    return [...this.counts.values()].reduce((a, b) => a + b, 0);
  }
}`;

const pacelpCode = `// PACELC - Extended CAP Theorem
// If Partition: choose Availability or Consistency
// Else (normal operation): choose Latency or Consistency

// PA/EL - Highly Available
// Examples: Cassandra, DynamoDB
// During partition: prioritize Availability
// Normal: prioritize Latency (eventual consistency)

// PC/EC - Strongly Consistent
// Examples: MongoDB, traditional RDBMS
// During partition: prioritize Consistency
// Normal: prioritize Consistency (pay latency cost)

// PA/EC - Compromise
// Examples: Cosmos DB (configurable)
// During partition: stay Available
// Normal: strong Consistency

// Configuration example (Azure Cosmos DB)
const cosmosConfig = {
  consistencyLevel: 'Session', // Options:
  // 'Strong' - linearizable reads
  // 'BoundedStaleness' - max lag guarantee
  // 'Session' - consistent within session
  // 'ConsistentPrefix' - ordered reads
  // 'Eventual' - best performance
};

// Cassandra consistency levels
const cassandraQuery = \`
  SELECT * FROM orders
  WHERE user_id = ?
  WITH CONSISTENCY QUORUM;  -- R + W > N
\`;`;

interface SystemConfig {
  name: string;
  c: number;
  a: number;
  p: boolean;
  type: 'CP' | 'AP' | 'CA';
}

const systems: SystemConfig[] = [
  { name: 'PostgreSQL', c: 100, a: 70, p: false, type: 'CA' },
  { name: 'MongoDB', c: 85, a: 75, p: true, type: 'CP' },
  { name: 'Cassandra', c: 60, a: 100, p: true, type: 'AP' },
  { name: 'Redis Cluster', c: 80, a: 80, p: true, type: 'CP' },
  { name: 'DynamoDB', c: 65, a: 95, p: true, type: 'AP' },
];

export default function Slide75({ isActive }: { isActive: boolean }) {
  const [selectedSystem, setSelectedSystem] = useState(0);
  const [showPartition, setShowPartition] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setSelectedSystem(0);
      setShowPartition(false);
      return;
    }

    const systemInterval = setInterval(() => {
      setSelectedSystem(prev => (prev + 1) % systems.length);
    }, 2000);

    const partitionInterval = setInterval(() => {
      setShowPartition(prev => !prev);
    }, 3000);

    return () => {
      clearInterval(systemInterval);
      clearInterval(partitionInterval);
    };
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Consistency, Availability, Partition Tolerance"
      >
        CAP Theorem
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* CP Systems */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyber-violet-400" />
            CP Systems
          </h4>
          <CodeBlock 
            code={capCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* AP Systems */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Wifi className="w-4 h-4 text-matrix-green-400" />
            AP Systems & CRDTs
          </h4>
          <CodeBlock 
            code={apCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* PACELC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            PACELC Extension
          </h4>
          <CodeBlock 
            code={pacelpCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* CAP Triangle Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Triangle className="w-4 h-4 text-neon-pink-400" />
              CAP Trade-offs
            </h4>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-lg text-xs transition-all ${
              showPartition 
                ? 'bg-red-500/20 border border-red-400/50 text-red-400' 
                : 'bg-matrix-green-500/20 border border-matrix-green-400/50 text-matrix-green-400'
            }`}>
              <AlertTriangle className="w-3 h-3" />
              {showPartition ? 'Network Partition Active' : 'Normal Operation'}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Triangle */}
            <div className="relative h-48 flex items-center justify-center">
              <svg viewBox="0 0 200 180" className="w-full h-full max-w-xs">
                {/* Triangle */}
                <polygon
                  points="100,10 10,170 190,170"
                  fill="none"
                  stroke="rgba(139, 92, 246, 0.3)"
                  strokeWidth="2"
                />
                
                {/* Vertices */}
                <motion.circle
                  cx="100"
                  cy="10"
                  r="12"
                  className="fill-cyber-violet-400"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <motion.circle
                  cx="10"
                  cy="170"
                  r="12"
                  className="fill-matrix-green-400"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.7 }}
                />
                <motion.circle
                  cx="190"
                  cy="170"
                  r="12"
                  className="fill-amber-400"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1.4 }}
                />
                
                {/* Labels */}
                <text x="100" y="0" textAnchor="middle" className="fill-white text-xs font-bold">C</text>
                <text x="0" y="185" textAnchor="middle" className="fill-white text-xs font-bold">A</text>
                <text x="200" y="185" textAnchor="middle" className="fill-white text-xs font-bold">P</text>
                
                {/* Selected system position */}
                <motion.circle
                  cx={systems[selectedSystem].type === 'CP' ? 145 : systems[selectedSystem].type === 'AP' ? 100 : 55}
                  cy={systems[selectedSystem].type === 'CP' ? 90 : systems[selectedSystem].type === 'AP' ? 170 : 90}
                  r="8"
                  className="fill-neon-pink-400"
                  animate={{ 
                    scale: [1, 1.3, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              </svg>
              
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
                <div className="text-sm font-semibold text-white">{systems[selectedSystem].name}</div>
                <div className={`text-xs px-2 py-0.5 rounded ${
                  systems[selectedSystem].type === 'CP' ? 'bg-cyber-violet-400/30 text-cyber-violet-400' :
                  systems[selectedSystem].type === 'AP' ? 'bg-matrix-green-400/30 text-matrix-green-400' :
                  'bg-amber-400/30 text-amber-400'
                }`}>
                  {systems[selectedSystem].type}
                </div>
              </div>
            </div>

            {/* System comparison */}
            <div className="space-y-2">
              {systems.map((system, i) => (
                <motion.div
                  key={system.name}
                  className={`flex items-center gap-4 p-2 rounded-lg transition-all ${
                    i === selectedSystem ? 'bg-white/10 border border-white/20' : 'bg-white/5'
                  }`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  onClick={() => setSelectedSystem(i)}
                >
                  <Database className={`w-4 h-4 ${
                    system.type === 'CP' ? 'text-cyber-violet-400' :
                    system.type === 'AP' ? 'text-matrix-green-400' : 'text-amber-400'
                  }`} />
                  <span className="w-24 text-sm font-medium">{system.name}</span>
                  <div className="flex-1 flex gap-4">
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-white/50">C:</span>
                      <div className="w-16 h-1.5 bg-white/10 rounded">
                        <div 
                          className="h-full bg-cyber-violet-400 rounded"
                          style={{ width: `${system.c}%` }}
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs">
                      <span className="text-white/50">A:</span>
                      <div className="w-16 h-1.5 bg-white/10 rounded">
                        <div 
                          className="h-full bg-matrix-green-400 rounded"
                          style={{ width: `${system.a}%` }}
                        />
                      </div>
                    </div>
                    <span className="text-xs">
                      {system.p ? (
                        <CheckCircle className="w-3 h-3 text-matrix-green-400" />
                      ) : (
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                      )}
                    </span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    system.type === 'CP' ? 'bg-cyber-violet-400/20 text-cyber-violet-400' :
                    system.type === 'AP' ? 'bg-matrix-green-400/20 text-matrix-green-400' :
                    'bg-amber-400/20 text-amber-400'
                  }`}>
                    {system.type}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
