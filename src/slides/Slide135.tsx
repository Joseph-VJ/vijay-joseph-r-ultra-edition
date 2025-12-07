import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, Radio, Cloud, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

const serviceDiscoveryCode = `// Service Discovery Patterns

// 1. Client-Side Discovery (with Consul)
import Consul from 'consul';

class ServiceRegistry {
  private consul = new Consul({ host: 'consul.local' });
  private cache = new Map<string, ServiceInstance[]>();
  
  async register(service: ServiceRegistration): Promise<void> {
    await this.consul.agent.service.register({
      name: service.name,
      id: \`\${service.name}-\${service.port}\`,
      address: service.host,
      port: service.port,
      tags: service.tags,
      check: {
        http: \`http://\${service.host}:\${service.port}/health\`,
        interval: '10s',
        timeout: '5s',
        deregistercriticalserviceafter: '30s',
      },
    });
  }
  
  async discover(serviceName: string): Promise<ServiceInstance[]> {
    // Check cache first
    const cached = this.cache.get(serviceName);
    if (cached) return cached;
    
    // Query Consul
    const result = await this.consul.health.service({
      service: serviceName,
      passing: true, // Only healthy instances
    });
    
    const instances = result.map(entry => ({
      host: entry.Service.Address,
      port: entry.Service.Port,
      metadata: entry.Service.Meta,
    }));
    
    // Update cache with TTL
    this.cache.set(serviceName, instances);
    setTimeout(() => this.cache.delete(serviceName), 30000);
    
    return instances;
  }
  
  // Client-side load balancing
  async getNextInstance(serviceName: string): Promise<ServiceInstance> {
    const instances = await this.discover(serviceName);
    if (instances.length === 0) {
      throw new Error(\`No healthy instances for \${serviceName}\`);
    }
    return this.loadBalancer.next(instances);
  }
}

// 2. Server-Side Discovery (Kubernetes DNS)
// No client code needed - DNS resolves service name
// Example: http://payment-service.default.svc.cluster.local:3000

// Kubernetes Service definition
apiVersion: v1
kind: Service
metadata:
  name: payment-service
spec:
  selector:
    app: payment
  ports:
    - port: 80
      targetPort: 3000
  type: ClusterIP  # Internal DNS`;

const apiGatewayCode = `// API Gateway Pattern

// Kong Gateway Configuration (declarative)
_format_version: "3.0"

services:
  - name: user-service
    url: http://user-service.internal:3000
    routes:
      - name: users-api
        paths:
          - /api/v1/users
        methods:
          - GET
          - POST
          - PUT
          - DELETE
    plugins:
      - name: rate-limiting
        config:
          minute: 100
          policy: redis
          redis_host: redis
          
      - name: jwt
        config:
          key_claim_name: kid
          claims_to_verify:
            - exp
            
      - name: cors
        config:
          origins: ["https://app.example.com"]
          methods: ["GET", "POST", "PUT", "DELETE"]

  - name: order-service
    url: http://order-service.internal:3000
    routes:
      - name: orders-api
        paths:
          - /api/v1/orders

// Express API Gateway (custom)
const gateway = express();

// Request logging
gateway.use(morgan('combined'));

// Authentication middleware
gateway.use('/api', authenticate);

// Rate limiting
gateway.use(rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  keyGenerator: (req) => req.user?.id || req.ip,
}));

// Service routing
const serviceRoutes = {
  '/api/v1/users': 'http://user-service:3000',
  '/api/v1/orders': 'http://order-service:3000',
  '/api/v1/products': 'http://product-service:3000',
};

gateway.use('/api', createProxyMiddleware({
  router: (req) => {
    for (const [path, target] of Object.entries(serviceRoutes)) {
      if (req.path.startsWith(path)) return target;
    }
    return 'http://fallback:3000';
  },
  changeOrigin: true,
}));`;

