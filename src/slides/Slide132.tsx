import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Box, Layers, ArrowRight, Database, Cloud, Server, Code } from 'lucide-react';

const cleanArchitectureCode = `// Clean Architecture Layers

// Domain Layer (innermost - no dependencies)
// ├── entities/
// │   └── User.ts, Order.ts, Product.ts
// ├── value-objects/
// │   └── Email.ts, Money.ts, Address.ts
// └── repositories/ (interfaces only)
//     └── IUserRepository.ts

// Entity - Pure business logic
class Order {
  constructor(
    public readonly id: OrderId,
    public readonly customerId: CustomerId,
    private items: OrderItem[],
    private status: OrderStatus,
  ) {}
  
  addItem(product: Product, quantity: number): void {
    if (this.status !== 'draft') {
      throw new DomainError('Cannot modify confirmed order');
    }
    this.items.push(new OrderItem(product.id, quantity, product.price));
  }
  
  confirm(): void {
    if (this.items.length === 0) {
      throw new DomainError('Cannot confirm empty order');
    }
    this.status = 'confirmed';
  }
  
  get total(): Money {
    return this.items.reduce(
      (sum, item) => sum.add(item.subtotal),
      Money.zero('USD')
    );
  }
}

// Application Layer (use cases)
// ├── use-cases/
// │   └── CreateOrderUseCase.ts
// └── dto/
//     └── CreateOrderRequest.ts

class CreateOrderUseCase {
  constructor(
    private readonly orderRepo: IOrderRepository,
    private readonly productRepo: IProductRepository,
    private readonly eventBus: IEventBus,
  ) {}
  
  async execute(request: CreateOrderRequest): Promise<OrderId> {
    // Validate products exist
    const products = await this.productRepo.findByIds(
      request.items.map(i => i.productId)
    );
    
    // Create order with domain logic
    const order = Order.create(request.customerId);
    for (const item of request.items) {
      const product = products.find(p => p.id.equals(item.productId));
      order.addItem(product, item.quantity);
    }
    
    // Persist and publish events
    await this.orderRepo.save(order);
    await this.eventBus.publishAll(order.domainEvents);
    
    return order.id;
  }
}`;

const hexagonalCode = `// Hexagonal Architecture (Ports & Adapters)

// Ports (interfaces defined by application)
interface OrderRepository {      // Output port
  save(order: Order): Promise<void>;
  findById(id: OrderId): Promise<Order | null>;
}

interface PaymentGateway {       // Output port
  charge(amount: Money, card: Card): Promise<PaymentResult>;
}

interface OrderAPI {             // Input port
  createOrder(request: CreateOrderRequest): Promise<OrderId>;
  getOrder(id: string): Promise<OrderDTO>;
}

// Adapters (implementations)

// Infrastructure Adapters (driven/output)
class PostgresOrderRepository implements OrderRepository {
  constructor(private readonly db: PrismaClient) {}
  
  async save(order: Order): Promise<void> {
    await this.db.order.upsert({
      where: { id: order.id.value },
      create: this.toRecord(order),
      update: this.toRecord(order),
    });
  }
}

class StripePaymentGateway implements PaymentGateway {
  async charge(amount: Money, card: Card): Promise<PaymentResult> {
    const result = await stripe.paymentIntents.create({
      amount: amount.cents,
      currency: amount.currency,
      payment_method: card.stripeToken,
    });
    return PaymentResult.fromStripe(result);
  }
}

// Driving Adapters (input)
class ExpressOrderController {
  constructor(private readonly orderService: OrderAPI) {}
  
  @Post('/orders')
  async create(req: Request, res: Response) {
    const orderId = await this.orderService.createOrder(req.body);
    res.status(201).json({ id: orderId.value });
  }
}

class GraphQLOrderResolver {
  constructor(private readonly orderService: OrderAPI) {}
  
  @Mutation()
  async createOrder(@Args() input: CreateOrderInput) {
    return this.orderService.createOrder(input);
  }
}`;

