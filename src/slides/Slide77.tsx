import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Database, FileJson, Grid, Search, Zap, Clock } from 'lucide-react';

const relationalCode = `-- Relational Database (PostgreSQL)
-- Best for: Structured data, complex queries, ACID

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INT REFERENCES orders(id),
    product_id INT REFERENCES products(id),
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL
);

-- Complex query with JOINs
SELECT 
    u.email,
    COUNT(o.id) as order_count,
    SUM(o.total) as lifetime_value
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.status = 'completed'
GROUP BY u.id
HAVING COUNT(o.id) > 5
ORDER BY lifetime_value DESC;`;

const documentCode = `// Document Database (MongoDB)
// Best for: Flexible schema, hierarchical data

// Schema-less document
const order = {
  _id: ObjectId("..."),
  userId: ObjectId("..."),
  status: "completed",
  total: 299.99,
  createdAt: ISODate("2024-01-15"),
  
  // Embedded documents (denormalized)
  items: [
    { 
      productId: ObjectId("..."),
      name: "Widget Pro",
      quantity: 2,
      price: 99.99
    },
    {
      productId: ObjectId("..."),
      name: "Gadget X",
      quantity: 1,
      price: 100.01
    }
  ],
  
  // Embedded customer snapshot
  customer: {
    name: "John Doe",
    email: "john@example.com"
  },
  
  shipping: {
    address: "123 Main St",
    city: "Austin",
    country: "USA"
  }
};

// Aggregation pipeline
db.orders.aggregate([
  { $match: { status: "completed" } },
  { $group: { 
      _id: "$userId", 
      totalSpent: { $sum: "$total" },
      orderCount: { $count: {} }
  }},
  { $sort: { totalSpent: -1 } },
  { $limit: 10 }
]);`;

const specializedCode = `// Specialized Databases

// 1. Key-Value Store (Redis)
await redis.set('session:abc123', JSON.stringify(userData), 'EX', 3600);
const session = await redis.get('session:abc123');

// 2. Wide-Column Store (Cassandra)
CREATE TABLE user_events (
    user_id UUID,
    event_time TIMESTAMP,
    event_type TEXT,
    event_data MAP<TEXT, TEXT>,
    PRIMARY KEY ((user_id), event_time)
) WITH CLUSTERING ORDER BY (event_time DESC);

// 3. Graph Database (Neo4j)
MATCH (user:User {id: $userId})-[:FOLLOWS]->(friend:User)
      -[:LIKES]->(product:Product)
WHERE NOT (user)-[:PURCHASED]->(product)
RETURN product.name, COUNT(friend) as recommendations
ORDER BY recommendations DESC
LIMIT 10;

// 4. Time-Series Database (TimescaleDB)
CREATE TABLE metrics (
    time TIMESTAMPTZ NOT NULL,
    sensor_id INT NOT NULL,
    temperature DOUBLE PRECISION,
    humidity DOUBLE PRECISION
);

SELECT time_bucket('1 hour', time) AS hour,
       AVG(temperature) as avg_temp
FROM metrics
WHERE time > NOW() - INTERVAL '7 days'
GROUP BY hour
ORDER BY hour;

// 5. Search Engine (Elasticsearch)
await elastic.search({
  index: 'products',
  body: {
    query: {
      bool: {
        must: [
          { match: { name: 'wireless headphones' } },
          { range: { price: { lte: 200 } } }
        ],
        should: [
          { match: { brand: 'Sony' } }
        ]
      }
    },
    aggs: {
      categories: { terms: { field: 'category' } }
    }
  }
});`;

interface DbType {
  name: string;
  type: string;
  icon: typeof Database;
  color: string;
  bestFor: string[];
  examples: string[];
}

