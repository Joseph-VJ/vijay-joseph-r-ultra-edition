import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Search, GitBranch, ArrowRight, Clock, Zap, AlertTriangle } from 'lucide-react';

const explainCode = `-- Query Optimization & Execution Plans
-- PostgreSQL EXPLAIN ANALYZE

EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)
SELECT 
    u.name,
    COUNT(o.id) as order_count,
    SUM(o.total) as total_spent
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE u.created_at > '2024-01-01'
  AND u.status = 'active'
GROUP BY u.id, u.name
HAVING COUNT(o.id) > 5
ORDER BY total_spent DESC
LIMIT 10;

/* Output:
Limit  (cost=1234.56..1234.58 rows=10)
  ->  Sort  (cost=1234.56..1237.89 rows=1332)
        Sort Key: sum(o.total) DESC
        ->  HashAggregate  (cost=1189.45..1215.78)
              Filter: (count(o.id) > 5)
              ->  Hash Left Join  (cost=345.67..1089.12)
                    Hash Cond: (u.id = o.user_id)
                    ->  Index Scan using idx_users_status_created
                          Index Cond: ((status = 'active') 
                            AND (created_at > '2024-01-01'))
                    ->  Hash  (cost=234.56..234.56 rows=8890)
                          ->  Seq Scan on orders o
*/`;

const optimizerCode = `// Query Optimizer Internals
class QueryOptimizer {
  optimize(queryTree: QueryTree): ExecutionPlan {
    // 1. Parse & validate query
    const parsed = this.parser.parse(queryTree);
    
    // 2. Generate all possible plans
    const plans = this.generatePlans(parsed);
    
    // 3. Estimate cost for each plan
    const costedPlans = plans.map(plan => ({
      plan,
      cost: this.estimateCost(plan)
    }));
    
    // 4. Select minimum cost plan
    return costedPlans.reduce((min, curr) => 
      curr.cost < min.cost ? curr : min
    ).plan;
  }

  estimateCost(plan: Plan): number {
    // Cost = I/O cost + CPU cost
    const ioCost = this.estimateIO(plan);
    const cpuCost = this.estimateCPU(plan);
    
    return ioCost * IO_COST_FACTOR + cpuCost * CPU_COST_FACTOR;
  }

  estimateCardinality(table: Table, predicates: Predicate[]) {
    // Use table statistics
    const stats = this.catalog.getStats(table);
    let selectivity = 1.0;
    
    for (const pred of predicates) {
      if (pred.column in stats.histograms) {
        selectivity *= this.histogramSelectivity(pred);
      } else {
        selectivity *= this.defaultSelectivity(pred);
      }
    }
    
    return Math.round(stats.rowCount * selectivity);
  }
}`;

const joinCode = `-- Join Algorithms Comparison

-- 1. Nested Loop Join (good for small tables)
-- For each row in outer, scan inner table
-- O(n * m) - but great with index on inner

-- 2. Hash Join (good for large tables)
-- Build hash table from smaller table
-- Probe with larger table
-- O(n + m) - requires memory for hash table

-- 3. Merge Join (good for sorted data)
-- Both inputs must be sorted on join key
-- Single pass through both tables
-- O(n log n + m log m) - or O(n + m) if pre-sorted

-- Force specific join type (debugging only!)
SELECT /*+ USE_HASH(orders) */ *
FROM users u
JOIN orders o ON u.id = o.user_id;

-- Analyze join performance
EXPLAIN (ANALYZE, TIMING)
SELECT * FROM users u
JOIN orders o ON u.id = o.user_id
WHERE u.status = 'active';

-- Index recommendations
CREATE INDEX CONCURRENTLY idx_orders_user_id 
ON orders (user_id) 
INCLUDE (total, status);`;

const planSteps = [
  { name: 'Parse', desc: 'Validate SQL syntax', color: 'bg-blue-400' },
  { name: 'Analyze', desc: 'Resolve table/column names', color: 'bg-purple-400' },
  { name: 'Rewrite', desc: 'Apply query transformations', color: 'bg-pink-400' },
  { name: 'Plan', desc: 'Generate execution plans', color: 'bg-amber-400' },
  { name: 'Optimize', desc: 'Select lowest cost plan', color: 'bg-matrix-green-400' },
  { name: 'Execute', desc: 'Run the chosen plan', color: 'bg-cyan-400' },
];

export default function Slide73({ isActive }: { isActive: boolean }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCurrentStep(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % planSteps.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Execution Plans, Cost Models & Join Algorithms"
      >
        Query Optimization
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* EXPLAIN ANALYZE */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-cyber-violet-400" />
            EXPLAIN ANALYZE
          </h4>
          <CodeBlock 
            code={explainCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Query Optimizer */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-matrix-green-400" />
            Query Optimizer
          </h4>
          <CodeBlock 
            code={optimizerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Join Algorithms */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Join Algorithms
          </h4>
          <CodeBlock 
            code={joinCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Query Pipeline Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-neon-pink-400" />
            Query Processing Pipeline
          </h4>

          <div className="flex items-center justify-between">
            {planSteps.map((step, i) => (
              <motion.div
                key={step.name}
                className="flex-1 relative"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <motion.div
                  className={`flex flex-col items-center transition-all duration-300 ${
                    i === currentStep ? 'scale-110' : ''
                  }`}
                  animate={{
                    filter: i === currentStep ? 'brightness(1.3)' : 'brightness(1)',
                  }}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${step.color} ${
                    i <= currentStep ? 'opacity-100' : 'opacity-40'
                  } transition-opacity duration-300`}>
                    {i + 1}
                  </div>
                  <div className={`mt-2 text-xs font-semibold ${
                    i === currentStep ? 'text-white' : 'text-white/60'
                  }`}>
                    {step.name}
                  </div>
                  <div className="text-[10px] text-white/40 text-center mt-1">
                    {step.desc}
                  </div>
                </motion.div>

                {i < planSteps.length - 1 && (
                  <motion.div
                    className="absolute top-6 right-0 translate-x-1/2"
                    animate={{
                      x: i < currentStep ? [0, 5, 0] : 0,
                      opacity: i < currentStep ? 1 : 0.3,
                    }}
                    transition={{ duration: 0.5, repeat: i < currentStep ? Infinity : 0 }}
                  >
                    <ArrowRight className={`w-5 h-5 ${
                      i < currentStep ? 'text-matrix-green-400' : 'text-white/20'
                    }`} />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Join comparison */}
          <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/10">
            {[
              { 
                name: 'Nested Loop', 
                best: 'Small tables, indexed inner', 
                complexity: 'O(n×m)',
                icon: '🔄'
              },
              { 
                name: 'Hash Join', 
                best: 'Large tables, equality joins', 
                complexity: 'O(n+m)',
                icon: '#️⃣'
              },
              { 
                name: 'Merge Join', 
                best: 'Pre-sorted data', 
                complexity: 'O(n+m)',
                icon: '🔀'
              },
            ].map((join, i) => (
              <motion.div
                key={join.name}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{join.icon}</span>
                  <span className="text-sm font-semibold text-cyber-violet-400">{join.name}</span>
                </div>
                <div className="text-xs text-white/50 mb-2">{join.best}</div>
                <div className="text-sm font-mono text-matrix-green-400">{join.complexity}</div>
              </motion.div>
            ))}
          </div>

          {/* Anti-patterns */}
          <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-400/30 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-white/70">
              <span className="font-semibold text-red-400">Common Anti-patterns: </span>
              SELECT * (fetches unused columns), Missing indexes on WHERE/JOIN columns, 
              N+1 queries in loops, LIKE '%term%' (can't use index), Functions on indexed columns
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
