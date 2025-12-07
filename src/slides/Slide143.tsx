import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Network, Database, Server, ArrowRight, CheckCircle, Layers } from 'lucide-react';

const integrationTestCode = `// Integration Testing - Testing Component Interactions

describe('UserOrderService Integration', () => {
  let userService: UserService;
  let orderService: OrderService;
  let paymentService: PaymentService;
  let db: TestDatabase;
  
  beforeAll(async () => {
    // Setup test database
    db = await TestDatabase.create();
    await db.migrate();
    
    // Create real services with test DB
    userService = new UserService(db);
    paymentService = new PaymentService(
      new StripeTestClient()  // Test payment provider
    );
    orderService = new OrderService(
      db, userService, paymentService
    );
  });
  
  afterEach(async () => {
    await db.truncate(['users', 'orders', 'payments']);
  });
  
  afterAll(async () => {
    await db.close();
  });
  
  it('should create order and charge user', async () => {
    // Arrange - Create user with balance
    const user = await userService.create({
      email: 'test@example.com',
      balance: 100,
    });
    
    // Act - Place order
    const order = await orderService.createOrder({
      userId: user.id,
      items: [{ productId: 'p1', quantity: 2 }],
      total: 50,
    });
    
    // Assert - Verify database state
    const updatedUser = await userService.findById(user.id);
    const payment = await paymentService.findByOrderId(order.id);
    
    expect(order.status).toBe('confirmed');
    expect(updatedUser.balance).toBe(50);
    expect(payment.status).toBe('completed');
  });
  
  it('should rollback on payment failure', async () => {
    const user = await userService.create({
      email: 'test@example.com',
      balance: 10,  // Insufficient funds
    });
    
    await expect(orderService.createOrder({
      userId: user.id,
      items: [{ productId: 'p1', quantity: 1 }],
      total: 100,
    })).rejects.toThrow('Insufficient funds');
    
    // Verify no partial state
    const orders = await orderService.findByUserId(user.id);
    expect(orders).toHaveLength(0);
  });
});`;

const apiIntegrationCode = `// API Integration Testing

describe('REST API Integration', () => {
  let app: Application;
  let request: SuperTestRequest;
  let authToken: string;
  
  beforeAll(async () => {
    app = await createTestApp();
    request = supertest(app);
    
    // Get auth token for protected routes
    const response = await request
      .post('/api/auth/login')
      .send({ email: 'test@test.com', password: 'test123' });
    
    authToken = response.body.token;
  });
  
  describe('POST /api/orders', () => {
    it('should create order with valid data', async () => {
      const orderData = {
        items: [{ productId: '123', quantity: 2 }],
        shippingAddress: {
          street: '123 Main St',
          city: 'TestCity',
        },
      };
      
      const response = await request
        .post('/api/orders')
        .set('Authorization', \`Bearer \${authToken}\`)
        .send(orderData)
        .expect(201);
      
      expect(response.body).toMatchObject({
        id: expect.any(String),
        status: 'pending',
        items: expect.arrayContaining([
          expect.objectContaining({ productId: '123' }),
        ]),
      });
    });
    
    it('should reject unauthorized requests', async () => {
      await request
        .post('/api/orders')
        .send({ items: [] })
        .expect(401);
    });
    
    it('should validate request body', async () => {
      const response = await request
        .post('/api/orders')
        .set('Authorization', \`Bearer \${authToken}\`)
        .send({ items: [] })  // Empty items
        .expect(400);
      
      expect(response.body.errors).toContainEqual(
        expect.objectContaining({
          field: 'items',
          message: 'At least one item required',
        })
      );
    });
  });
});`;

interface ServiceNode {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
}

