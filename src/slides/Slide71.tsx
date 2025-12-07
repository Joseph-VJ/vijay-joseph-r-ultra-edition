import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, Search, Plus, ArrowDown, ArrowRight } from 'lucide-react';

const btreeCode = `// B-Tree Node Structure
interface BTreeNode<K, V> {
  keys: K[];           // Sorted keys
  values: V[];         // Values (only in leaf nodes)
  children: BTreeNode<K, V>[];  // Child pointers
  isLeaf: boolean;
  
  // B-Tree Order: max keys = order - 1
  // Internal nodes: ceil(order/2) - 1 minimum keys
}

class BTree<K, V> {
  private root: BTreeNode<K, V>;
  private order: number; // Branching factor (typically 100-1000)

  search(key: K): V | null {
    return this.searchNode(this.root, key);
  }

  private searchNode(node: BTreeNode<K, V>, key: K): V | null {
    let i = 0;
    
    // Binary search within node
    while (i < node.keys.length && key > node.keys[i]) {
      i++;
    }
    
    // Found the key
    if (i < node.keys.length && key === node.keys[i]) {
      return node.isLeaf ? node.values[i] : this.searchNode(node.children[i + 1], key);
    }
    
    // Key not found, go to child
    if (node.isLeaf) {
      return null; // Not found
    }
    
    return this.searchNode(node.children[i], key);
  }
}`;

const insertCode = `// B-Tree Insertion with Split
insert(key: K, value: V): void {
  const root = this.root;
  
  // If root is full, split it
  if (root.keys.length === this.order - 1) {
    const newRoot = this.createNode(false);
    newRoot.children[0] = root;
    this.splitChild(newRoot, 0);
    this.root = newRoot;
    this.insertNonFull(newRoot, key, value);
  } else {
    this.insertNonFull(root, key, value);
  }
}

private splitChild(parent: BTreeNode<K, V>, index: number) {
  const fullChild = parent.children[index];
  const mid = Math.floor((this.order - 1) / 2);
  
  // Create new sibling node
  const newChild = this.createNode(fullChild.isLeaf);
  
  // Move upper half of keys to new sibling
  newChild.keys = fullChild.keys.splice(mid + 1);
  if (fullChild.isLeaf) {
    newChild.values = fullChild.values.splice(mid + 1);
  } else {
    newChild.children = fullChild.children.splice(mid + 1);
  }
  
  // Promote middle key to parent
  const promotedKey = fullChild.keys.pop()!;
  parent.keys.splice(index, 0, promotedKey);
  parent.children.splice(index + 1, 0, newChild);
}`;

const indexCode = `-- PostgreSQL Index Types
-- B-Tree Index (default, most common)
CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_orders_composite ON orders (user_id, created_at DESC);

-- Unique B-Tree Index
CREATE UNIQUE INDEX idx_users_unique_email ON users (email);

-- Partial Index (for frequently filtered subsets)
CREATE INDEX idx_orders_pending ON orders (created_at)
WHERE status = 'pending';

-- Covering Index (includes all columns needed)
CREATE INDEX idx_orders_covering ON orders (user_id)
INCLUDE (total_amount, status);

-- Expression Index
CREATE INDEX idx_users_lower_email ON users (LOWER(email));

-- EXPLAIN ANALYZE to see index usage
EXPLAIN ANALYZE
SELECT * FROM orders
WHERE user_id = 123
ORDER BY created_at DESC
LIMIT 10;

-- Output shows:
-- Index Scan using idx_orders_composite
-- on orders  (cost=0.43..8.45 rows=10)`;

interface TreeNode {
  keys: number[];
  children?: TreeNode[];
  highlight?: boolean;
}

const sampleTree: TreeNode = {
  keys: [50],
  children: [
    { keys: [20, 35], children: [
      { keys: [10, 15] },
      { keys: [25, 30] },
      { keys: [40, 45] },
    ]},
    { keys: [70, 85], children: [
      { keys: [55, 60] },
      { keys: [75, 80] },
      { keys: [90, 95] },
    ]},
  ],
};

