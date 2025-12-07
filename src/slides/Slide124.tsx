import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Database, ArrowRight, GitBranch, Zap, History } from 'lucide-react';

const cqrsCode = `// CQRS - Command Query Responsibility Segregation

// Commands - Write Side (Domain-focused)
interface CreateOrderCommand {
  type: 'CreateOrder';
  customerId: string;
  items: { productId: string; quantity: number }[];
  shippingAddress: Address;
}

class OrderCommandHandler {
  async handle(command: CreateOrderCommand): Promise<string> {
    // Validate business rules
    const customer = await this.customerRepo.findById(command.customerId);
    if (!customer.isActive) {
      throw new BusinessError('Customer account inactive');
    }
    
    // Create aggregate
    const order = Order.create({
      customerId: command.customerId,
      items: command.items,
      shippingAddress: command.shippingAddress,
    });
    
    // Persist and publish events
    await this.orderRepo.save(order);
    await this.eventBus.publishAll(order.domainEvents);
    
    return order.id;
  }
}

// Queries - Read Side (Optimized for reads)
interface OrderSummaryQuery {
  customerId: string;
  status?: OrderStatus;
  limit?: number;
}

class OrderQueryHandler {
  // Read from denormalized read model
  async getOrderSummaries(query: OrderSummaryQuery) {
    return this.readDb.query(\`
      SELECT 
        o.id, o.status, o.total,
        o.created_at, o.item_count,
        c.name as customer_name
      FROM order_summaries o
      JOIN customer_cache c ON o.customer_id = c.id
      WHERE o.customer_id = $1
        AND ($2::text IS NULL OR o.status = $2)
      ORDER BY o.created_at DESC
      LIMIT $3
    \`, [query.customerId, query.status, query.limit || 10]);
  }
}

// Read Model Projector (Event Handler)
class OrderSummaryProjector {
  @OnEvent('OrderCreated')
  async onOrderCreated(event: OrderCreatedEvent) {
    await this.readDb.insert('order_summaries', {
      id: event.orderId,
      customer_id: event.customerId,
      status: 'pending',
      total: event.total,
      item_count: event.items.length,
      created_at: event.timestamp,
    });
  }
  
  @OnEvent('OrderShipped')
  async onOrderShipped(event: OrderShippedEvent) {
    await this.readDb.update('order_summaries', 
      { id: event.orderId },
      { status: 'shipped', shipped_at: event.timestamp }
    );
  }
}`;

const eventSourcingCode = `// Event Sourcing - Store events, not state

// Event Store
interface EventStore {
  append(
    streamId: string,
    events: DomainEvent[],
    expectedVersion: number
  ): Promise<void>;
  
  readStream(streamId: string): Promise<DomainEvent[]>;
  
  subscribe(
    eventTypes: string[],
    handler: (event: DomainEvent) => Promise<void>
  ): Subscription;
}

// Aggregate with Event Sourcing
class Order extends AggregateRoot {
  private status: OrderStatus = 'draft';
  private items: OrderItem[] = [];
  private total: number = 0;
  
  // Reconstruct state from events
  static fromHistory(events: DomainEvent[]): Order {
    const order = new Order();
    events.forEach(event => order.apply(event, false));
    return order;
  }
  
  // Command handlers produce events
  addItem(productId: string, quantity: number, price: number) {
    if (this.status !== 'draft') {
      throw new Error('Cannot modify confirmed order');
    }
    
    this.apply(new ItemAddedEvent({
      orderId: this.id,
      productId,
      quantity,
      price,
    }));
  }
  
  confirm() {
    if (this.items.length === 0) {
      throw new Error('Cannot confirm empty order');
    }
    
    this.apply(new OrderConfirmedEvent({
      orderId: this.id,
      total: this.total,
      confirmedAt: new Date(),
    }));
  }
  
  // Event handlers update state
  protected when(event: DomainEvent): void {
    switch (event.type) {
      case 'ItemAdded':
        this.items.push({
          productId: event.productId,
          quantity: event.quantity,
          price: event.price,
        });
        this.total += event.quantity * event.price;
        break;
        
      case 'OrderConfirmed':
        this.status = 'confirmed';
        break;
    }
  }
}

// Repository using Event Store
class EventSourcedOrderRepository {
  async findById(id: string): Promise<Order> {
    const events = await this.eventStore.readStream(\`order-\${id}\`);
    if (events.length === 0) throw new NotFoundError();
    return Order.fromHistory(events);
  }
  
  async save(order: Order): Promise<void> {
    await this.eventStore.append(
      \`order-\${order.id}\`,
      order.uncommittedEvents,
      order.version
    );
  }
}`;

