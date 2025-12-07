import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Box, Layers, ArrowRight, Users, Database, Globe, Zap } from 'lucide-react';

const monolithCode = `// Monolithic Architecture
// Single deployable unit with all features

src/
├── controllers/
│   ├── UserController.ts
│   ├── OrderController.ts
│   ├── PaymentController.ts
│   └── InventoryController.ts
├── services/
│   ├── UserService.ts
│   ├── OrderService.ts
│   ├── PaymentService.ts
│   └── InventoryService.ts
├── repositories/
│   ├── UserRepository.ts
│   ├── OrderRepository.ts
│   └── InventoryRepository.ts
├── models/
│   ├── User.ts
│   ├── Order.ts
│   └── Product.ts
└── database/
    └── PostgreSQL (Single DB)

// Pros:
// ✅ Simple to develop initially
// ✅ Easy to test end-to-end
// ✅ Single deployment
// ✅ No network latency between modules

// Cons:
// ❌ Becomes complex over time
// ❌ Single point of failure
// ❌ Scaling requires full replication
// ❌ Technology lock-in`;

const microservicesCode = `// Microservices Architecture
// Independent, loosely coupled services

services/
├── user-service/         # Port 3001
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── repositories/
│   ├── Dockerfile
│   └── package.json
│
├── order-service/        # Port 3002
│   ├── src/
│   │   ├── controllers/
│   │   ├── services/
│   │   └── events/       # Pub/Sub
│   ├── Dockerfile
│   └── package.json
│
├── payment-service/      # Port 3003
│   └── ... (own codebase)
│
├── inventory-service/    # Port 3004
│   └── ... (own codebase)
│
└── api-gateway/          # Port 80/443
    └── nginx.conf / Kong / Envoy

// Each service has:
// - Own database (DB per service)
// - Own deployment pipeline
// - Own tech stack (polyglot)
// - Own team ownership`;

