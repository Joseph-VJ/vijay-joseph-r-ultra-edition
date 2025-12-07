import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, MessageSquare, Radio, ArrowRight, Database, Server } from 'lucide-react';

const eventDrivenCode = `// Event-Driven Architecture

// 1. Define Events (Immutable Facts)
interface OrderCreatedEvent {
  type: 'ORDER_CREATED';
  timestamp: Date;
  payload: {
    orderId: string;
    customerId: string;
    items: OrderItem[];
    totalAmount: number;
  };
  metadata: {
    correlationId: string;
    causationId: string;
    version: number;
  };
}

interface PaymentProcessedEvent {
  type: 'PAYMENT_PROCESSED';
  timestamp: Date;
  payload: {
    paymentId: string;
    orderId: string;
    amount: number;
    status: 'success' | 'failed';
  };
}

// 2. Event Publisher
class EventPublisher {
  constructor(private readonly kafka: KafkaProducer) {}
  
  async publish<T extends DomainEvent>(
    topic: string,
    event: T
  ): Promise<void> {
    await this.kafka.send({
      topic,
      messages: [{
        key: event.payload.orderId,  // Partition key
        value: JSON.stringify(event),
        headers: {
          'event-type': event.type,
          'correlation-id': event.metadata.correlationId,
        },
      }],
    });
  }
}

// 3. Event Consumer (Subscriber)
@EventHandler('order-events')
class InventoryEventHandler {
  @Subscribe('ORDER_CREATED')
  async handleOrderCreated(event: OrderCreatedEvent) {
    // Reserve inventory
    for (const item of event.payload.items) {
      await this.inventoryService.reserve(
        item.productId,
        item.quantity,
        event.payload.orderId
      );
    }
    
    // Publish downstream event
    await this.publisher.publish('inventory-events', {
      type: 'INVENTORY_RESERVED',
      payload: { orderId: event.payload.orderId },
    });
  }
  
  @Subscribe('PAYMENT_FAILED')
  async handlePaymentFailed(event: PaymentFailedEvent) {
    // Release reserved inventory
    await this.inventoryService.release(event.payload.orderId);
  }
}`;

const sagaPatternCode = `// Saga Pattern - Distributed Transactions

// Choreography-based Saga (Event-driven)
class OrderSaga {
  private steps: SagaStep[] = [
    { action: 'reserveInventory', compensate: 'releaseInventory' },
    { action: 'processPayment', compensate: 'refundPayment' },
    { action: 'shipOrder', compensate: 'cancelShipment' },
  ];
  
  async execute(orderId: string): Promise<void> {
    const executedSteps: string[] = [];
    
    try {
      for (const step of this.steps) {
        await this.executeStep(step.action, orderId);
        executedSteps.push(step.action);
      }
    } catch (error) {
      // Compensate in reverse order
      for (const stepName of executedSteps.reverse()) {
        const step = this.steps.find(s => s.action === stepName);
        if (step?.compensate) {
          await this.executeStep(step.compensate, orderId);
        }
      }
      throw error;
    }
  }
}

// Orchestration-based Saga (Central coordinator)
class OrderOrchestrator {
  async createOrder(request: CreateOrderRequest) {
    const saga = new SagaBuilder<OrderContext>()
      .step('Reserve Inventory')
        .invoke(ctx => this.inventory.reserve(ctx.items))
        .compensate(ctx => this.inventory.release(ctx.orderId))
      
      .step('Process Payment')
        .invoke(ctx => this.payment.charge(ctx.customerId, ctx.total))
        .compensate(ctx => this.payment.refund(ctx.paymentId))
      
      .step('Create Shipment')
        .invoke(ctx => this.shipping.create(ctx.orderId))
        .compensate(ctx => this.shipping.cancel(ctx.shipmentId))
      
      .step('Send Confirmation')
        .invoke(ctx => this.notifications.sendOrderConfirmation(ctx))
        .withRetry({ attempts: 3, backoff: 'exponential' })
      
      .build();
    
    return saga.execute(request);
  }
}`;

