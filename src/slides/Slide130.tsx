import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, Database, Clock, Shield, Zap, AlertTriangle } from 'lucide-react';

const capTheoremCode = `// CAP Theorem - Pick Two

/**
 * C - Consistency: All nodes see same data at same time
 * A - Availability: Every request gets a response
 * P - Partition Tolerance: System works despite network failures
 * 
 * In distributed systems, you can only guarantee 2 of 3
 */

// CP Systems (Consistency + Partition Tolerance)
// Examples: MongoDB (with majority reads), HBase, Redis Cluster

class CPDatabase {
  async write(key: string, value: any): Promise<void> {
    // Wait for majority of nodes to acknowledge
    const acks = await Promise.all(
      this.nodes.map(node => node.write(key, value))
    );
    
    const successCount = acks.filter(Boolean).length;
    if (successCount < this.nodes.length / 2 + 1) {
      throw new Error('Failed to achieve quorum');
    }
  }
  
  async read(key: string): Promise<any> {
    // Read from majority to ensure consistency
    const responses = await Promise.all(
      this.nodes.map(node => node.read(key))
    );
    
    return this.findMajorityValue(responses);
  }
}

// AP Systems (Availability + Partition Tolerance)
// Examples: Cassandra, DynamoDB, CouchDB

class APDatabase {
  async write(key: string, value: any): Promise<void> {
    // Write to any available node immediately
    const availableNode = this.getAvailableNode();
    await availableNode.write(key, value);
    
    // Eventually propagate to other nodes
    this.replicationQueue.push({ key, value });
  }
  
  async read(key: string): Promise<any> {
    // Read from nearest/fastest node
    const nearestNode = this.getNearestNode();
    return nearestNode.read(key);
    // May not have latest value during partition
  }
}

// CA Systems (Consistency + Availability)
// Only possible when there's no partition (single node)
// Examples: Traditional RDBMS (non-distributed)

class CADatabase {
  // Single node - no partition tolerance
  async transaction(operations: Operation[]): Promise<void> {
    await this.beginTransaction();
    try {
      for (const op of operations) {
        await this.execute(op);
      }
      await this.commit();
    } catch (error) {
      await this.rollback();
      throw error;
    }
  }
}`;

const consensusCode = `// Distributed Consensus Algorithms

// Raft Consensus - Leader Election
class RaftNode {
  state: 'follower' | 'candidate' | 'leader' = 'follower';
  currentTerm = 0;
  votedFor: string | null = null;
  log: LogEntry[] = [];
  
  // Heartbeat timeout triggers election
  startElection() {
    this.currentTerm++;
    this.state = 'candidate';
    this.votedFor = this.id;
    
    let votes = 1; // Vote for self
    
    for (const peer of this.peers) {
      const response = await peer.requestVote({
        term: this.currentTerm,
        candidateId: this.id,
        lastLogIndex: this.log.length - 1,
        lastLogTerm: this.log[this.log.length - 1]?.term,
      });
      
      if (response.voteGranted) votes++;
    }
    
    if (votes > this.peers.length / 2) {
      this.becomeLeader();
    }
  }
  
  // Leader replicates log entries
  appendEntries(entries: LogEntry[]) {
    if (this.state !== 'leader') {
      throw new Error('Not the leader');
    }
    
    // Replicate to followers
    const acks = await Promise.all(
      this.peers.map(peer => peer.appendEntries({
        term: this.currentTerm,
        leaderId: this.id,
        entries,
        leaderCommit: this.commitIndex,
      }))
    );
    
    // Commit once majority acknowledges
    if (acks.filter(Boolean).length > this.peers.length / 2) {
      this.commitIndex = entries[entries.length - 1].index;
    }
  }
}

// Two-Phase Commit (2PC)
class TwoPhaseCommit {
  async execute(participants: Participant[], transaction: Transaction) {
    // Phase 1: Prepare
    const votes = await Promise.all(
      participants.map(p => p.prepare(transaction))
    );
    
    const allReady = votes.every(vote => vote === 'ready');
    
    // Phase 2: Commit or Abort
    if (allReady) {
      await Promise.all(participants.map(p => p.commit(transaction)));
      return { success: true };
    } else {
      await Promise.all(participants.map(p => p.abort(transaction)));
      return { success: false };
    }
  }
}`;