export default function Slide135({ isActive }: { isActive: boolean }) {
  const [services, setServices] = useState([
    { name: 'user-service', instances: 3, healthy: 3, color: '#8B5CF6' },
    { name: 'order-service', instances: 2, healthy: 2, color: '#3B82F6' },
    { name: 'payment-service', instances: 2, healthy: 1, color: '#10b981' },
    { name: 'notification-service', instances: 1, healthy: 1, color: '#F59E0B' },
  ]);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setServices(prev => prev.map(svc => ({
        ...svc,
        healthy: Math.max(0, Math.min(svc.instances, svc.healthy + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Consul, Kong & Service Registry">
        Service Discovery & API Gateway
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Service Discovery */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Radio className="w-4 h-4 text-purple-400" />
            Service Discovery
          </h4>
          <CodeBlock code={serviceDiscoveryCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* API Gateway */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-blue-400" />
            API Gateway
          </h4>
          <CodeBlock code={apiGatewayCode} language="yaml" showLineNumbers={false} />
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
            {/* Service registry visualization */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Cloud className="w-4 h-4 text-matrix-400" />
                Service Registry & Health Status
              </h5>

              <svg width="100%" height="160" viewBox="0 0 450 160">
                {/* API Gateway */}
                <rect x="10" y="60" width="80" height="40" rx="6" fill="rgba(236, 72, 153, 0.3)" stroke="#EC4899" strokeWidth="2" />
                <text x="50" y="85" textAnchor="middle" className="text-[10px] fill-pink-400 font-semibold">API Gateway</text>

                {/* Service Registry */}
                <rect x="120" y="10" width="100" height="30" rx="4" fill="rgba(139, 92, 246, 0.3)" stroke="#8B5CF6" />
                <text x="170" y="30" textAnchor="middle" className="text-[9px] fill-purple-400">Service Registry</text>

                {/* Services */}
                {services.map((svc, i) => {
                  const y = 50 + i * 30;
                  const healthPercent = svc.instances > 0 ? (svc.healthy / svc.instances) * 100 : 0;
                  
                  return (
                    <g key={svc.name}>
                      {/* Service box */}
                      <rect
                        x="260"
                        y={y}
                        width="180"
                        height="25"
                        rx="4"
                        fill={`${svc.color}20`}
                        stroke={svc.color}
                      />
                      <text x="270" y={y + 16} className="text-[9px] fill-white">{svc.name}</text>

                      {/* Health bar */}
                      <rect x="370" y={y + 7} width="50" height="10" rx="2" fill="rgba(255,255,255,0.1)" />
                      <motion.rect
                        x="370"
                        y={y + 7}
                        width={healthPercent * 0.5}
                        height="10"
                        rx="2"
                        fill={healthPercent === 100 ? '#10b981' : healthPercent > 50 ? '#F59E0B' : '#EF4444'}
                        initial={{ width: 0 }}
                        animate={{ width: healthPercent * 0.5 }}
                      />
                      
                      {/* Instance count */}
                      <text x="430" y={y + 16} className="text-[8px] fill-white/60">
                        {svc.healthy}/{svc.instances}
                      </text>

                      {/* Connection to gateway */}
                      <line x1="90" y1="80" x2="260" y2={y + 12} stroke={svc.color} strokeWidth="1" strokeOpacity="0.3" />
                    </g>
                  );
                })}

                {/* Discovery queries */}
                <motion.path
                  d="M 90 70 Q 130 40 170 40"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  animate={{ strokeDashoffset: [0, -8] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <text x="130" y="55" className="text-[7px] fill-purple-400">discover()</text>
              </svg>

              {/* Gateway features */}
              <div className="grid grid-cols-5 gap-2 mt-2">
                {[
                  { name: 'Rate Limit', icon: Zap, active: true },
                  { name: 'Auth', icon: CheckCircle, active: true },
                  { name: 'Routing', icon: Network, active: true },
                  { name: 'CORS', icon: Cloud, active: true },
                  { name: 'Circuit Breaker', icon: AlertTriangle, active: false },
                ].map((feature, i) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.name}
                      className={`p-2 rounded text-center ${
                        feature.active ? 'bg-green-500/10' : 'bg-white/5'
                      }`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className={`w-4 h-4 mx-auto ${feature.active ? 'text-green-400' : 'text-white/30'}`} />
                      <div className="text-[9px] mt-1">{feature.name}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Discovery patterns */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Radio className="w-4 h-4 text-purple-400" />
                Discovery Patterns
              </h5>

              <div className="space-y-2">
                {[
                  {
                    name: 'Client-Side',
                    desc: 'Client queries registry',
                    pros: ['Flexible LB', 'Cache'],
                    cons: ['Client complexity'],
                  },
                  {
                    name: 'Server-Side',
                    desc: 'LB queries registry',
                    pros: ['Simple clients', 'Centralized'],
                    cons: ['Extra hop'],
                  },
                  {
                    name: 'DNS-Based',
                    desc: 'K8s service discovery',
                    pros: ['Native', 'Simple'],
                    cons: ['TTL caching'],
                  },
                ].map((pattern, i) => (
                  <motion.div
                    key={pattern.name}
                    className="p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <div className="text-xs font-semibold text-purple-400">{pattern.name}</div>
                    <div className="text-[9px] text-white/50">{pattern.desc}</div>
                    <div className="flex gap-2 mt-1 text-[8px]">
                      <span className="text-green-400">✓ {pattern.pros[0]}</span>
                      <span className="text-red-400">✗ {pattern.cons[0]}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