export default function Slide124({ isActive }: { isActive: boolean }) {
  const [eventStream, setEventStream] = useState<string[]>([]);
  const [currentState, setCurrentState] = useState({ items: 0, total: 0, status: 'draft' });

  useEffect(() => {
    if (!isActive) {
      setEventStream([]);
      setCurrentState({ items: 0, total: 0, status: 'draft' });
      return;
    }

    const events = [
      { type: 'ItemAdded', data: 'Laptop ($999)' },
      { type: 'ItemAdded', data: 'Mouse ($49)' },
      { type: 'ItemAdded', data: 'Keyboard ($129)' },
      { type: 'OrderConfirmed', data: 'Total: $1,177' },
      { type: 'PaymentReceived', data: 'Card ****4242' },
      { type: 'OrderShipped', data: 'Tracking: 1Z999' },
    ];

    let index = 0;
    const interval = setInterval(() => {
      if (index < events.length) {
        setEventStream(prev => [...prev, `${events[index].type}: ${events[index].data}`]);
        
        if (events[index].type === 'ItemAdded') {
          setCurrentState(prev => ({
            ...prev,
            items: prev.items + 1,
            total: index === 0 ? 999 : index === 1 ? 1048 : 1177,
          }));
        } else if (events[index].type === 'OrderConfirmed') {
          setCurrentState(prev => ({ ...prev, status: 'confirmed' }));
        } else if (events[index].type === 'OrderShipped') {
          setCurrentState(prev => ({ ...prev, status: 'shipped' }));
        }
        
        index++;
      } else {
        index = 0;
        setEventStream([]);
        setCurrentState({ items: 0, total: 0, status: 'draft' });
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Separate Reads from Writes, Store Events as Truth">
        CQRS & Event Sourcing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* CQRS */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-purple-400" />
            CQRS Pattern
          </h4>
          <CodeBlock code={cqrsCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Event Sourcing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-blue-400" />
            Event Sourcing
          </h4>
          <CodeBlock code={eventSourcingCode} language="typescript" showLineNumbers={false} />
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
            {/* CQRS Diagram */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-400" />
                CQRS Architecture
              </h5>
              <svg width="100%" height="160" viewBox="0 0 200 160">
                {/* Client */}
                <rect x="75" y="5" width="50" height="25" rx="4" fill="rgba(139, 92, 246, 0.3)" stroke="#8B5CF6" />
                <text x="100" y="21" textAnchor="middle" className="text-[9px] fill-purple-400">Client</text>

                {/* Command side */}
                <rect x="20" y="50" width="60" height="30" rx="4" fill="rgba(239, 68, 68, 0.2)" stroke="#EF4444" />
                <text x="50" y="69" textAnchor="middle" className="text-[8px] fill-red-400">Command</text>
                
                <rect x="20" y="90" width="60" height="25" rx="4" fill="rgba(249, 115, 22, 0.2)" stroke="#F97316" />
                <text x="50" y="106" textAnchor="middle" className="text-[8px] fill-orange-400">Write DB</text>

                {/* Query side */}
                <rect x="120" y="50" width="60" height="30" rx="4" fill="rgba(16, 185, 129, 0.2)" stroke="#10b981" />
                <text x="150" y="69" textAnchor="middle" className="text-[8px] fill-green-400">Query</text>
                
                <rect x="120" y="90" width="60" height="25" rx="4" fill="rgba(59, 130, 246, 0.2)" stroke="#3B82F6" />
                <text x="150" y="106" textAnchor="middle" className="text-[8px] fill-blue-400">Read DB</text>

                {/* Event sync */}
                <path d="M 80 105 L 120 105" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="4 2" markerEnd="url(#arrow)" />
                <text x="100" y="118" textAnchor="middle" className="text-[7px] fill-pink-400">Events</text>

                {/* Connections */}
                <line x1="85" y1="30" x2="50" y2="50" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1" />
                <line x1="115" y1="30" x2="150" y2="50" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <line x1="50" y1="80" x2="50" y2="90" stroke="rgba(249, 115, 22, 0.5)" strokeWidth="1" />
                <line x1="150" y1="80" x2="150" y2="90" stroke="rgba(59, 130, 246, 0.5)" strokeWidth="1" />

                {/* Labels */}
                <text x="35" y="145" className="text-[7px] fill-white/40">Optimized for writes</text>
                <text x="120" y="145" className="text-[7px] fill-white/40">Optimized for reads</text>

                <defs>
                  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                    <polygon points="0 0, 8 3, 0 6" fill="#EC4899" />
                  </marker>
                </defs>
              </svg>
            </div>

            {/* Event Stream */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <History className="w-4 h-4 text-blue-400" />
                Event Stream (Append-only)
              </h5>
              <div className="space-y-1 h-[140px] overflow-hidden">
                {eventStream.map((event, i) => (
                  <motion.div
                    key={i}
                    className="p-2 rounded bg-white/5 border-l-2 border-matrix-500 text-[10px] font-mono"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="text-white/40">#{i + 1}</span> {event}
                  </motion.div>
                ))}
                {eventStream.length === 0 && (
                  <div className="text-xs text-white/30 text-center py-8">
                    Waiting for events...
                  </div>
                )}
              </div>
            </div>

            {/* Current State */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-yellow-400" />
                Projected State
              </h5>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-xs text-white/50">Status:</span>
                    <motion.span
                      className="text-xs font-bold"
                      style={{
                        color: currentState.status === 'shipped' ? '#10b981' :
                               currentState.status === 'confirmed' ? '#3B82F6' : '#8B5CF6'
                      }}
                      key={currentState.status}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                    >
                      {currentState.status.toUpperCase()}
                    </motion.span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-white/50">Items:</span>
                    <motion.span
                      className="text-xs font-bold text-matrix-400"
                      key={currentState.items}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                    >
                      {currentState.items}
                    </motion.span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs text-white/50">Total:</span>
                    <motion.span
                      className="text-xs font-bold text-yellow-400"
                      key={currentState.total}
                      initial={{ scale: 1.2 }}
                      animate={{ scale: 1 }}
                    >
                      ${currentState.total.toLocaleString()}
                    </motion.span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 text-[9px] text-white/40">
                  State rebuilt from {eventStream.length} events
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-3 space-y-1">
                {[
                  'Complete audit trail',
                  'Time-travel debugging',
                  'Rebuild any past state',
                  'Easy to add new projections',
                ].map((benefit, i) => (
                  <motion.div
                    key={benefit}
                    className="text-[10px] text-white/60 flex items-center gap-1"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <Zap className="w-3 h-3 text-yellow-400" />
                    {benefit}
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
