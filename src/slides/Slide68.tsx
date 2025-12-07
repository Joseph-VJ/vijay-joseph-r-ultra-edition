import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Grid, ArrowLeftRight, Shield, Search, Database, Box } from 'lucide-react';

const serviceCode = `// Microservice - Order Service
@Controller('/orders')
@Injectable()
export class OrderController {
  constructor(
    private orderService: OrderService,
    private eventBus: EventBus,
    private circuitBreaker: CircuitBreaker
  ) {}

  @Post('/')
  @UseGuards(AuthGuard)
  async createOrder(@Body() dto: CreateOrderDto) {
    // Validate with inventory service via circuit breaker
    const available = await this.circuitBreaker.call(
      () => this.inventoryClient.checkStock(dto.items),
      { fallback: () => this.getCachedStock(dto.items) }
    );

    if (!available) {
      throw new BadRequestException('Items out of stock');
    }

    // Create order in local database
    const order = await this.orderService.create(dto);

    // Publish domain event
    await this.eventBus.publish(new OrderCreatedEvent(order));

    return { orderId: order.id, status: 'created' };
  }

  @Get('/:id')
  async getOrder(@Param('id') id: string) {
    return this.orderService.findById(id);
  }
}`;

const gatewayCode = `// API Gateway Pattern
const gateway = new APIGateway({
  routes: [
    {
      path: '/api/orders/*',
      target: 'http://order-service:3001',
      rateLimit: { max: 1000, window: '1m' },
      auth: 'jwt'
    },
    {
      path: '/api/users/*',
      target: 'http://user-service:3002',
      rateLimit: { max: 500, window: '1m' },
      auth: 'jwt'
    },
    {
      path: '/api/payments/*',
      target: 'http://payment-service:3003',
      rateLimit: { max: 100, window: '1m' },
      auth: 'jwt',
      retry: { attempts: 3, delay: 1000 }
    }
  ],
  middleware: [
    logging(),
    metrics(),
    tracing(),
    authentication(),
    rateLimit()
  ]
});

// Service Discovery with Consul
const discovery = new ServiceDiscovery({
  consul: { host: 'consul', port: 8500 },
  healthCheck: {
    interval: '10s',
    timeout: '5s'
  }
});`;

const sagaCode = `// Saga Pattern for Distributed Transactions
class OrderSaga {
  constructor(
    private orderService: OrderService,
    private paymentService: PaymentService,
    private inventoryService: InventoryService
  ) {}

  async execute(dto: CreateOrderDto): Promise<Order> {
    const saga = new SagaBuilder()
      // Step 1: Reserve inventory
      .step('reserve-inventory')
        .invoke(() => this.inventoryService.reserve(dto.items))
        .compensate((ctx) => this.inventoryService.release(ctx.reservationId))
      
      // Step 2: Process payment
      .step('process-payment')
        .invoke((ctx) => this.paymentService.charge({
          amount: dto.total,
          customerId: dto.customerId
        }))
        .compensate((ctx) => this.paymentService.refund(ctx.paymentId))
      
      // Step 3: Create order
      .step('create-order')
        .invoke((ctx) => this.orderService.create({
          ...dto,
          paymentId: ctx.paymentId,
          reservationId: ctx.reservationId
        }))
        .compensate((ctx) => this.orderService.cancel(ctx.orderId))
      
      .build();

    return saga.run();
  }
}`;

const services = [
  { name: 'API Gateway', icon: Shield, color: 'from-amber-500 to-orange-500' },
  { name: 'Order Service', icon: Box, color: 'from-blue-500 to-cyan-500' },
  { name: 'User Service', icon: Search, color: 'from-purple-500 to-pink-500' },
  { name: 'Payment Service', icon: Database, color: 'from-green-500 to-emerald-500' },
  { name: 'Inventory', icon: Grid, color: 'from-red-500 to-rose-500' },
];

export default function Slide68({ isActive }: { isActive: boolean }) {
  const [activeConnections, setActiveConnections] = useState<[number, number][]>([]);

  useEffect(() => {
    if (!isActive) {
      setActiveConnections([]);
      return;
    }

    const connections: [number, number][] = [
      [0, 1], [0, 2], [0, 3], [1, 4], [1, 3], [3, 4]
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < connections.length) {
        setActiveConnections(prev => [...prev, connections[index]]);
        index++;
      } else {
        setActiveConnections([]);
        index = 0;
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive]);

  const isConnectionActive = (from: number, to: number) => {
    return activeConnections.some(([f, t]) => (f === from && t === to) || (f === to && t === from));
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Distributed Services Architecture"
      >
        Microservices Patterns
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Service Implementation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-cyber-violet-400" />
            Microservice
          </h4>
          <CodeBlock 
            code={serviceCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* API Gateway */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green-400" />
            API Gateway
          </h4>
          <CodeBlock 
            code={gatewayCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Saga Pattern */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowLeftRight className="w-4 h-4 text-amber-400" />
            Saga Pattern
          </h4>
          <CodeBlock 
            code={sagaCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Microservices Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Grid className="w-4 h-4 text-neon-pink-400" />
            Service Mesh Architecture
          </h4>

          <div className="relative h-40">
            {/* Services */}
            {services.map((service, i) => {
              const Icon = service.icon;
              const positions = [
                { x: '50%', y: '0%' },    // Gateway top center
                { x: '25%', y: '60%' },   // Order bottom left
                { x: '75%', y: '60%' },   // User bottom right
                { x: '0%', y: '35%' },    // Payment left
                { x: '100%', y: '35%' },  // Inventory right
              ];

              return (
                <motion.div
                  key={service.name}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: positions[i].x, top: positions[i].y }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${service.color} shadow-lg`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-xs text-center mt-1 font-semibold whitespace-nowrap">
                    {service.name}
                  </div>
                  
                  {/* Connection lines */}
                  {services.slice(i + 1).map((_, j) => {
                    const targetIdx = i + j + 1;
                    const active = isConnectionActive(i, targetIdx);
                    
                    return (
                      <motion.div
                        key={`${i}-${targetIdx}`}
                        className={`absolute w-16 h-0.5 origin-left transition-all duration-300 ${
                          active ? 'bg-matrix-green-400' : 'bg-white/10'
                        }`}
                        style={{
                          transform: `rotate(${(targetIdx - i) * 30}deg)`,
                        }}
                        animate={{
                          boxShadow: active 
                            ? '0 0 10px rgba(16, 185, 129, 0.8)'
                            : 'none',
                        }}
                      />
                    );
                  })}
                </motion.div>
              );
            })}
          </div>

          {/* Patterns grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Circuit Breaker', desc: 'Fault tolerance' },
              { label: 'Service Discovery', desc: 'Dynamic routing' },
              { label: 'Load Balancing', desc: 'Distribute traffic' },
              { label: 'Sidecar Proxy', desc: 'Service mesh' },
            ].map((pattern, i) => (
              <motion.div
                key={pattern.label}
                className="p-2 rounded-lg bg-white/5 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-sm font-semibold text-cyber-violet-400">{pattern.label}</div>
                <div className="text-xs text-white/50">{pattern.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
