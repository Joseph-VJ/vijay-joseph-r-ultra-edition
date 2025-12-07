import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Database, Layers, ArrowRight, GitBranch, Key, Link2 } from 'lucide-react';

const normalizationCode = `-- Database Normalization Forms

-- 1NF: Atomic values, unique rows
-- ❌ Bad: orders(id, items: "laptop,mouse,keyboard")
-- ✅ Good: order_items(order_id, product_id, quantity)

-- 2NF: No partial dependencies
-- ❌ Bad: order_items(order_id, product_id, product_name)
-- ✅ Good: products(id, name) + order_items(order_id, product_id)

-- 3NF: No transitive dependencies
-- ❌ Bad: orders(id, customer_id, customer_city, city_zip)
-- ✅ Good: Separate customers, cities tables

-- Normalized Schema Example
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'pending',
    total DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sku VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    category_id UUID REFERENCES categories(id)
);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id),
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10,2) NOT NULL,
    UNIQUE(order_id, product_id)
);

-- Indexes for performance
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status) WHERE status != 'completed';
CREATE INDEX idx_order_items_order ON order_items(order_id);
CREATE INDEX idx_products_category ON products(category_id);`;

const denormalizationCode = `-- Strategic Denormalization for Performance

-- Read-heavy analytics: Pre-computed aggregates
CREATE MATERIALIZED VIEW customer_analytics AS
SELECT 
    c.id AS customer_id,
    c.name,
    c.email,
    COUNT(DISTINCT o.id) AS total_orders,
    SUM(o.total) AS lifetime_value,
    MAX(o.created_at) AS last_order_date,
    AVG(o.total) AS avg_order_value,
    -- Denormalized: Store frequently accessed data
    jsonb_agg(
        jsonb_build_object(
            'order_id', o.id,
            'total', o.total,
            'status', o.status
        ) ORDER BY o.created_at DESC
    ) FILTER (WHERE o.id IS NOT NULL) AS recent_orders
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name, c.email;

-- Refresh strategy
REFRESH MATERIALIZED VIEW CONCURRENTLY customer_analytics;

-- Document-style denormalization (MongoDB)
// orders collection - embed for read performance
{
  "_id": ObjectId("..."),
  "customer": {
    "id": "cust_123",
    "name": "John Doe",      // Denormalized copy
    "email": "john@example.com"
  },
  "items": [
    {
      "product": {
        "id": "prod_456",
        "name": "MacBook Pro", // Denormalized copy
        "sku": "MBP-16-M3"
      },
      "quantity": 1,
      "unitPrice": 2499.00
    }
  ],
  "shipping": {
    "address": { ... },
    "tracking": "1Z999AA10123456784"
  },
  "status": "shipped",
  "total": 2499.00
}

// Trade-offs:
// ✅ Fast reads - single document fetch
// ❌ Update anomalies - must sync copies
// ✅ Natural data locality
// ❌ Larger storage footprint`;

