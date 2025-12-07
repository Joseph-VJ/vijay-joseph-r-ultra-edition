import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, ArrowDown, RefreshCw, Database, Zap, Clock } from 'lucide-react';

const lsmCode = `// LSM Tree Architecture
// Used by: RocksDB, LevelDB, Cassandra, HBase

interface LSMTree {
  memTable: MemTable;         // In-memory sorted structure
  immutableMemTable: MemTable; // Frozen, being flushed
  levels: Level[];            // On-disk sorted runs
}

class MemTable {
  // Red-Black Tree or Skip List in memory
  private tree: SortedMap<Key, Value>;
  private size: number = 0;
  private maxSize: number = 64 * 1024 * 1024; // 64MB

  put(key: Key, value: Value): void {
    this.tree.set(key, value);
    this.size += key.length + value.length;
    
    if (this.size >= this.maxSize) {
      // Trigger flush to disk
      this.freeze();
    }
  }

  get(key: Key): Value | null {
    return this.tree.get(key);
  }

  private freeze(): void {
    // Convert to immutable, create new memTable
    // Background thread flushes to Level 0
  }
}`;

const compactionCode = `// Compaction Process
class Compaction {
  // Level-based compaction (LevelDB/RocksDB)
  async levelCompaction(level: number): Promise<void> {
    const filesToCompact = this.selectFiles(level);
    const overlappingFiles = this.getOverlapping(level + 1);
    
    // Merge-sort files from level N and N+1
    const merged = await this.mergeIterators(
      filesToCompact.map(f => f.iterator()),
      overlappingFiles.map(f => f.iterator())
    );
    
    // Write new sorted runs to level N+1
    const newFiles = await this.writeSSTable(merged, level + 1);
    
    // Atomically update manifest
    await this.manifest.apply({
      delete: [...filesToCompact, ...overlappingFiles],
      add: newFiles
    });
  }

  // Size-tiered compaction (Cassandra)
  async sizeCompaction(): Promise<void> {
    // Group SSTables by similar size
    // Merge groups when they reach threshold
    const groups = this.groupBySize(this.sstables);
    
    for (const group of groups) {
      if (group.length >= 4) { // Min files to compact
        await this.mergeGroup(group);
      }
    }
  }
}`;

const readWriteCode = `// Read/Write Path
class LSMTree {
  // Write path: Always append (fast!)
  async write(key: Key, value: Value): Promise<void> {
    // 1. Write to WAL (Write-Ahead Log) for durability
    await this.wal.append({ type: 'PUT', key, value });
    
    // 2. Write to memTable (in-memory)
    this.memTable.put(key, value);
    
    // Writes are O(1) amortized!
  }

  // Read path: Check all levels
  async read(key: Key): Promise<Value | null> {
    // 1. Check memTable (newest data)
    let value = this.memTable.get(key);
    if (value !== null) return value;
    
    // 2. Check immutable memTable
    if (this.immutableMemTable) {
      value = this.immutableMemTable.get(key);
      if (value !== null) return value;
    }
    
    // 3. Check levels from newest to oldest
    for (const level of this.levels) {
      // Use Bloom filters for fast negative lookups
      for (const sstable of level.sstables) {
        if (!sstable.bloomFilter.mightContain(key)) {
          continue; // Definitely not in this file
        }
        
        value = await sstable.get(key);
        if (value !== null) return value;
      }
    }
    
    return null; // Not found
  }
}`;

interface LSMLevel {
  name: string;
  files: number;
  size: string;
  type: 'memory' | 'disk';
}

const lsmLevels: LSMLevel[] = [
  { name: 'MemTable', files: 1, size: '64 MB', type: 'memory' },
  { name: 'L0', files: 4, size: '256 MB', type: 'disk' },
  { name: 'L1', files: 10, size: '2.5 GB', type: 'disk' },
  { name: 'L2', files: 100, size: '25 GB', type: 'disk' },
  { name: 'L3', files: 1000, size: '250 GB', type: 'disk' },
];