const dependencyRuleCode = `// Dependency Rule: Dependencies point inward

/*
┌─────────────────────────────────────────────────────────┐
│                    Frameworks & Drivers                 │
│  ┌─────────────────────────────────────────────────┐   │
│  │              Interface Adapters                  │   │
│  │  ┌─────────────────────────────────────────┐    │   │
│  │  │          Application Layer               │    │   │
│  │  │  ┌─────────────────────────────────┐    │    │   │
│  │  │  │       Domain / Entities         │    │    │   │
│  │  │  │    (Pure business logic)        │    │    │   │
│  │  │  └─────────────────────────────────┘    │    │   │
│  │  └─────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
*/

// ✅ Correct: Outer depends on inner
class PostgresUserRepo implements IUserRepository {
  // Implementation depends on domain interface
}

// ❌ Wrong: Inner depends on outer
class User {
  // Domain should NEVER import from infrastructure
  // private db: PrismaClient; // BAD!
}

// Dependency Injection Container
const container = new Container();

// Register interfaces with implementations
container.bind(IUserRepository).to(PostgresUserRepo);
container.bind(IPaymentGateway).to(StripeGateway);
container.bind(IEventBus).to(KafkaEventBus);

// Resolve use cases with dependencies injected
const createOrder = container.resolve(CreateOrderUseCase);
// Dependencies automatically injected based on interfaces`;