export default function Slide125({ isActive }: { isActive: boolean }) {
  const [activeTable, setActiveTable] = useState<string | null>(null);

  useEffect(() => {
    if (!isActive) return;
    const tables = ['customers', 'orders', 'products', 'order_items'];
    let index = 0;
    const interval = setInterval(() => {
      setActiveTable(tables[index % tables.length]);
      index++;
    }, 1500);
    return () => clearInterval(interval);
  }, [isActive]);

  const tables = [
    { name: 'customers', fields: ['id', 'email', 'name'], color: '#8B5CF6', x: 50, y: 30 },
    { name: 'orders', fields: ['id', 'customer_id', 'total'], color: '#3B82F6', x: 200, y: 30 },
    { name: 'products', fields: ['id', 'sku', 'name', 'price'], color: '#10b981', x: 50, y: 130 },
    { name: 'order_items', fields: ['order_id', 'product_id', 'qty'], color: '#F59E0B', x: 200, y: 130 },
  ];

  const relationships = [
    { from: 'customers', to: 'orders', type: '1:N' },
    { from: 'orders', to: 'order_items', type: '1:N' },
    { from: 'products', to: 'order_items', type: '1:N' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Normalization vs Denormalization Trade-offs">
        Database Design Patterns
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Normalization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            Normalization (3NF)
          </h4>
          <CodeBlock code={normalizationCode} language="sql" showLineNumbers={false} />
        </GlassCard>

        {/* Denormalization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-orange-400" />
            Strategic Denormalization
          </h4>
          <CodeBlock code={denormalizationCode} language="sql" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* ER Diagram */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-8">
            {/* ER Diagram */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-purple-400" />
                Entity Relationship Diagram
              </h5>
              <svg width="100%" height="200" viewBox="0 0 350 200">
                {/* Tables */}
                {tables.map(table => {
                  const isActive = activeTable === table.name;
                  return (
                    <g key={table.name}>
                      <motion.rect
                        x={table.x}
                        y={table.y}
                        width="100"
                        height={20 + table.fields.length * 16}
                        rx="4"
                        fill={`${table.color}20`}
                        stroke={table.color}
                        strokeWidth={isActive ? 2 : 1}
                        animate={isActive ? { scale: 1.02 } : { scale: 1 }}
                        style={{ transformOrigin: `${table.x + 50}px ${table.y + 30}px` }}
                      />
                      {/* Table name header */}
                      <rect
                        x={table.x}
                        y={table.y}
                        width="100"
                        height="20"
                        rx="4"
                        fill={table.color}
                      />
                      <text
                        x={table.x + 50}
                        y={table.y + 14}
                        textAnchor="middle"
                        className="text-[10px] fill-white font-semibold"
                      >
                        {table.name}
                      </text>
                      {/* Fields */}
                      {table.fields.map((field, i) => (
                        <g key={field}>
                          <text
                            x={table.x + 10}
                            y={table.y + 35 + i * 16}
                            className="text-[9px] fill-white/70"
                          >
                            {field.includes('id') && field !== 'id' ? (
                              <>
                                <tspan className="fill-yellow-400">FK </tspan>
                                {field}
                              </>
                            ) : field === 'id' ? (
                              <>
                                <tspan className="fill-blue-400">PK </tspan>
                                {field}
                              </>
                            ) : field}
                          </text>
                        </g>
                      ))}
                    </g>
                  );
                })}

                {/* Relationships */}
                <path
                  d="M 150 60 C 175 60 175 60 200 60"
                  fill="none"
                  stroke="rgba(139, 92, 246, 0.5)"
                  strokeWidth="1.5"
                  markerEnd="url(#crowfoot)"
                />
                <text x="175" y="52" textAnchor="middle" className="text-[8px] fill-white/50">1:N</text>

                <path
                  d="M 250 100 C 250 115 250 115 250 130"
                  fill="none"
                  stroke="rgba(59, 130, 246, 0.5)"
                  strokeWidth="1.5"
                  markerEnd="url(#crowfoot)"
                />
                <text x="260" y="118" className="text-[8px] fill-white/50">1:N</text>

                <path
                  d="M 150 165 C 175 165 175 165 200 165"
                  fill="none"
                  stroke="rgba(16, 185, 129, 0.5)"
                  strokeWidth="1.5"
                  markerEnd="url(#crowfoot)"
                />
                <text x="175" y="157" textAnchor="middle" className="text-[8px] fill-white/50">1:N</text>

                <defs>
                  <marker id="crowfoot" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
                    <path d="M 0 6 L 10 0 M 0 6 L 10 6 M 0 6 L 10 12" stroke="rgba(255,255,255,0.5)" fill="none" strokeWidth="1.5" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* Trade-offs comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-matrix-400" />
                Normalization Trade-offs
              </h5>

              <div className="grid grid-cols-2 gap-3">
                {/* Normalized */}
                <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <div className="text-xs font-semibold text-blue-400 mb-2">Normalized (3NF)</div>
                  <div className="space-y-1 text-[10px]">
                    <div className="text-green-400">✓ No data duplication</div>
                    <div className="text-green-400">✓ Easy updates</div>
                    <div className="text-green-400">✓ Data integrity</div>
                    <div className="text-green-400">✓ Smaller storage</div>
                    <div className="text-red-400">✗ Complex queries</div>
                    <div className="text-red-400">✗ Many JOINs</div>
                    <div className="text-white/50 mt-2">Best for: OLTP, writes</div>
                  </div>
                </div>

                {/* Denormalized */}
                <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/30">
                  <div className="text-xs font-semibold text-orange-400 mb-2">Denormalized</div>
                  <div className="space-y-1 text-[10px]">
                    <div className="text-green-400">✓ Fast reads</div>
                    <div className="text-green-400">✓ Simple queries</div>
                    <div className="text-green-400">✓ No JOINs needed</div>
                    <div className="text-green-400">✓ Query locality</div>
                    <div className="text-red-400">✗ Data duplication</div>
                    <div className="text-red-400">✗ Update complexity</div>
                    <div className="text-white/50 mt-2">Best for: OLAP, reads</div>
                  </div>
                </div>
              </div>

              {/* Index types */}
              <div className="mt-3 pt-3 border-t border-white/10">
                <div className="text-xs font-semibold mb-2 flex items-center gap-2">
                  <Key className="w-3 h-3 text-yellow-400" />
                  Index Strategies
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { type: 'B-Tree', use: 'Range, equality' },
                    { type: 'Hash', use: 'Exact match' },
                    { type: 'GIN/GiST', use: 'Full-text, JSON' },
                  ].map(idx => (
                    <div key={idx.type} className="p-2 rounded bg-white/5 text-center">
                      <div className="text-[10px] font-semibold text-yellow-400">{idx.type}</div>
                      <div className="text-[9px] text-white/50">{idx.use}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