export default function Slide72({ isActive }: { isActive: boolean }) {
  const [compactingLevel, setCompactingLevel] = useState<number | null>(null);
  const [writePosition, setWritePosition] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCompactingLevel(null);
      setWritePosition(0);
      return;
    }

    // Animate compaction
    const compactInterval = setInterval(() => {
      setCompactingLevel(prev => {
        if (prev === null) return 0;
        if (prev >= lsmLevels.length - 2) return null;
        return prev + 1;
      });
    }, 1500);

    // Animate writes
    const writeInterval = setInterval(() => {
      setWritePosition(prev => (prev + 1) % 100);
    }, 50);

    return () => {
      clearInterval(compactInterval);
      clearInterval(writeInterval);
    };
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Write-Optimized Storage Engines"
      >
        LSM Tree Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* LSM Structure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyber-violet-400" />
            LSM Tree Structure
          </h4>
          <CodeBlock 
            code={lsmCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Compaction */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-matrix-green-400" />
            Compaction
          </h4>
          <CodeBlock 
            code={compactionCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Read/Write Path */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            Read/Write Path
          </h4>
          <CodeBlock 
            code={readWriteCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* LSM Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-neon-pink-400" />
            LSM Tree Levels & Compaction
          </h4>

          <div className="space-y-3">
            {lsmLevels.map((level, i) => (
              <motion.div
                key={level.name}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className={`flex items-center gap-4 p-3 rounded-lg border transition-all duration-300 ${
                  compactingLevel === i
                    ? 'bg-amber-500/20 border-amber-400 shadow-lg shadow-amber-400/20'
                    : level.type === 'memory'
                    ? 'bg-matrix-green-500/10 border-matrix-green-400/30'
                    : 'bg-white/5 border-white/10'
                }`}>
                  {/* Level name */}
                  <div className="w-24 font-mono text-sm">
                    <span className={level.type === 'memory' ? 'text-matrix-green-400' : 'text-cyber-violet-400'}>
                      {level.name}
                    </span>
                    <div className="text-[10px] text-white/40 uppercase">{level.type}</div>
                  </div>

                  {/* Files visualization */}
                  <div className="flex-1 flex items-center gap-1">
                    {[...Array(Math.min(level.files, 15))].map((_, j) => (
                      <motion.div
                        key={j}
                        className={`h-6 rounded transition-all duration-300 ${
                          level.type === 'memory' 
                            ? 'bg-matrix-green-400/60' 
                            : 'bg-cyber-violet-400/60'
                        }`}
                        style={{ width: `${100 / Math.min(level.files, 15)}%` }}
                        animate={{
                          opacity: compactingLevel === i ? [0.3, 1, 0.3] : 1,
                        }}
                        transition={{
                          duration: 0.5,
                          repeat: compactingLevel === i ? Infinity : 0,
                          delay: j * 0.05,
                        }}
                      />
                    ))}
                    {level.files > 15 && (
                      <span className="text-xs text-white/40">+{level.files - 15}</span>
                    )}
                  </div>

                  {/* Size */}
                  <div className="w-20 text-right">
                    <span className="text-sm font-mono text-white/60">{level.size}</span>
                  </div>

                  {/* Compaction arrow */}
                  {compactingLevel === i && i < lsmLevels.length - 1 && (
                    <motion.div
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10"
                      animate={{ y: [0, 5, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <ArrowDown className="w-6 h-6 text-amber-400" />
                    </motion.div>
                  )}
                </div>

                {/* Write animation for memTable */}
                {i === 0 && (
                  <motion.div
                    className="absolute left-28 top-1/2 -translate-y-1/2 h-2 w-2 bg-matrix-green-400 rounded-full shadow-lg shadow-matrix-green-400/50"
                    animate={{ x: `${writePosition}%` }}
                    transition={{ duration: 0.05 }}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {/* Comparison */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-4 h-4 text-matrix-green-400" />
                <span className="text-sm font-semibold text-matrix-green-400">Write-Optimized</span>
              </div>
              <div className="text-xs text-white/60">
                Sequential writes to disk (very fast). Writes are O(1) amortized.
                Ideal for write-heavy workloads.
              </div>
            </div>
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-400/30">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">Read Trade-off</span>
              </div>
              <div className="text-xs text-white/60">
                Reads may check multiple levels. Mitigated by Bloom filters,
                caching, and regular compaction.
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
