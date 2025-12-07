import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Lock, Zap, ArrowRight, Server, Users, Database, Filter } from 'lucide-react';

const apiGatewayCode = `// API Gateway Pattern

interface GatewayConfig {
  routes: Route[];
  middleware: Middleware[];
  rateLimit: RateLimitConfig;
  auth: AuthConfig;
}

class APIGateway {
  private router = new Router();
  private middleware: Middleware[] = [];
  
  constructor(config: GatewayConfig) {
    this.setupRoutes(config.routes);
    this.setupMiddleware(config);
  }
  
  private setupMiddleware(config: GatewayConfig) {
    // Authentication & Authorization
    this.use(authMiddleware(config.auth));
    
    // Rate Limiting
    this.use(rateLimiter(config.rateLimit));
    
    // Request validation
    this.use(requestValidator());
    
    // Logging & Tracing
    this.use(tracingMiddleware());
    
    // Response transformation
    this.use(responseTransformer());
  }
  
  async handleRequest(req: Request): Promise<Response> {
    const ctx = new Context(req);
    
    try {
      // Run middleware chain
      await this.runMiddleware(ctx);
      
      // Route to appropriate service
      const route = this.router.match(req.path);
      if (!route) {
        return new Response('Not Found', { status: 404 });
      }
      
      // Service discovery & load balancing
      const instance = await this.loadBalancer.pick(route.service);
      
      // Forward request with circuit breaker
      const response = await this.circuitBreaker.execute(
        () => this.forwardRequest(instance, ctx)
      );
      
      return response;
    } catch (error) {
      return this.handleError(error, ctx);
    }
  }
  
  private async forwardRequest(instance: ServiceInstance, ctx: Context) {
    // Add tracing headers
    ctx.headers['X-Request-ID'] = ctx.requestId;
    ctx.headers['X-Forwarded-For'] = ctx.clientIP;
    
    const response = await fetch(instance.url + ctx.path, {
      method: ctx.method,
      headers: ctx.headers,
      body: ctx.body,
    });
    
    return response;
  }
}`;

const aggregationCode = `// Backend for Frontend (BFF) Pattern

// Mobile-optimized API Gateway
class MobileGateway extends APIGateway {
  // Aggregate multiple service calls
  @Cache({ ttl: 60 })
  async getDashboard(userId: string): Promise<Dashboard> {
    // Parallel calls to microservices
    const [user, orders, recommendations, notifications] = 
      await Promise.all([
        this.userService.getProfile(userId),
        this.orderService.getRecent(userId, 5),
        this.recService.getForUser(userId, 10),
        this.notifyService.getUnread(userId),
      ]);
    
    // Transform for mobile consumption
    return {
      user: this.transformUser(user),
      orders: orders.map(this.transformOrder),
      recommendations: recommendations.map(this.transformProduct),
      notifications: this.transformNotifications(notifications),
    };
  }
}

// Web-optimized API Gateway  
class WebGateway extends APIGateway {
  @Cache({ ttl: 30 })
  async getDashboard(userId: string): Promise<Dashboard> {
    // More detailed response for web
    const [user, orders, stats, activity] = await Promise.all([
      this.userService.getFullProfile(userId),
      this.orderService.getAll(userId),
      this.analyticsService.getUserStats(userId),
      this.activityService.getRecent(userId),
    ]);
    
    return {
      user,
      orders,
      analytics: stats,
      activityFeed: activity,
    };
  }
}

// Gateway Router
const gatewayRouter = {
  '/api/mobile/*': new MobileGateway(mobileConfig),
  '/api/web/*': new WebGateway(webConfig),
  '/api/admin/*': new AdminGateway(adminConfig),
};`;