export default function Slide143({ isActive }: { isActive: boolean }) {
  const [activeConnection, setActiveConnection] = useState<number>(-1);
  const [testPhase, setTestPhase] = useState<'setup' | 'request' | 'verify' | 'done'>('setup');

  const services: ServiceNode[] = [
    { id: 'api', name: 'API Layer', x: 100, y: 50, color: '#8B5CF6' },
    { id: 'user', name: 'User Service', x: 50, y: 120, color: '#10b981' },
    { id: 'order', name: 'Order Service', x: 150, y: 120, color: '#3B82F6' },
    { id: 'payment', name: 'Payment', x: 100, y: 190, color: '#F59E0B' },
    { id: 'db', name: 'Database', x: 200, y: 190, color: '#EF4444' },
  ];

  const connections = [
    { from: 'api', to: 'user' },
    { from: 'api', to: 'order' },
    { from: 'user', to: 'db' },
    { from: 'order', to: 'db' },
    { from: 'order', to: 'payment' },
  ];

  useEffect(() => {
    if (!isActive) {
      setActiveConnection(-1);
      setTestPhase('setup');
      return;
    }

    const phases: Array<'setup' | 'request' | 'verify' | 'done'> = ['setup', 'request', 'verify', 'done'];
    let phaseIndex = 0;

    const phaseInterval = setInterval(() => {
      phaseIndex = (phaseIndex + 1) % phases.length;
      setTestPhase(phases[phaseIndex]);
    }, 2000);

    const connInterval = setInterval(() => {
      setActiveConnection(prev => (prev + 1) % connections.length);
    }, 600);

    return () => {
      clearInterval(phaseInterval);
      clearInterval(connInterval);
    };
  }, [isActive, connections.length]);

  const getServicePos = (id: string) => services.find(s => s.id === id);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Testing Component Interactions & Data Flow">
        Integration Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Service Integration Tests */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-green-400" />
            Service Integration Tests
          </h4>
          <CodeBlock code={integrationTestCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* API Integration Tests */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-violet-400" />
            API Integration Tests
          </h4>
          <CodeBlock code={apiIntegrationCode} language="typescript" showLineNumbers={false} />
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
            {/* Service Graph */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Network className="w-4 h-4 text-matrix-400" />
                Service Interactions
              </h5>

              <svg width="100%" height="250" viewBox="0 0 250 250">
                {/* Connections */}
                {connections.map((conn, i) => {
                  const from = getServicePos(conn.from);
                  const to = getServicePos(conn.to);
                  if (!from || !to) return null;

                  return (
                    <g key={`${conn.from}-${conn.to}`}>
                      <motion.line
                        x1={from.x}
                        y1={from.y + 15}
                        x2={to.x}
                        y2={to.y - 15}
                        stroke={activeConnection === i ? '#10b981' : 'rgba(255,255,255,0.2)'}
                        strokeWidth={activeConnection === i ? 3 : 1}
                        strokeDasharray={activeConnection === i ? '0' : '4 2'}
                      />
                      
                      {activeConnection === i && (
                        <motion.circle
                          r="4"
                          fill="#10b981"
                          initial={{ cx: from.x, cy: from.y + 15 }}
                          animate={{ cx: to.x, cy: to.y - 15 }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                    </g>
                  );
                })}

                {/* Service Nodes */}
                {services.map(service => (
                  <g key={service.id}>
                    <motion.rect
                      x={service.x - 40}
                      y={service.y - 15}
                      width="80"
                      height="30"
                      rx="6"
                      fill={`${service.color}20`}
                      stroke={service.color}
                      strokeWidth="2"
                      animate={{
                        boxShadow: activeConnection >= 0 ? `0 0 10px ${service.color}` : 'none',
                      }}
                    />
                    <text
                      x={service.x}
                      y={service.y + 4}
                      textAnchor="middle"
                      className="text-[10px] font-semibold"
                      fill={service.color}
                    >
                      {service.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Test Phases */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-400" />
                Test Lifecycle
              </h5>

              <div className="space-y-3">
                {[
                  { phase: 'setup', label: 'Setup', desc: 'Initialize test DB & services', color: '#8B5CF6' },
                  { phase: 'request', label: 'Execute', desc: 'Run test operations', color: '#3B82F6' },
                  { phase: 'verify', label: 'Assert', desc: 'Verify state & responses', color: '#10b981' },
                  { phase: 'done', label: 'Cleanup', desc: 'Reset test data', color: '#F59E0B' },
                ].map((item, i) => (
                  <motion.div
                    key={item.phase}
                    className={`p-3 rounded-lg border transition-all ${
                      testPhase === item.phase
                        ? 'border-2'
                        : 'border-white/10 bg-white/5'
                    }`}
                    style={{
                      borderColor: testPhase === item.phase ? item.color : undefined,
                      backgroundColor: testPhase === item.phase ? `${item.color}20` : undefined,
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      {testPhase === item.phase ? (
                        <motion.div
                          className="w-4 h-4 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: item.color }}
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-3 h-3 text-white" />
                        </motion.div>
                      ) : (
                        <div
                          className="w-4 h-4 rounded-full border"
                          style={{ borderColor: item.color }}
                        />
                      )}
                      <div>
                        <div
                          className="text-[11px] font-semibold"
                          style={{ color: testPhase === item.phase ? item.color : 'rgba(255,255,255,0.7)' }}
                        >
                          {item.label}
                        </div>
                        <div className="text-[9px] text-white/40">{item.desc}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  'Use test databases (not production!)',
                  'Isolate tests - no shared state',
                  'Test real integrations, mock externals',
                  'Clean up after each test',
                  'Use transactions for rollback',
                  'Test error scenarios',
                  'Verify database state directly',
                  'Use factories for test data',
                ].map((practice, i) => (
                  <motion.div
                    key={practice}
                    className="flex items-start gap-2 p-2 rounded bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <CheckCircle className="w-3 h-3 text-green-400 mt-0.5 flex-shrink-0" />
                    <span className="text-[10px] text-white/60">{practice}</span>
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
