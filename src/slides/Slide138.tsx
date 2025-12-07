import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, ArrowRight, RotateCcw, CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';

const sagaCode = `// Saga Pattern - Orchestrated Saga

interface SagaStep<TContext> {
  name: string;
  execute: (ctx: TContext) => Promise<void>;
  compensate: (ctx: TContext) => Promise<void>;
}

class SagaOrchestrator<TContext extends Record<string, any>> {
  private steps: SagaStep<TContext>[] = [];
  private executedSteps: SagaStep<TContext>[] = [];
  
  addStep(step: SagaStep<TContext>): this {
    this.steps.push(step);
    return this;
  }
  
  async execute(initialContext: TContext): Promise<TContext> {
    const context = { ...initialContext };
    
    try {
      for (const step of this.steps) {
        console.log(\`Executing: \${step.name}\`);
        await step.execute(context);
        this.executedSteps.push(step);
      }
      
      return context;
    } catch (error) {
      // Saga failed - run compensation
      console.error(\`Step failed: \${error.message}\`);
      await this.compensate(context);
      throw new SagaFailedError(error.message, context);
    }
  }
  
  private async compensate(context: TContext): Promise<void> {
    // Execute compensation in reverse order
    for (const step of this.executedSteps.reverse()) {
      try {
        console.log(\`Compensating: \${step.name}\`);
        await step.compensate(context);
      } catch (error) {
        // Log but continue compensation
        console.error(\`Compensation failed: \${step.name}\`);
      }
    }
  }
}

// Order Processing Saga
const orderSaga = new SagaOrchestrator<OrderContext>()
  .addStep({
    name: 'Reserve Inventory',
    execute: async (ctx) => {
      ctx.reservationId = await inventory.reserve(ctx.items);
    },
    compensate: async (ctx) => {
      await inventory.release(ctx.reservationId);
    },
  })
  .addStep({
    name: 'Process Payment',
    execute: async (ctx) => {
      ctx.paymentId = await payment.charge(ctx.customerId, ctx.total);
    },
    compensate: async (ctx) => {
      await payment.refund(ctx.paymentId);
    },
  })
  .addStep({
    name: 'Create Shipment',
    execute: async (ctx) => {
      ctx.shipmentId = await shipping.create(ctx.orderId, ctx.address);
    },
    compensate: async (ctx) => {
      await shipping.cancel(ctx.shipmentId);
    },
  });`;

const choreographyCode = `// Choreography-based Saga (Event-driven)

// Each service publishes events and listens for others
class OrderService {
  async createOrder(orderData: OrderData): Promise<Order> {
    const order = await this.repository.create(orderData);
    
    // Publish event - other services react
    await this.eventBus.publish('order.created', {
      orderId: order.id,
      customerId: order.customerId,
      items: order.items,
      total: order.total,
    });
    
    return order;
  }
  
  // React to payment events
  @EventHandler('payment.completed')
  async onPaymentCompleted(event: PaymentCompletedEvent) {
    await this.repository.updateStatus(event.orderId, 'paid');
  }
  
  @EventHandler('payment.failed')
  async onPaymentFailed(event: PaymentFailedEvent) {
    await this.repository.updateStatus(event.orderId, 'cancelled');
    
    // Compensate: Release inventory
    await this.eventBus.publish('order.cancelled', {
      orderId: event.orderId,
      reason: event.reason,
    });
  }
}

class InventoryService {
  @EventHandler('order.created')
  async onOrderCreated(event: OrderCreatedEvent) {
    try {
      const reservation = await this.reserve(event.items);
      
      await this.eventBus.publish('inventory.reserved', {
        orderId: event.orderId,
        reservationId: reservation.id,
      });
    } catch (error) {
      await this.eventBus.publish('inventory.reservation_failed', {
        orderId: event.orderId,
        reason: error.message,
      });
    }
  }
  
  @EventHandler('order.cancelled')
  async onOrderCancelled(event: OrderCancelledEvent) {
    await this.release(event.orderId);
  }
}`;

interface SagaStep {
  name: string;
  status: 'pending' | 'executing' | 'completed' | 'failed' | 'compensating' | 'compensated';
}