export default function Slide123({ isActive }: { isActive: boolean }) {
  const [eventFlow, setEventFlow] = useState(0);
  const [activeService, setActiveService] = useState<string | null>(null);

  const services = [
    { id: 'order', name: 'Order Service', x: 100, y: 80, color: '#8B5CF6' },
    { id: 'inventory', name: 'Inventory', x: 250, y: 50, color: '#10b981' },
    { id: 'payment', name: 'Payment', x: 250, y: 110, color: '#3B82F6' },
    { id: 'shipping', name: 'Shipping', x: 400, y: 80, color: '#F59E0B' },
    { id: 'notification', name: 'Notification', x: 400, y: 140, color: '#EC4899' },
  ];

  const events = [
    { from: 'order', to: 'inventory', event: 'ORDER_CREATED', step: 0 },
    { from: 'order', to: 'payment', event: 'ORDER_CREATED', step: 0 },
    { from: 'inventory', to: 'shipping', event: 'INVENTORY_RESERVED', step: 1 },
    { from: 'payment', to: 'shipping', event: 'PAYMENT_PROCESSED', step: 1 },
    { from: 'shipping', to: 'notification', event: 'ORDER_SHIPPED', step: 2 },
  ];

  useEffect(() => {
    if (!isActive) {
      setEventFlow(0);
      setActiveService(null);
      return;
    }

    const interval = setInterval(() => {
      setEventFlow(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  useEffect(() => {
    if (eventFlow === 0) setActiveService('order');
    else if (eventFlow === 1) setActiveService('inventory');
    else if (eventFlow === 2) setActiveService('shipping');
    else setActiveService('notification');
  }, [eventFlow]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Decoupled, Scalable, and Resilient Systems">
        Event-Driven Architecture
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Event-Driven Code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Event Publishing & Subscribing
          </h4>
          <CodeBlock code={eventDrivenCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Saga Pattern */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-purple-400" />
            Saga Pattern - Distributed Transactions
          </h4>
          <CodeBlock code={sagaPatternCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Animated Event Flow */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Radio className="w-4 h-4 text-matrix-400" />
            Event Flow Visualization
          </h4>

          <svg width="100%" height="180" viewBox="0 0 500 180">
            {/* Event Bus */}
            <rect x="80" y="160" width="360" height="16" rx="4" fill="rgba(236, 72, 153, 0.2)" stroke="#EC4899" strokeDasharray="4 4" />
            <text x="260" y="171" textAnchor="middle" className="text-[10px] fill-pink-400">Event Bus (Kafka/RabbitMQ)</text>

            {/* Services */}
            {services.map(svc => {
              const isActive = activeService === svc.id;
              return (
                <g key={svc.id}>
                  <motion.rect
                    x={svc.x - 35}
                    y={svc.y - 20}
                    width="70"
                    height="40"
                    rx="6"
                    fill={`${svc.color}${isActive ? '40' : '20'}`}
                    stroke={svc.color}
                    strokeWidth={isActive ? 2 : 1}
                    animate={isActive ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  />
                  <text x={svc.x} y={svc.y + 5} textAnchor="middle" className="text-[10px] fill-white font-medium">
                    {svc.name}
                  </text>
                  
                  {/* Connection to event bus */}
                  <line
                    x1={svc.x}
                    y1={svc.y + 20}
                    x2={svc.x}
                    y2="160"
                    stroke={`${svc.color}60`}
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                </g>
              );
            })}

            {/* Animated events */}
            {events
              .filter(e => e.step <= eventFlow)
              .map((event, i) => {
                const from = services.find(s => s.id === event.from)!;
                const to = services.find(s => s.id === event.to)!;
                const isCurrentStep = event.step === eventFlow;

                return (
                  <g key={i}>
                    {/* Event path */}
                    <motion.path
                      d={`M ${from.x} ${from.y + 20} 
                          Q ${from.x} 155 ${(from.x + to.x) / 2} 155
                          Q ${to.x} 155 ${to.x} ${to.y + 20}`}
                      fill="none"
                      stroke={isCurrentStep ? '#EC4899' : 'rgba(236, 72, 153, 0.3)'}
                      strokeWidth={isCurrentStep ? 2 : 1}
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                    
                    {/* Event label */}
                    {isCurrentStep && (
                      <motion.g
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                      >
                        <rect
                          x={(from.x + to.x) / 2 - 45}
                          y="140"
                          width="90"
                          height="14"
                          rx="2"
                          fill="rgba(0, 0, 0, 0.8)"
                        />
                        <text
                          x={(from.x + to.x) / 2}
                          y="150"
                          textAnchor="middle"
                          className="text-[8px] fill-pink-400 font-mono"
                        >
                          {event.event}
                        </text>
                      </motion.g>
                    )}
                  </g>
                );
              })}

            {/* Legend */}
            <g transform="translate(10, 10)">
              <text className="text-[10px] fill-white/60">Step {eventFlow + 1}/4</text>
            </g>
          </svg>

          {/* Benefits */}
          <div className="grid grid-cols-5 gap-2 mt-2 pt-2 border-t border-white/10">
            {[
              { label: 'Loose Coupling', desc: 'Services independent' },
              { label: 'Scalability', desc: 'Scale consumers' },
              { label: 'Resilience', desc: 'Retry on failure' },
              { label: 'Audit Trail', desc: 'Event log history' },
              { label: 'Real-time', desc: 'Async processing' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-matrix-400">{item.label}</div>
                <div className="text-[9px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
