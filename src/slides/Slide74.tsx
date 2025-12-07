import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Lock, Shield, Eye, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const acidCode = `// ACID Properties Explained

// Atomicity: All or nothing
async function transferMoney(from: Account, to: Account, amount: number) {
  const tx = await db.beginTransaction();
  
  try {
    await tx.execute('UPDATE accounts SET balance = balance - ? WHERE id = ?', [amount, from.id]);
    await tx.execute('UPDATE accounts SET balance = balance + ? WHERE id = ?', [amount, to.id]);
    
    // Both succeed or both fail
    await tx.commit();
  } catch (error) {
    // Roll back all changes
    await tx.rollback();
    throw error;
  }
}

// Consistency: Valid state to valid state
// - Constraints: NOT NULL, UNIQUE, CHECK, FK
// - Triggers validate business rules
// - Application-level validation

// Durability: Committed = Permanent
// - Write-Ahead Logging (WAL)
// - fsync() to disk before commit
// - Replication for disaster recovery`;

const isolationCode = `-- Transaction Isolation Levels
-- From weakest to strongest

-- READ UNCOMMITTED (dirty reads allowed)
SET TRANSACTION ISOLATION LEVEL READ UNCOMMITTED;
-- Can see uncommitted changes from other transactions

-- READ COMMITTED (default in PostgreSQL)
SET TRANSACTION ISOLATION LEVEL READ COMMITTED;
-- Only sees committed data, but may see different
-- data on each read (non-repeatable reads)

-- REPEATABLE READ (default in MySQL InnoDB)
SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;
-- Same query returns same results within transaction
-- But phantom rows can appear (new inserts)

-- SERIALIZABLE (strongest, slowest)
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
-- Complete isolation, as if running sequentially
-- May get serialization failures (retry needed)

-- PostgreSQL example with explicit locking
BEGIN;
SELECT * FROM accounts WHERE id = 123 FOR UPDATE;
-- Row is now locked, others must wait
UPDATE accounts SET balance = balance - 100 WHERE id = 123;
COMMIT;`;

const lockingCode = `// Locking Mechanisms

// 1. Row-Level Locks (most common)
interface RowLock {
  mode: 'SHARED' | 'EXCLUSIVE';
  // SHARED: Multiple readers OK
  // EXCLUSIVE: Single writer, blocks all
}

// 2. Optimistic Locking (versioning)
class OptimisticLock {
  async update(entity: Entity, changes: Partial<Entity>) {
    const result = await db.execute(\`
      UPDATE entities 
      SET data = ?, version = version + 1
      WHERE id = ? AND version = ?
    \`, [changes, entity.id, entity.version]);
    
    if (result.affectedRows === 0) {
      throw new ConcurrencyError('Version mismatch');
    }
  }
}

// 3. Pessimistic Locking
class PessimisticLock {
  async lockForUpdate(id: string): Promise<Entity> {
    return db.query(\`
      SELECT * FROM entities 
      WHERE id = $1 
      FOR UPDATE NOWAIT  -- Fail immediately if locked
    \`, [id]);
  }
}

// 4. MVCC (Multi-Version Concurrency Control)
// - Each transaction sees a snapshot
// - Writers don't block readers
// - Old versions garbage collected`;

const isolationLevels = [
  { 
    level: 'Read Uncommitted', 
    dirtyRead: true, 
    nonRepeatable: true, 
    phantom: true,
    performance: 100 
  },
  { 
    level: 'Read Committed', 
    dirtyRead: false, 
    nonRepeatable: true, 
    phantom: true,
    performance: 85 
  },
  { 
    level: 'Repeatable Read', 
    dirtyRead: false, 
    nonRepeatable: false, 
    phantom: true,
    performance: 70 
  },
  { 
    level: 'Serializable', 
    dirtyRead: false, 
    nonRepeatable: false, 
    phantom: false,
    performance: 50 
  },
];

export default function Slide74({ isActive }: { isActive: boolean }) {
  const [activeLevel, setActiveLevel] = useState(1); // Default to Read Committed

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setActiveLevel(prev => (prev + 1) % isolationLevels.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Atomicity, Consistency, Isolation, Durability"
      >
        ACID Transactions
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* ACID Properties */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-cyber-violet-400" />
            ACID Properties
          </h4>
          <CodeBlock 
            code={acidCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Isolation Levels */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-matrix-green-400" />
            Isolation Levels
          </h4>
          <CodeBlock 
            code={isolationCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Locking */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-400" />
            Locking Mechanisms
          </h4>
          <CodeBlock 
            code={lockingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Isolation Level Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-neon-pink-400" />
            Isolation Level Comparison
          </h4>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-3">Isolation Level</th>
                  <th className="text-center py-2 px-3">Dirty Read</th>
                  <th className="text-center py-2 px-3">Non-Repeatable</th>
                  <th className="text-center py-2 px-3">Phantom</th>
                  <th className="text-center py-2 px-3">Performance</th>
                </tr>
              </thead>
              <tbody>
                {isolationLevels.map((level, i) => (
                  <motion.tr
                    key={level.level}
                    className={`border-b border-white/5 transition-all duration-300 ${
                      i === activeLevel ? 'bg-cyber-violet-500/20' : ''
                    }`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <td className={`py-3 px-3 font-semibold ${
                      i === activeLevel ? 'text-cyber-violet-400' : 'text-white/70'
                    }`}>
                      {level.level}
                    </td>
                    <td className="text-center py-3 px-3">
                      {level.dirtyRead ? (
                        <AlertTriangle className="w-4 h-4 text-red-400 mx-auto" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-matrix-green-400 mx-auto" />
                      )}
                    </td>
                    <td className="text-center py-3 px-3">
                      {level.nonRepeatable ? (
                        <AlertTriangle className="w-4 h-4 text-amber-400 mx-auto" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-matrix-green-400 mx-auto" />
                      )}
                    </td>
                    <td className="text-center py-3 px-3">
                      {level.phantom ? (
                        <AlertTriangle className="w-4 h-4 text-orange-400 mx-auto" />
                      ) : (
                        <CheckCircle className="w-4 h-4 text-matrix-green-400 mx-auto" />
                      )}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full rounded-full ${
                              level.performance > 80 ? 'bg-matrix-green-400' :
                              level.performance > 60 ? 'bg-amber-400' : 'bg-red-400'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${level.performance}%` }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                          />
                        </div>
                        <span className="text-xs text-white/50 w-8">{level.performance}%</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ACID visualization */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { letter: 'A', label: 'Atomicity', desc: 'All or nothing', icon: '⚛️' },
              { letter: 'C', label: 'Consistency', desc: 'Valid states only', icon: '✓' },
              { letter: 'I', label: 'Isolation', desc: 'Transactions isolated', icon: '🔒' },
              { letter: 'D', label: 'Durability', desc: 'Committed = permanent', icon: '💾' },
            ].map((acid, i) => (
              <motion.div
                key={acid.letter}
                className="text-center p-3 rounded-lg bg-gradient-to-br from-cyber-violet-500/20 to-neon-pink-500/20 border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-2xl font-bold text-cyber-violet-400 mb-1">{acid.letter}</div>
                <div className="text-sm font-semibold text-white">{acid.label}</div>
                <div className="text-xs text-white/50">{acid.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