export default function Slide138({ isActive }: { isActive: boolean }) {
  const [steps, setSteps] = useState<SagaStep[]>([
    { name: 'Reserve Inventory', status: 'pending' },
    { name: 'Process Payment', status: 'pending' },
    { name: 'Create Shipment', status: 'pending' },
    { name: 'Send Notification', status: 'pending' },
  ]);
  const [isCompensating, setIsCompensating] = useState(false);
  const [failAtStep, setFailAtStep] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      setSteps([
        { name: 'Reserve Inventory', status: 'pending' },
        { name: 'Process Payment', status: 'pending' },
        { name: 'Create Shipment', status: 'pending' },
        { name: 'Send Notification', status: 'pending' },
      ]);
      setIsCompensating(false);
      setFailAtStep(null);
      return;
    }

    let stepIndex = 0;
    const shouldFail = Math.random() > 0.5;
    const failStep = shouldFail ? Math.floor(Math.random() * 3) + 1 : null;
    setFailAtStep(failStep);

    const executeSteps = () => {
      const interval = setInterval(() => {
        if (!isCompensating) {
          if (stepIndex < steps.length) {
            setSteps(prev => {
              const newSteps = [...prev];
              
              if (failStep !== null && stepIndex === failStep) {
                newSteps[stepIndex].status = 'failed';
                setIsCompensating(true);
              } else {
                newSteps[stepIndex].status = 'completed';
              }
              
              if (stepIndex + 1 < newSteps.length && failStep !== stepIndex) {
                newSteps[stepIndex + 1].status = 'executing';
              }
              
              return newSteps;
            });
            stepIndex++;
          } else {
            clearInterval(interval);
          }
        }
      }, 1200);

      return interval;
    };

    // Set first step as executing
    setSteps(prev => {
      const newSteps = [...prev];
      newSteps[0].status = 'executing';
      return newSteps;
    });

    const interval = executeSteps();

    return () => clearInterval(interval);
  }, [isActive]);

  // Compensation effect
  useEffect(() => {
    if (!isCompensating || failAtStep === null) return;

    let compensateIndex = failAtStep - 1;
    
    const compensateInterval = setInterval(() => {
      if (compensateIndex >= 0) {
        setSteps(prev => {
          const newSteps = [...prev];
          if (compensateIndex >= 0 && newSteps[compensateIndex].status === 'completed') {
            newSteps[compensateIndex].status = 'compensated';
          }
          return newSteps;
        });
        compensateIndex--;
      } else {
        clearInterval(compensateInterval);
        
        // Reset after full compensation
        setTimeout(() => {
          setSteps([
            { name: 'Reserve Inventory', status: 'pending' },
            { name: 'Process Payment', status: 'pending' },
            { name: 'Create Shipment', status: 'pending' },
            { name: 'Send Notification', status: 'pending' },
          ]);
          setIsCompensating(false);
          setFailAtStep(null);
        }, 2000);
      }
    }, 800);

    return () => clearInterval(compensateInterval);
  }, [isCompensating, failAtStep]);

  const statusConfig = {
    pending: { color: '#6B7280', icon: Clock },
    executing: { color: '#3B82F6', icon: Clock },
    completed: { color: '#10b981', icon: CheckCircle },
    failed: { color: '#EF4444', icon: XCircle },
    compensating: { color: '#F59E0B', icon: RotateCcw },
    compensated: { color: '#8B5CF6', icon: RotateCcw },
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Managing Distributed Transactions Without 2PC">
        Saga Pattern
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Orchestrated Saga */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-violet-400" />
            Orchestrated Saga
          </h4>
          <CodeBlock code={sagaCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Choreography Saga */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-green-400" />
            Choreography Saga
          </h4>
          <CodeBlock code={choreographyCode} language="typescript" showLineNumbers={false} />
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
            {/* Saga Execution */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-matrix-400" />
                Saga Execution {isCompensating && <span className="text-red-400">(Compensating...)</span>}
              </h5>

              <div className="flex items-center justify-between">
                {steps.map((step, i) => {
                  const config = statusConfig[step.status];
                  const Icon = config.icon;
                  
                  return (
                    <div key={step.name} className="flex items-center">
                      <div className="flex flex-col items-center">
                        <motion.div
                          className="w-16 h-16 rounded-full flex items-center justify-center relative"
                          style={{
                            backgroundColor: `${config.color}20`,
                            border: `2px solid ${config.color}`,
                          }}
                          animate={
                            step.status === 'executing'
                              ? { scale: [1, 1.1, 1], boxShadow: [`0 0 0px ${config.color}`, `0 0 20px ${config.color}`, `0 0 0px ${config.color}`] }
                              : step.status === 'compensating'
                              ? { rotate: [0, -360] }
                              : {}
                          }
                          transition={
                            step.status === 'executing'
                              ? { duration: 1, repeat: Infinity }
                              : step.status === 'compensating'
                              ? { duration: 1, repeat: Infinity, ease: 'linear' }
                              : {}
                          }
                        >
                          <Icon className="w-6 h-6" style={{ color: config.color }} />
                          
                          {step.status === 'compensated' && (
                            <motion.div
                              className="absolute inset-0 rounded-full"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1.2, opacity: 0 }}
                              transition={{ duration: 0.5 }}
                              style={{ border: `2px solid ${config.color}` }}
                            />
                          )}
                        </motion.div>
                        
                        <div className="mt-2 text-center">
                          <div className="text-[10px] font-semibold text-white/80">
                            {step.name}
                          </div>
                          <div
                            className="text-[9px] font-semibold uppercase"
                            style={{ color: config.color }}
                          >
                            {step.status}
                          </div>
                        </div>
                      </div>
                      
                      {i < steps.length - 1 && (
                        <motion.div
                          className="w-16 h-1 mx-2 rounded-full relative overflow-hidden"
                          style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
                        >
                          <motion.div
                            className="absolute inset-0 rounded-full"
                            style={{
                              backgroundColor:
                                step.status === 'completed'
                                  ? '#10b981'
                                  : step.status === 'compensated'
                                  ? '#8B5CF6'
                                  : 'transparent',
                            }}
                            initial={{ scaleX: 0 }}
                            animate={{
                              scaleX: ['completed', 'compensated'].includes(step.status) ? 1 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                          />
                          
                          {isCompensating && step.status === 'completed' && (
                            <motion.div
                              className="absolute top-0 h-full w-4 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
                              animate={{ left: ['100%', '-16px'] }}
                              transition={{ duration: 0.5, repeat: Infinity }}
                            />
                          )}
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Legend */}
              <div className="mt-4 flex flex-wrap gap-4 justify-center">
                {Object.entries(statusConfig).map(([status, config]) => {
                  const Icon = config.icon;
                  return (
                    <div key={status} className="flex items-center gap-1">
                      <Icon className="w-3 h-3" style={{ color: config.color }} />
                      <span className="text-[9px] capitalize" style={{ color: config.color }}>
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Saga Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Pattern Comparison
              </h5>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-500/30">
                  <div className="text-[11px] font-semibold text-violet-400 mb-2">
                    Orchestrated Saga
                  </div>
                  <ul className="text-[9px] text-white/60 space-y-1">
                    <li>✓ Central coordinator</li>
                    <li>✓ Easy to understand flow</li>
                    <li>✓ Explicit compensation</li>
                    <li>✗ Single point of failure</li>
                    <li>✗ Coupling to orchestrator</li>
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="text-[11px] font-semibold text-green-400 mb-2">
                    Choreography Saga
                  </div>
                  <ul className="text-[9px] text-white/60 space-y-1">
                    <li>✓ Decentralized</li>
                    <li>✓ Loose coupling</li>
                    <li>✓ No single point of failure</li>
                    <li>✗ Hard to track flow</li>
                    <li>✗ Complex debugging</li>
                  </ul>
                </div>

                <div className="p-2 rounded bg-white/5">
                  <div className="text-[10px] font-semibold text-blue-400 mb-1">
                    Key Principle
                  </div>
                  <div className="text-[9px] text-white/50">
                    Sagas provide eventual consistency without distributed locks.
                    Each step must be compensatable!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