export default function Slide130({ isActive }: { isActive: boolean }) {
  const [activeSection, setActiveSection] = useState<'C' | 'A' | 'P'>('C');
  const [nodes, setNodes] = useState([
    { id: 1, value: 'v1', synced: true },
    { id: 2, value: 'v1', synced: true },
    { id: 3, value: 'v1', synced: true },
  ]);

  useEffect(() => {
    if (!isActive) return;

    const sections = ['C', 'A', 'P'] as const;
    let index = 0;
    const interval = setInterval(() => {
      setActiveSection(sections[index % 3]);
      index++;
    }, 3000);

    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    // Simulate partition and sync
    const interval = setInterval(() => {
      setNodes(prev => {
        const newNodes = [...prev];
        // Randomly desync a node
        const randomNode = Math.floor(Math.random() * 3);
        newNodes[randomNode] = {
          ...newNodes[randomNode],
          value: `v${Math.floor(Math.random() * 100)}`,
          synced: false,
        };

        // Eventually sync back
        setTimeout(() => {
          setNodes(current => 
            current.map(n => ({
              ...n,
              value: 'v42',
              synced: true,
            }))
          );
        }, 1500);

        return newNodes;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="CAP Theorem, Consensus & Partition Tolerance">
        Distributed Systems
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* CAP Theorem */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-purple-400" />
            CAP Theorem
          </h4>
          <CodeBlock code={capTheoremCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Consensus */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-400" />
            Consensus Algorithms
          </h4>
          <CodeBlock code={consensusCode} language="typescript" showLineNumbers={false} />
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
            {/* CAP Triangle */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Network className="w-4 h-4 text-yellow-400" />
                CAP Triangle
              </h5>

              <svg width="100%" height="180" viewBox="0 0 200 180">
                {/* Triangle */}
                <polygon
                  points="100,10 10,170 190,170"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                />

                {/* C - Consistency */}
                <motion.circle
                  cx="100"
                  cy="20"
                  r="25"
                  fill={activeSection === 'C' ? 'rgba(139, 92, 246, 0.4)' : 'rgba(139, 92, 246, 0.15)'}
                  stroke="#8B5CF6"
                  strokeWidth={activeSection === 'C' ? 3 : 1}
                  animate={activeSection === 'C' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />
                <text x="100" y="25" textAnchor="middle" className="text-sm fill-purple-400 font-bold">C</text>
                <text x="100" y="55" textAnchor="middle" className="text-[8px] fill-white/50">Consistency</text>

                {/* A - Availability */}
                <motion.circle
                  cx="20"
                  cy="165"
                  r="25"
                  fill={activeSection === 'A' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(16, 185, 129, 0.15)'}
                  stroke="#10b981"
                  strokeWidth={activeSection === 'A' ? 3 : 1}
                  animate={activeSection === 'A' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />
                <text x="20" y="170" textAnchor="middle" className="text-sm fill-green-400 font-bold">A</text>
                <text x="50" y="160" className="text-[8px] fill-white/50">Availability</text>

                {/* P - Partition Tolerance */}
                <motion.circle
                  cx="180"
                  cy="165"
                  r="25"
                  fill={activeSection === 'P' ? 'rgba(59, 130, 246, 0.4)' : 'rgba(59, 130, 246, 0.15)'}
                  stroke="#3B82F6"
                  strokeWidth={activeSection === 'P' ? 3 : 1}
                  animate={activeSection === 'P' ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5 }}
                />
                <text x="180" y="170" textAnchor="middle" className="text-sm fill-blue-400 font-bold">P</text>
                <text x="150" y="160" className="text-[8px] fill-white/50">Partition</text>

                {/* Database positions */}
                <g>
                  <text x="60" y="85" className="text-[7px] fill-red-400">CP: MongoDB</text>
                  <text x="115" y="85" className="text-[7px] fill-yellow-400">AP: Cassandra</text>
                  <text x="85" y="145" className="text-[7px] fill-pink-400">CA: PostgreSQL*</text>
                </g>
              </svg>
            </div>

            {/* Node simulation */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-matrix-400" />
                Node Synchronization
              </h5>

              <div className="space-y-3">
                {nodes.map((node, i) => (
                  <motion.div
                    key={node.id}
                    className={`p-3 rounded-lg border ${
                      node.synced 
                        ? 'bg-green-500/10 border-green-500/30' 
                        : 'bg-red-500/10 border-red-500/30'
                    }`}
                    animate={!node.synced ? { x: [0, 5, -5, 0] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        <span className="text-xs font-semibold">Node {node.id}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <code className="text-[10px] px-2 py-0.5 bg-black/30 rounded">
                          {node.value}
                        </code>
                        {node.synced ? (
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                        ) : (
                          <motion.div
                            className="w-2 h-2 rounded-full bg-red-500"
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ duration: 0.5, repeat: Infinity }}
                          />
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 text-center text-[10px] text-white/40">
                {nodes.every(n => n.synced) 
                  ? '✓ All nodes synchronized'
                  : '⚠ Network partition detected'}
              </div>
            </div>

            {/* System types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                System Trade-offs
              </h5>

              <div className="space-y-2">
                {[
                  {
                    type: 'CP',
                    name: 'Consistent',
                    db: 'MongoDB, HBase',
                    desc: 'May reject requests during partition',
                    color: '#8B5CF6',
                  },
                  {
                    type: 'AP',
                    name: 'Available',
                    db: 'Cassandra, DynamoDB',
                    desc: 'May return stale data',
                    color: '#10b981',
                  },
                  {
                    type: 'CA',
                    name: 'Single-node',
                    db: 'PostgreSQL, MySQL',
                    desc: 'No partition tolerance',
                    color: '#F59E0B',
                  },
                ].map((system, i) => (
                  <motion.div
                    key={system.type}
                    className="p-2 rounded-lg bg-white/5 border-l-2"
                    style={{ borderColor: system.color }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold" style={{ color: system.color }}>
                        {system.type}
                      </span>
                      <span className="text-[9px] text-white/50">{system.db}</span>
                    </div>
                    <div className="text-[10px] text-white/60 mt-1">{system.desc}</div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 p-2 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
                <div className="text-[10px] text-yellow-400 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  PACELC Theorem
                </div>
                <div className="text-[9px] text-white/50 mt-1">
                  If Partition → C or A; Else → Latency or Consistency
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