export default function Slide122({ isActive }: { isActive: boolean }) {
  const [comparison, setComparison] = useState<'monolith' | 'microservices'>('monolith');

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setComparison(prev => prev === 'monolith' ? 'microservices' : 'monolith');
    }, 5000);
    return () => clearInterval(interval);
  }, [isActive]);

  const monolithMetrics = [
    { label: 'Deployment', value: '1 unit', color: '#10b981' },
    { label: 'Database', value: '1 shared', color: '#3B82F6' },
    { label: 'Team Size', value: '1-20', color: '#8B5CF6' },
    { label: 'Complexity', value: 'Low→High', color: '#F59E0B' },
  ];

  const microservicesMetrics = [
    { label: 'Deployment', value: 'N units', color: '#10b981' },
    { label: 'Database', value: 'N separate', color: '#3B82F6' },
    { label: 'Team Size', value: 'N×(2-8)', color: '#8B5CF6' },
    { label: 'Complexity', value: 'High→Managed', color: '#F59E0B' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Choosing the Right Architecture for Your Scale">
        Monolith vs Microservices
      </SlideTitle>

      {/* Toggle */}
      <div className="flex justify-center mb-4">
        <div className="flex bg-white/5 rounded-lg p-1">
          {['monolith', 'microservices'].map(type => (
            <button
              key={type}
              onClick={() => setComparison(type as 'monolith' | 'microservices')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                comparison === type
                  ? 'bg-primary-500 text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {type === 'monolith' ? 'Monolith' : 'Microservices'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Monolith */}
        <GlassCard className={`p-4 transition-all ${comparison === 'monolith' ? 'ring-2 ring-primary-500' : 'opacity-60'}`}>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-orange-400" />
            Monolithic Architecture
          </h4>
          <CodeBlock code={monolithCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Microservices */}
        <GlassCard className={`p-4 transition-all ${comparison === 'microservices' ? 'ring-2 ring-matrix-500' : 'opacity-60'}`}>
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Microservices Architecture
          </h4>
          <CodeBlock code={microservicesCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Visual Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-8">
            {/* Monolith Diagram */}
            <div className="text-center">
              <h5 className="text-xs font-semibold mb-3 text-orange-400">Monolith</h5>
              <svg width="100%" height="140" viewBox="0 0 200 140">
                {/* Single box */}
                <motion.rect
                  x="30"
                  y="20"
                  width="140"
                  height="100"
                  rx="8"
                  fill="rgba(249, 115, 22, 0.2)"
                  stroke="#F97316"
                  strokeWidth="2"
                  animate={comparison === 'monolith' ? { scale: [1, 1.02, 1] } : {}}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                
                {/* Internal modules */}
                {['Users', 'Orders', 'Payments', 'Inventory'].map((mod, i) => (
                  <g key={mod}>
                    <rect
                      x={45 + (i % 2) * 55}
                      y={35 + Math.floor(i / 2) * 40}
                      width="50"
                      height="30"
                      rx="4"
                      fill="rgba(255, 255, 255, 0.1)"
                      stroke="rgba(255, 255, 255, 0.3)"
                    />
                    <text
                      x={70 + (i % 2) * 55}
                      y={55 + Math.floor(i / 2) * 40}
                      textAnchor="middle"
                      className="text-[8px] fill-white/70"
                    >
                      {mod}
                    </text>
                  </g>
                ))}

                {/* Single DB */}
                <ellipse cx="100" cy="135" rx="25" ry="8" fill="rgba(59, 130, 246, 0.3)" stroke="#3B82F6" />
                <text x="100" y="138" textAnchor="middle" className="text-[8px] fill-blue-400">DB</text>
              </svg>
              
              <div className="grid grid-cols-4 gap-2 mt-2">
                {monolithMetrics.map(m => (
                  <div key={m.label} className="text-center">
                    <div className="text-[10px] text-white/50">{m.label}</div>
                    <div className="text-xs font-bold" style={{ color: m.color }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Microservices Diagram */}
            <div className="text-center">
              <h5 className="text-xs font-semibold mb-3 text-blue-400">Microservices</h5>
              <svg width="100%" height="140" viewBox="0 0 200 140">
                {/* API Gateway */}
                <rect x="70" y="5" width="60" height="20" rx="4" fill="rgba(139, 92, 246, 0.3)" stroke="#8B5CF6" />
                <text x="100" y="18" textAnchor="middle" className="text-[8px] fill-purple-400">API Gateway</text>

                {/* Individual services */}
                {[
                  { name: 'Users', x: 15, color: '#10b981' },
                  { name: 'Orders', x: 60, color: '#3B82F6' },
                  { name: 'Payments', x: 105, color: '#F59E0B' },
                  { name: 'Inventory', x: 150, color: '#EC4899' },
                ].map((svc, i) => (
                  <g key={svc.name}>
                    <motion.rect
                      x={svc.x}
                      y={40}
                      width="35"
                      height="50"
                      rx="4"
                      fill={`${svc.color}20`}
                      stroke={svc.color}
                      strokeWidth="1.5"
                      animate={comparison === 'microservices' ? { y: [40, 38, 40] } : {}}
                      transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                    />
                    <text x={svc.x + 17} y={60} textAnchor="middle" className="text-[7px] fill-white/80">
                      {svc.name}
                    </text>
                    
                    {/* Individual DB */}
                    <ellipse cx={svc.x + 17} cy={110} rx="12" ry="5" fill={`${svc.color}30`} stroke={svc.color} strokeWidth="0.5" />
                    
                    {/* Connection lines */}
                    <line x1={svc.x + 17} y1={90} x2={svc.x + 17} y2={105} stroke={svc.color} strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="100" y1="25" x2={svc.x + 17} y2="40" stroke="rgba(139, 92, 246, 0.5)" strokeWidth="1" />
                  </g>
                ))}

                {/* Message bus */}
                <rect x="25" y="125" width="150" height="12" rx="2" fill="rgba(236, 72, 153, 0.2)" stroke="#EC4899" strokeDasharray="3 3" />
                <text x="100" y="133" textAnchor="middle" className="text-[7px] fill-pink-400">Message Bus (Kafka/RabbitMQ)</text>
              </svg>

              <div className="grid grid-cols-4 gap-2 mt-2">
                {microservicesMetrics.map(m => (
                  <div key={m.label} className="text-center">
                    <div className="text-[10px] text-white/50">{m.label}</div>
                    <div className="text-xs font-bold" style={{ color: m.color }}>{m.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Decision Guide */}
          <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center gap-2 text-xs">
              <Users className="w-4 h-4 text-orange-400" />
              <span className="text-white/60">Small team, MVP →</span>
              <span className="font-semibold text-orange-400">Monolith</span>
            </div>
            <ArrowRight className="w-4 h-4 text-white/30" />
            <div className="flex items-center gap-2 text-xs">
              <Globe className="w-4 h-4 text-blue-400" />
              <span className="text-white/60">Scale, multiple teams →</span>
              <span className="font-semibold text-blue-400">Microservices</span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