export default function Slide137({ isActive }: { isActive: boolean }) {
  const [activeRequest, setActiveRequest] = useState<number | null>(null);
  const [flowStep, setFlowStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveRequest(null);
      setFlowStep(0);
      return;
    }

    const interval = setInterval(() => {
      setFlowStep(prev => (prev + 1) % 8);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const middlewareLayers = [
    { name: 'Authentication', icon: Lock, color: '#EF4444', desc: 'JWT/OAuth validation' },
    { name: 'Rate Limiting', icon: Filter, color: '#F59E0B', desc: 'Throttle requests' },
    { name: 'Validation', icon: Shield, color: '#10b981', desc: 'Schema validation' },
    { name: 'Routing', icon: ArrowRight, color: '#3B82F6', desc: 'Service routing' },
    { name: 'Load Balance', icon: Zap, color: '#8B5CF6', desc: 'Instance selection' },
  ];

  const services = [
    { name: 'User Service', color: '#10b981' },
    { name: 'Order Service', color: '#3B82F6' },
    { name: 'Payment Service', color: '#8B5CF6' },
    { name: 'Inventory Service', color: '#F59E0B' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Single Entry Point, Authentication & Request Routing">
        API Gateway Pattern
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* API Gateway Implementation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-violet-400" />
            API Gateway Implementation
          </h4>
          <CodeBlock code={apiGatewayCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* BFF Pattern */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            Backend for Frontend (BFF)
          </h4>
          <CodeBlock code={aggregationCode} language="typescript" showLineNumbers={false} />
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
            {/* Gateway Architecture */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Server className="w-4 h-4 text-matrix-400" />
                API Gateway Architecture
              </h5>

              <svg width="100%" height="200" viewBox="0 0 500 200">
                {/* Clients */}
                <g>
                  <text x="30" y="30" className="text-[10px] font-semibold fill-white/70">
                    Clients
                  </text>
                  {['Web', 'Mobile', 'IoT'].map((client, i) => (
                    <g key={client}>
                      <motion.rect
                        x="10"
                        y={45 + i * 50}
                        width="50"
                        height="35"
                        rx="6"
                        fill={flowStep === 0 || flowStep === 7 ? '#8B5CF620' : '#8B5CF610'}
                        stroke="#8B5CF6"
                        strokeWidth={flowStep === 0 ? 2 : 1}
                      />
                      <text
                        x="35"
                        y={67 + i * 50}
                        textAnchor="middle"
                        className="text-[9px] fill-violet-400 font-semibold"
                      >
                        {client}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Request arrows */}
                {[0, 1, 2].map(i => (
                  <motion.path
                    key={i}
                    d={`M 65 ${62 + i * 50} L 95 ${62 + i * 50} L 95 100 L 115 100`}
                    fill="none"
                    stroke={flowStep >= 1 && flowStep <= 6 ? '#8B5CF6' : 'rgba(139, 92, 246, 0.3)'}
                    strokeWidth={flowStep >= 1 && flowStep <= 6 ? 2 : 1}
                    strokeDasharray="4 2"
                    animate={flowStep >= 1 && flowStep <= 6 ? { strokeDashoffset: [0, -12] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                ))}

                {/* API Gateway */}
                <g>
                  <motion.rect
                    x="115"
                    y="25"
                    width="100"
                    height="150"
                    rx="8"
                    fill={flowStep >= 1 && flowStep <= 5 ? '#10b98120' : '#10b98110'}
                    stroke="#10b981"
                    strokeWidth={flowStep >= 1 && flowStep <= 5 ? 2 : 1}
                  />
                  <text
                    x="165"
                    y="45"
                    textAnchor="middle"
                    className="text-[10px] font-bold fill-green-400"
                  >
                    API Gateway
                  </text>

                  {/* Middleware layers */}
                  {middlewareLayers.map((layer, i) => (
                    <motion.g
                      key={layer.name}
                      animate={flowStep === i + 1 ? { scale: 1.05, opacity: 1 } : { scale: 1, opacity: 0.7 }}
                    >
                      <rect
                        x="125"
                        y={55 + i * 22}
                        width="80"
                        height="18"
                        rx="4"
                        fill={flowStep === i + 1 ? `${layer.color}40` : `${layer.color}20`}
                        stroke={layer.color}
                        strokeWidth={flowStep === i + 1 ? 2 : 0.5}
                      />
                      <text
                        x="165"
                        y={67 + i * 22}
                        textAnchor="middle"
                        className="text-[8px] fill-white font-semibold"
                      >
                        {layer.name}
                      </text>
                    </motion.g>
                  ))}
                </g>

                {/* Routing arrows to services */}
                {services.map((_, i) => (
                  <motion.path
                    key={i}
                    d={`M 220 100 L 250 100 L 280 ${55 + i * 40}`}
                    fill="none"
                    stroke={flowStep === 6 ? '#3B82F6' : 'rgba(59, 130, 246, 0.3)'}
                    strokeWidth={flowStep === 6 ? 2 : 1}
                    strokeDasharray="4 2"
                    animate={flowStep === 6 ? { strokeDashoffset: [0, -12] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                ))}

                {/* Microservices */}
                <g>
                  <text x="320" y="30" className="text-[10px] font-semibold fill-white/70">
                    Microservices
                  </text>
                  {services.map((service, i) => (
                    <g key={service.name}>
                      <motion.rect
                        x="290"
                        y={40 + i * 40}
                        width="90"
                        height="30"
                        rx="6"
                        fill={flowStep === 6 ? `${service.color}30` : `${service.color}15`}
                        stroke={service.color}
                        strokeWidth={flowStep === 6 ? 2 : 1}
                        animate={flowStep === 6 ? { scale: [1, 1.02, 1] } : {}}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                      />
                      <text
                        x="335"
                        y={60 + i * 40}
                        textAnchor="middle"
                        className="text-[8px] fill-white font-semibold"
                      >
                        {service.name}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Databases */}
                <g>
                  {services.map((service, i) => (
                    <g key={`db-${i}`}>
                      <motion.ellipse
                        cx="430"
                        cy={55 + i * 40}
                        rx="20"
                        ry="10"
                        fill={`${service.color}20`}
                        stroke={service.color}
                        strokeWidth="0.5"
                      />
                      <motion.rect
                        x="410"
                        y={55 + i * 40}
                        width="40"
                        height="15"
                        fill={`${service.color}20`}
                        stroke={service.color}
                        strokeWidth="0.5"
                      />
                      <motion.ellipse
                        cx="430"
                        cy={70 + i * 40}
                        rx="20"
                        ry="10"
                        fill={`${service.color}20`}
                        stroke={service.color}
                        strokeWidth="0.5"
                      />
                    </g>
                  ))}
                  <line x1="380" y1="55" x2="405" y2="55" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="380" y1="95" x2="405" y2="95" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="380" y1="135" x2="405" y2="135" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="380" y1="175" x2="405" y2="175" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                </g>
              </svg>
            </div>

            {/* Gateway Features */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-blue-400" />
                Gateway Features
              </h5>

              <div className="space-y-2">
                {[
                  { feature: 'Authentication', desc: 'JWT, OAuth, API Keys', active: flowStep === 1 },
                  { feature: 'Rate Limiting', desc: 'Token bucket, sliding window', active: flowStep === 2 },
                  { feature: 'Request Validation', desc: 'Schema, headers, params', active: flowStep === 3 },
                  { feature: 'Routing', desc: 'Path, header, query-based', active: flowStep === 4 },
                  { feature: 'Load Balancing', desc: 'Round robin, least conn', active: flowStep === 5 },
                  { feature: 'Caching', desc: 'Response caching, CDN', active: false },
                  { feature: 'Transformation', desc: 'Request/Response mapping', active: false },
                  { feature: 'Observability', desc: 'Logging, tracing, metrics', active: false },
                ].map((item, i) => (
                  <motion.div
                    key={item.feature}
                    className={`p-2 rounded-lg transition-all ${
                      item.active ? 'bg-matrix-500/30 border border-matrix-500' : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.05 }}
                  >
                    <div className={`text-[10px] font-semibold ${item.active ? 'text-matrix-400' : 'text-white/70'}`}>
                      {item.feature}
                    </div>
                    <div className="text-[8px] text-white/40">{item.desc}</div>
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