const dbTypes: DbType[] = [
  { 
    name: 'Relational', 
    type: 'SQL', 
    icon: Grid,
    color: 'text-blue-400',
    bestFor: ['Complex queries', 'Transactions', 'Referential integrity'],
    examples: ['PostgreSQL', 'MySQL', 'SQLite']
  },
  { 
    name: 'Document', 
    type: 'NoSQL', 
    icon: FileJson,
    color: 'text-green-400',
    bestFor: ['Flexible schema', 'Hierarchical data', 'Rapid iteration'],
    examples: ['MongoDB', 'CouchDB', 'Firestore']
  },
  { 
    name: 'Key-Value', 
    type: 'NoSQL', 
    icon: Zap,
    color: 'text-red-400',
    bestFor: ['Caching', 'Sessions', 'Simple lookups'],
    examples: ['Redis', 'DynamoDB', 'etcd']
  },
  { 
    name: 'Graph', 
    type: 'NoSQL', 
    icon: Search,
    color: 'text-purple-400',
    bestFor: ['Relationships', 'Recommendations', 'Social networks'],
    examples: ['Neo4j', 'Amazon Neptune', 'TigerGraph']
  },
  { 
    name: 'Time-Series', 
    type: 'Specialized', 
    icon: Clock,
    color: 'text-amber-400',
    bestFor: ['Metrics', 'IoT data', 'Analytics'],
    examples: ['TimescaleDB', 'InfluxDB', 'Prometheus']
  },
];

export default function Slide77({ isActive }: { isActive: boolean }) {
  const [activeDb, setActiveDb] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveDb(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveDb(prev => (prev + 1) % dbTypes.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Choosing the Right Database for Your Use Case"
      >
        SQL vs NoSQL & Specialized DBs
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Relational */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Grid className="w-4 h-4 text-blue-400" />
            Relational (PostgreSQL)
          </h4>
          <CodeBlock 
            code={relationalCode} 
            language="sql" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Document */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileJson className="w-4 h-4 text-green-400" />
            Document (MongoDB)
          </h4>
          <CodeBlock 
            code={documentCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Specialized */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            Specialized DBs
          </h4>
          <CodeBlock 
            code={specializedCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Database Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Database className="w-4 h-4 text-neon-pink-400" />
            Database Type Comparison
          </h4>

          <div className="grid grid-cols-5 gap-3">
            {dbTypes.map((db, i) => {
              const Icon = db.icon;
              return (
                <motion.div
                  key={db.name}
                  className={`p-3 rounded-lg border cursor-pointer transition-all ${
                    i === activeDb
                      ? 'bg-white/10 border-white/30 scale-105'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  onClick={() => setActiveDb(i)}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className={`w-5 h-5 ${db.color}`} />
                    <span className="text-sm font-semibold">{db.name}</span>
                  </div>
                  <div className={`text-xs px-2 py-0.5 rounded-full inline-block mb-2 ${
                    db.type === 'SQL' 
                      ? 'bg-blue-400/20 text-blue-400'
                      : db.type === 'NoSQL'
                      ? 'bg-green-400/20 text-green-400'
                      : 'bg-amber-400/20 text-amber-400'
                  }`}>
                    {db.type}
                  </div>

                  <div className="space-y-1">
                    <div className="text-[10px] text-white/40 uppercase">Best For:</div>
                    {db.bestFor.map(use => (
                      <div key={use} className="text-xs text-white/60 flex items-center gap-1">
                        <span className={`w-1 h-1 rounded-full ${db.color.replace('text-', 'bg-')}`} />
                        {use}
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 pt-2 border-t border-white/10">
                    <div className="text-[10px] text-white/40">Examples:</div>
                    <div className="text-xs text-white/50">{db.examples.join(', ')}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Decision guide */}
          <div className="mt-4 p-3 rounded-lg bg-gradient-to-r from-cyber-violet-500/10 to-neon-pink-500/10 border border-white/10">
            <div className="text-sm font-semibold mb-2 text-cyber-violet-400">Decision Guide</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="text-white/50">Need ACID + complex queries?</span>
                <div className="text-blue-400 font-semibold">→ Relational (PostgreSQL)</div>
              </div>
              <div>
                <span className="text-white/50">Flexible, nested documents?</span>
                <div className="text-green-400 font-semibold">→ Document (MongoDB)</div>
              </div>
              <div>
                <span className="text-white/50">High-speed caching?</span>
                <div className="text-red-400 font-semibold">→ Key-Value (Redis)</div>
              </div>
              <div>
                <span className="text-white/50">Complex relationships?</span>
                <div className="text-purple-400 font-semibold">→ Graph (Neo4j)</div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