export default function Slide132({ isActive }: { isActive: boolean }) {
  const [activeLayer, setActiveLayer] = useState(0);

  const layers = [
    { name: 'Domain', color: '#8B5CF6', size: 60, desc: 'Entities, Value Objects' },
    { name: 'Application', color: '#3B82F6', size: 100, desc: 'Use Cases, DTOs' },
    { name: 'Adapters', color: '#10b981', size: 140, desc: 'Controllers, Repos' },
    { name: 'Frameworks', color: '#F59E0B', size: 180, desc: 'Express, Prisma' },
  ];

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setActiveLayer(prev => (prev + 1) % layers.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isActive, layers.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Clean Architecture, Hexagonal & Dependency Inversion">
        Architecture Patterns
      </SlideTitle>

      <div className="grid grid-cols-3 gap-4 flex-1">
        {/* Clean Architecture */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            Clean Architecture
          </h4>
          <CodeBlock code={cleanArchitectureCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Hexagonal */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-blue-400" />
            Hexagonal (Ports & Adapters)
          </h4>
          <CodeBlock code={hexagonalCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Dependency Rule */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-green-400" />
            Dependency Rule
          </h4>
          <CodeBlock code={dependencyRuleCode} language="typescript" showLineNumbers={false} />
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
          <div className="grid grid-cols-2 gap-8">
            {/* Concentric circles */}
            <div className="flex flex-col items-center">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                Clean Architecture Layers
              </h5>

              <svg width="200" height="200" viewBox="0 0 200 200">
                {layers.map((layer, i) => (
                  <motion.circle
                    key={layer.name}
                    cx="100"
                    cy="100"
                    r={layer.size / 2}
                    fill={`${layer.color}${activeLayer === i ? '40' : '15'}`}
                    stroke={layer.color}
                    strokeWidth={activeLayer === i ? 3 : 1}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: (layers.length - i) * 0.1, duration: 0.5 }}
                  />
                ))}

                {/* Labels */}
                {layers.map((layer, i) => {
                  const y = 100 - layer.size / 2 + 15;
                  return (
                    <text
                      key={`label-${layer.name}`}
                      x="100"
                      y={y}
                      textAnchor="middle"
                      className="text-[9px] font-semibold"
                      fill={layer.color}
                    >
                      {layer.name}
                    </text>
                  );
                })}

                {/* Arrows pointing inward */}
                <defs>
                  <marker id="arrowInward" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                    <polygon points="6 0, 6 6, 0 3" fill="rgba(255,255,255,0.5)" />
                  </marker>
                </defs>
                <line x1="170" y1="100" x2="140" y2="100" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrowInward)" />
                <line x1="100" y1="170" x2="100" y2="140" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" markerEnd="url(#arrowInward)" />
              </svg>

              {/* Current layer info */}
              <motion.div
                className="mt-2 p-2 rounded-lg text-center"
                style={{ backgroundColor: `${layers[activeLayer].color}20` }}
                key={activeLayer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="text-xs font-semibold" style={{ color: layers[activeLayer].color }}>
                  {layers[activeLayer].name}
                </div>
                <div className="text-[10px] text-white/50">{layers[activeLayer].desc}</div>
              </motion.div>
            </div>

            {/* Hexagonal diagram */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Box className="w-4 h-4 text-blue-400" />
                Hexagonal Architecture
              </h5>

              <svg width="100%" height="180" viewBox="0 0 300 180">
                {/* Hexagon */}
                <polygon
                  points="150,10 250,50 250,130 150,170 50,130 50,50"
                  fill="rgba(139, 92, 246, 0.2)"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />
                <text x="150" y="95" textAnchor="middle" className="text-[12px] fill-purple-400 font-semibold">
                  Domain
                </text>

                {/* Input Adapters (left) */}
                {[
                  { name: 'REST API', y: 40, color: '#10b981' },
                  { name: 'GraphQL', y: 90, color: '#10b981' },
                  { name: 'CLI', y: 140, color: '#10b981' },
                ].map(adapter => (
                  <g key={adapter.name}>
                    <rect x="0" y={adapter.y} width="45" height="25" rx="4" fill={`${adapter.color}30`} stroke={adapter.color} />
                    <text x="22" y={adapter.y + 16} textAnchor="middle" className="text-[7px] fill-green-400">{adapter.name}</text>
                    <line x1="45" y1={adapter.y + 12} x2="50" y2={adapter.y + 12} stroke={adapter.color} strokeWidth="2" />
                  </g>
                ))}

                {/* Output Adapters (right) */}
                {[
                  { name: 'PostgreSQL', y: 40, color: '#3B82F6' },
                  { name: 'Redis', y: 90, color: '#3B82F6' },
                  { name: 'Stripe', y: 140, color: '#3B82F6' },
                ].map(adapter => (
                  <g key={adapter.name}>
                    <rect x="255" y={adapter.y} width="45" height="25" rx="4" fill={`${adapter.color}30`} stroke={adapter.color} />
                    <text x="277" y={adapter.y + 16} textAnchor="middle" className="text-[7px] fill-blue-400">{adapter.name}</text>
                    <line x1="250" y1={adapter.y + 12} x2="255" y2={adapter.y + 12} stroke={adapter.color} strokeWidth="2" />
                  </g>
                ))}

                {/* Port labels */}
                <text x="60" y="25" className="text-[8px] fill-green-400">Input Ports</text>
                <text x="215" y="25" className="text-[8px] fill-blue-400">Output Ports</text>
              </svg>

              {/* Benefits */}
              <div className="grid grid-cols-3 gap-2 mt-2">
                {[
                  { icon: Code, label: 'Testable', desc: 'Mock adapters' },
                  { icon: Server, label: 'Flexible', desc: 'Swap implementations' },
                  { icon: Cloud, label: 'Independent', desc: 'Domain isolated' },
                ].map((benefit, i) => {
                  const Icon = benefit.icon;
                  return (
                    <motion.div
                      key={benefit.label}
                      className="p-2 rounded-lg bg-white/5 text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <Icon className="w-4 h-4 mx-auto mb-1 text-primary-400" />
                      <div className="text-[10px] font-semibold">{benefit.label}</div>
                      <div className="text-[8px] text-white/40">{benefit.desc}</div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