export default function Slide71({ isActive }: { isActive: boolean }) {
  const [searchPath, setSearchPath] = useState<number[]>([]);
  const [searchKey, setSearchKey] = useState(75);

  useEffect(() => {
    if (!isActive) {
      setSearchPath([]);
      return;
    }

    // Simulate search path animation
    const paths = [0, 1, 1]; // Path to find 75
    let index = 0;

    const interval = setInterval(() => {
      if (index <= paths.length) {
        setSearchPath(paths.slice(0, index));
        index++;
      } else {
        index = 0;
        setSearchPath([]);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  const renderNode = (node: TreeNode, level: number, path: number[]) => {
    const isInPath = searchPath.length > level && 
      JSON.stringify(path.slice(0, searchPath.length)) === JSON.stringify(searchPath.slice(0, path.length));
    const isTarget = node.keys.includes(searchKey) && searchPath.length === path.length;

    return (
      <motion.div
        key={path.join('-')}
        className="flex flex-col items-center"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 + level * 0.2 }}
      >
        <motion.div
          className={`px-4 py-2 rounded-lg border-2 flex gap-2 transition-all duration-300 ${
            isTarget
              ? 'bg-matrix-green-500/30 border-matrix-green-400 shadow-lg shadow-matrix-green-400/30'
              : isInPath
              ? 'bg-cyber-violet-500/30 border-cyber-violet-400'
              : 'bg-white/10 border-white/30'
          }`}
          animate={{
            scale: isTarget ? 1.1 : isInPath ? 1.05 : 1,
          }}
        >
          {node.keys.map((key, i) => (
            <span
              key={i}
              className={`px-2 py-1 rounded text-sm font-mono ${
                key === searchKey && isTarget
                  ? 'bg-matrix-green-400 text-black font-bold'
                  : 'text-white'
              }`}
            >
              {key}
            </span>
          ))}
        </motion.div>

        {node.children && (
          <div className="flex gap-4 mt-4">
            {node.children.map((child, i) => (
              <div key={i} className="relative">
                <ArrowDown className="w-4 h-4 text-white/30 mx-auto mb-1" />
                {renderNode(child, level + 1, [...path, i])}
              </div>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The Backbone of Database Indexing"
      >
        B-Tree Data Structures
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* B-Tree Structure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-cyber-violet-400" />
            B-Tree Structure
          </h4>
          <CodeBlock 
            code={btreeCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* B-Tree Insert */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Plus className="w-4 h-4 text-matrix-green-400" />
            Insert & Split
          </h4>
          <CodeBlock 
            code={insertCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* SQL Indexes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-amber-400" />
            PostgreSQL Indexes
          </h4>
          <CodeBlock 
            code={indexCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* B-Tree Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-neon-pink-400" />
              B-Tree Search: Finding Key {searchKey}
            </h4>
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-1 bg-cyber-violet-500/30 rounded text-cyber-violet-400">Traversing</span>
              <ArrowRight className="w-4 h-4 text-white/30" />
              <span className="px-2 py-1 bg-matrix-green-500/30 rounded text-matrix-green-400">Found</span>
            </div>
          </div>

          <div className="flex justify-center py-4">
            {renderNode(sampleTree, 0, [])}
          </div>

          {/* Complexity info */}
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
            {[
              { op: 'Search', complexity: 'O(log n)', desc: 'Binary search + tree depth' },
              { op: 'Insert', complexity: 'O(log n)', desc: 'Find position + possible splits' },
              { op: 'Delete', complexity: 'O(log n)', desc: 'Find + rebalance' },
            ].map((item, i) => (
              <motion.div
                key={item.op}
                className="text-center p-3 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-sm font-semibold text-cyber-violet-400">{item.op}</div>
                <div className="text-lg font-mono text-matrix-green-400">{item.complexity}</div>
                <div className="text-xs text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
