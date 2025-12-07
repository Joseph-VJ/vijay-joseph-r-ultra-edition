import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { History, Database, GitBranch, Layers, ArrowRight, Play } from 'lucide-react';

const eventSourcingCode = `// Event Sourcing Implementation
interface Event {
  id: string;
  aggregateId: string;
  type: string;
  data: unknown;
  version: number;
  timestamp: Date;
}

// Event Store
class EventStore {
  private events: Event[] = [];

  async append(aggregateId: string, events: Event[], expectedVersion: number) {
    const currentVersion = this.getVersion(aggregateId);
    
    if (currentVersion !== expectedVersion) {
      throw new ConcurrencyError('Version mismatch');
    }

    for (const event of events) {
      this.events.push({
        ...event,
        id: crypto.randomUUID(),
        version: ++currentVersion,
        timestamp: new Date()
      });
    }

    // Publish to event bus
    await eventBus.publish(events);
  }

  async getEvents(aggregateId: string, fromVersion = 0): Promise<Event[]> {
    return this.events
      .filter(e => e.aggregateId === aggregateId && e.version > fromVersion)
      .sort((a, b) => a.version - b.version);
  }
}`;

const aggregateCode = `// Aggregate Root with Event Sourcing
abstract class AggregateRoot {
  protected id: string;
  protected version: number = 0;
  private uncommittedEvents: Event[] = [];

  protected apply(event: Event) {
    this.when(event);
    this.uncommittedEvents.push(event);
    this.version++;
  }

  protected abstract when(event: Event): void;

  getUncommittedEvents() {
    return [...this.uncommittedEvents];
  }

  static load<T extends AggregateRoot>(events: Event[]): T {
    const aggregate = new (this as any)();
    for (const event of events) {
      aggregate.when(event);
      aggregate.version++;
    }
    return aggregate;
  }
}

// Order Aggregate
class Order extends AggregateRoot {
  private items: OrderItem[] = [];
  private status: string = 'pending';

  create(customerId: string, items: OrderItem[]) {
    this.apply({
      type: 'OrderCreated',
      data: { customerId, items }
    });
  }

  protected when(event: Event) {
    switch (event.type) {
      case 'OrderCreated':
        this.items = event.data.items;
        break;
      case 'OrderShipped':
        this.status = 'shipped';
        break;
    }
  }
}`;

const projectionCode = `// Read Model Projections
interface OrderView {
  orderId: string;
  customerName: string;
  totalAmount: number;
  status: string;
  itemCount: number;
}

class OrderProjection {
  private views: Map<string, OrderView> = new Map();

  handle(event: Event) {
    switch (event.type) {
      case 'OrderCreated':
        this.views.set(event.aggregateId, {
          orderId: event.aggregateId,
          customerName: event.data.customerName,
          totalAmount: this.calculateTotal(event.data.items),
          status: 'pending',
          itemCount: event.data.items.length
        });
        break;

      case 'OrderShipped':
        const view = this.views.get(event.aggregateId);
        if (view) {
          view.status = 'shipped';
        }
        break;
    }
  }

  // Query optimized read model
  getOrdersByCustomer(customerId: string) {
    return [...this.views.values()]
      .filter(v => v.customerId === customerId);
  }
}`;

interface TimelineEvent {
  type: string;
  version: number;
  data: string;
}

const sampleEvents: TimelineEvent[] = [
  { type: 'OrderCreated', version: 1, data: '{ items: 3, total: $150 }' },
  { type: 'PaymentReceived', version: 2, data: '{ amount: $150 }' },
  { type: 'OrderShipped', version: 3, data: '{ carrier: "FedEx" }' },
  { type: 'OrderDelivered', version: 4, data: '{ date: "2024-01-15" }' },
];

export default function Slide66({ isActive }: { isActive: boolean }) {
  const [currentEvent, setCurrentEvent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setCurrentEvent(0);
      setIsPlaying(false);
      return;
    }
  }, [isActive]);

  useEffect(() => {
    if (!isPlaying || !isActive) return;

    const interval = setInterval(() => {
      setCurrentEvent(prev => {
        if (prev >= sampleEvents.length - 1) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying, isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Store Every Change as Immutable Events"
      >
        Event Sourcing Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Event Store */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-cyber-violet-400" />
            Event Store
          </h4>
          <CodeBlock 
            code={eventSourcingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Aggregate Root */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-matrix-green-400" />
            Aggregate Root
          </h4>
          <CodeBlock 
            code={aggregateCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Projections */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Read Projections
          </h4>
          <CodeBlock 
            code={projectionCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Event timeline */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Database className="w-4 h-4 text-neon-pink-400" />
              Event Timeline (State Reconstruction)
            </h4>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center gap-2 px-3 py-1 rounded-lg bg-cyber-violet-500/30 border border-cyber-violet-400/50 text-cyber-violet-400 text-xs hover:bg-cyber-violet-500/50 transition-colors"
            >
              <Play className={`w-3 h-3 ${isPlaying ? 'text-matrix-green-400' : ''}`} />
              {isPlaying ? 'Playing...' : 'Replay Events'}
            </button>
          </div>

          <div className="relative flex items-center">
            {/* Timeline bar */}
            <div className="absolute left-0 right-0 h-1 bg-white/10 rounded top-1/2 -translate-y-1/2" />
            
            {sampleEvents.map((event, i) => (
              <motion.div
                key={i}
                className="flex-1 relative z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="flex flex-col items-center">
                  <motion.div
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                      i <= currentEvent
                        ? 'bg-matrix-green-500/30 border-matrix-green-400 text-matrix-green-400'
                        : 'bg-white/10 border-white/30 text-white/50'
                    }`}
                    animate={{
                      scale: i === currentEvent ? 1.2 : 1,
                      boxShadow: i === currentEvent 
                        ? '0 0 20px rgba(16, 185, 129, 0.5)' 
                        : 'none'
                    }}
                  >
                    v{event.version}
                  </motion.div>
                  
                  <div className={`mt-2 text-center transition-colors duration-300 ${
                    i <= currentEvent ? 'text-white' : 'text-white/40'
                  }`}>
                    <div className="text-xs font-semibold">{event.type}</div>
                    <div className="text-[10px] text-white/50 mt-1">{event.data}</div>
                  </div>
                </div>
                
                {i < sampleEvents.length - 1 && (
                  <ArrowRight className={`absolute right-0 top-5 -translate-y-1/2 w-4 h-4 transition-colors ${
                    i < currentEvent ? 'text-matrix-green-400' : 'text-white/20'
                  }`} />
                )}
              </motion.div>
            ))}
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-4 gap-4 mt-6 pt-4 border-t border-white/10">
            {[
              { label: 'Audit Trail', desc: 'Complete history' },
              { label: 'Time Travel', desc: 'Replay to any point' },
              { label: 'Debugging', desc: 'Reproduce bugs' },
              { label: 'Analytics', desc: 'Temporal queries' },
            ].map((benefit, i) => (
              <motion.div
                key={benefit.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-sm font-semibold text-matrix-green-400">{benefit.label}</div>
                <div className="text-xs text-white/50">{benefit.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
