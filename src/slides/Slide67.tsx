import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Split, Database, ArrowRight, Zap, Eye, PenTool, MessageSquare } from 'lucide-react';

const cqrsCode = `// CQRS - Command Query Responsibility Segregation

// Commands - Write Side
interface Command {
  type: string;
  payload: unknown;
  metadata: { userId: string; timestamp: Date };
}

class CommandBus {
  private handlers = new Map<string, CommandHandler>();

  register(type: string, handler: CommandHandler) {
    this.handlers.set(type, handler);
  }

  async dispatch(command: Command): Promise<void> {
    const handler = this.handlers.get(command.type);
    if (!handler) throw new Error(\`No handler for \${command.type}\`);
    
    // Validate & execute
    await handler.validate(command);
    await handler.handle(command);
  }
}

// Create Order Command Handler
class CreateOrderHandler implements CommandHandler {
  async validate(cmd: CreateOrderCommand) {
    if (!cmd.payload.items.length) {
      throw new ValidationError('Order must have items');
    }
  }

  async handle(cmd: CreateOrderCommand) {
    const order = Order.create(cmd.payload);
    await this.repository.save(order);
    await this.eventBus.publish(order.getUncommittedEvents());
  }
}`;

const queryCode = `// Queries - Read Side
interface Query<T> {
  type: string;
  params: unknown;
}

class QueryBus {
  private handlers = new Map<string, QueryHandler>();

  register(type: string, handler: QueryHandler) {
    this.handlers.set(type, handler);
  }

  async execute<T>(query: Query<T>): Promise<T> {
    const handler = this.handlers.get(query.type);
    if (!handler) throw new Error(\`No handler for \${query.type}\`);
    return handler.handle(query);
  }
}

// Get Orders Query Handler
class GetOrdersHandler implements QueryHandler<GetOrdersQuery, Order[]> {
  constructor(private readDb: ReadDatabase) {}

  async handle(query: GetOrdersQuery): Promise<OrderView[]> {
    // Query from optimized read model
    return this.readDb.query(\`
      SELECT * FROM order_views
      WHERE customer_id = $1
      ORDER BY created_at DESC
      LIMIT $2
    \`, [query.params.customerId, query.params.limit]);
  }
}`;

const syncCode = `// Event Handler - Sync Read Models
class OrderEventHandler {
  constructor(
    private readDb: ReadDatabase,
    private cache: CacheService,
    private search: SearchService
  ) {}

  @EventHandler('OrderCreated')
  async onOrderCreated(event: OrderCreatedEvent) {
    // Update PostgreSQL read model
    await this.readDb.insert('order_views', {
      order_id: event.aggregateId,
      customer_id: event.data.customerId,
      total: event.data.total,
      status: 'pending'
    });

    // Update Redis cache
    await this.cache.set(
      \`order:\${event.aggregateId}\`,
      event.data,
      { ttl: 3600 }
    );

    // Update Elasticsearch
    await this.search.index('orders', {
      id: event.aggregateId,
      ...event.data
    });
  }

  @EventHandler('OrderShipped')
  async onOrderShipped(event: OrderShippedEvent) {
    await this.readDb.update('order_views',
      { status: 'shipped' },
      { order_id: event.aggregateId }
    );
  }
}`;

const flowSteps = [
  { icon: PenTool, label: 'Command', side: 'write', color: 'text-red-400' },
  { icon: Zap, label: 'Handler', side: 'write', color: 'text-amber-400' },
  { icon: Database, label: 'Write DB', side: 'write', color: 'text-orange-400' },
  { icon: MessageSquare, label: 'Events', side: 'sync', color: 'text-purple-400' },
  { icon: Database, label: 'Read DB', side: 'read', color: 'text-cyan-400' },
  { icon: Eye, label: 'Query', side: 'read', color: 'text-matrix-green-400' },
];

export default function Slide67({ isActive }: { isActive: boolean }) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveStep(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % flowSteps.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Separate Read & Write Operations"
      >
        CQRS Pattern
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Commands */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <PenTool className="w-4 h-4 text-red-400" />
            Commands (Write)
          </h4>
          <CodeBlock 
            code={cqrsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Queries */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-matrix-green-400" />
            Queries (Read)
          </h4>
          <CodeBlock 
            code={queryCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Event Handlers */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            Event Sync
          </h4>
          <CodeBlock 
            code={syncCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* CQRS Flow Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Split className="w-4 h-4 text-neon-pink-400" />
            CQRS Data Flow
          </h4>

          <div className="relative">
            {/* Side labels */}
            <div className="flex justify-between mb-2 text-xs font-semibold">
              <span className="text-red-400 px-2">WRITE SIDE</span>
              <span className="text-purple-400">EVENTS</span>
              <span className="text-matrix-green-400 px-2">READ SIDE</span>
            </div>

            {/* Flow steps */}
            <div className="flex items-center justify-between relative">
              {/* Background track */}
              <div className="absolute inset-y-0 left-0 w-1/3 bg-red-500/10 rounded-l-lg" />
              <div className="absolute inset-y-0 left-1/3 right-1/3 bg-purple-500/10" />
              <div className="absolute inset-y-0 right-0 w-1/3 bg-green-500/10 rounded-r-lg" />

              {flowSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    className="relative z-10 flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <motion.div
                      className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                        i === activeStep
                          ? `${step.color} bg-white/20 border-current shadow-lg`
                          : 'bg-white/5 border-white/20 text-white/50'
                      }`}
                      animate={{
                        scale: i === activeStep ? 1.15 : 1,
                      }}
                    >
                      <Icon className="w-6 h-6" />
                    </motion.div>
                    <div className={`mt-2 text-xs font-semibold ${
                      i === activeStep ? step.color : 'text-white/50'
                    }`}>
                      {step.label}
                    </div>
                    
                    {i < flowSteps.length - 1 && (
                      <motion.div
                        className="absolute right-[-1.5rem] top-7"
                        animate={{
                          x: i === activeStep ? [0, 5, 0] : 0,
                          opacity: i === activeStep ? 1 : 0.3,
                        }}
                        transition={{ duration: 0.5, repeat: i === activeStep ? Infinity : 0 }}
                      >
                        <ArrowRight className={`w-5 h-5 ${
                          i === activeStep ? step.color : 'text-white/30'
                        }`} />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Benefits grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-4 border-t border-white/10">
            {[
              { label: 'Independent Scaling', desc: 'Scale reads/writes separately', icon: '📈' },
              { label: 'Optimized Models', desc: 'Each side optimized for use case', icon: '⚡' },
              { label: 'Flexibility', desc: 'Different DBs per side', icon: '🔧' },
              { label: 'Eventual Consistency', desc: 'Async sync via events', icon: '⏳' },
            ].map((benefit, i) => (
              <motion.div
                key={benefit.label}
                className="text-center p-3 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-xl mb-1">{benefit.icon}</div>
                <div className="text-sm font-semibold text-cyber-violet-400">{benefit.label}</div>
                <div className="text-xs text-white/50">{benefit.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
