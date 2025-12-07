import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Box, Wrench, Database, Network, ArrowLeftRight, CheckCircle } from 'lucide-react';

const mockingCode = `// Mocking Strategies

// 1. Jest Mocks - Function & Module Mocking
jest.mock('./userService', () => ({
  getUser: jest.fn(),
  updateUser: jest.fn(),
}));

import { getUser, updateUser } from './userService';

test('uses mocked service', async () => {
  // Setup mock implementation
  (getUser as jest.Mock).mockResolvedValue({
    id: '1',
    name: 'Test User',
    email: 'test@example.com',
  });
  
  const result = await getUser('1');
  
  expect(result.name).toBe('Test User');
  expect(getUser).toHaveBeenCalledWith('1');
});

// 2. Spy on existing methods
const spy = jest.spyOn(console, 'error').mockImplementation();
// ... run code that might error
expect(spy).toHaveBeenCalled();
spy.mockRestore();

// 3. Mock timers
jest.useFakeTimers();
const callback = jest.fn();

setTimeout(callback, 1000);
expect(callback).not.toHaveBeenCalled();

jest.advanceTimersByTime(1000);
expect(callback).toHaveBeenCalled();

jest.useRealTimers();`;

const stubbingCode = `// Stubbing & Faking

// 1. Test Doubles - Stub Implementation
class FakeEmailService implements EmailService {
  sentEmails: Array<{ to: string; subject: string }> = [];
  
  async send(to: string, subject: string, body: string) {
    this.sentEmails.push({ to, subject });
    return { success: true, messageId: 'fake-id' };
  }
  
  // Helper for assertions
  wasSentTo(email: string): boolean {
    return this.sentEmails.some(e => e.to === email);
  }
}

// 2. HTTP Request Stubbing with MSW
import { rest } from 'msw';
import { setupServer } from 'msw/node';

const server = setupServer(
  // Stub API endpoints
  rest.get('/api/users/:id', (req, res, ctx) => {
    return res(ctx.json({
      id: req.params.id,
      name: 'Stubbed User',
    }));
  }),
  
  rest.post('/api/orders', async (req, res, ctx) => {
    const body = await req.json();
    return res(ctx.status(201), ctx.json({
      id: 'new-order-id',
      ...body,
    }));
  }),
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// 3. Database Fakes
class InMemoryUserRepository implements UserRepository {
  private users = new Map<string, User>();
  
  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }
  
  async save(user: User): Promise<void> {
    this.users.set(user.id, { ...user });
  }
  
  async clear(): Promise<void> {
    this.users.clear();
  }
}`;

type TestDoubleType = 'mock' | 'stub' | 'fake' | 'spy';

export default function Slide146({ isActive }: { isActive: boolean }) {
  const [activeDouble, setActiveDouble] = useState<TestDoubleType>('mock');

  const testDoubles: { type: TestDoubleType; name: string; color: string; desc: string; example: string }[] = [
    {
      type: 'mock',
      name: 'Mock',
      color: '#8B5CF6',
      desc: 'Verifies interactions and expectations',
      example: 'expect(service.save).toHaveBeenCalledWith(user)',
    },
    {
      type: 'stub',
      name: 'Stub',
      color: '#10b981',
      desc: 'Returns predefined responses',
      example: 'getUser.mockReturnValue({ id: "1", name: "Test" })',
    },
    {
      type: 'fake',
      name: 'Fake',
      color: '#3B82F6',
      desc: 'Working implementation (simplified)',
      example: 'class InMemoryDB implements Database { ... }',
    },
    {
      type: 'spy',
      name: 'Spy',
      color: '#F59E0B',
      desc: 'Wraps real implementation, records calls',
      example: 'jest.spyOn(object, "method")',
    },
  ];

  useEffect(() => {
    if (!isActive) {
      setActiveDouble('mock');
      return;
    }

    const types: TestDoubleType[] = ['mock', 'stub', 'fake', 'spy'];
    let index = 0;

    const interval = setInterval(() => {
      index = (index + 1) % types.length;
      setActiveDouble(types[index]);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Isolating Units Under Test">
        Mocking & Stubbing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Mocking */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-violet-400" />
            Mocking with Jest
          </h4>
          <CodeBlock code={mockingCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Stubbing & Faking */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Wrench className="w-4 h-4 text-green-400" />
            Stubbing & Faking
          </h4>
          <CodeBlock code={stubbingCode} language="typescript" showLineNumbers={false} />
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
            {/* Test Double Types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Box className="w-4 h-4 text-matrix-400" />
                Test Double Types
              </h5>

              <div className="space-y-2">
                {testDoubles.map((td, i) => (
                  <motion.div
                    key={td.type}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      activeDouble === td.type ? '' : 'opacity-50'
                    }`}
                    style={{
                      borderColor: activeDouble === td.type ? td.color : 'rgba(255,255,255,0.1)',
                      backgroundColor: activeDouble === td.type ? `${td.color}15` : 'transparent',
                    }}
                    onClick={() => setActiveDouble(td.type)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: activeDouble === td.type ? 1 : 0.5, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <motion.div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: td.color }}
                        animate={activeDouble === td.type ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5, repeat: activeDouble === td.type ? Infinity : 0 }}
                      />
                      <span className="text-sm font-bold" style={{ color: td.color }}>
                        {td.name}
                      </span>
                    </div>
                    <div className="text-[10px] text-white/60">{td.desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Diagram */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Network className="w-4 h-4 text-blue-400" />
                Dependency Isolation
              </h5>

              <svg width="100%" height="200" viewBox="0 0 200 200">
                {/* Unit Under Test */}
                <motion.rect
                  x="60"
                  y="80"
                  width="80"
                  height="50"
                  rx="8"
                  fill="rgba(139, 92, 246, 0.2)"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                />
                <text x="100" y="108" textAnchor="middle" className="text-[10px] font-bold fill-violet-400">
                  Unit Under Test
                </text>

                {/* Dependencies */}
                {[
                  { x: 20, y: 30, label: 'API', color: testDoubles.find(t => t.type === activeDouble)?.color },
                  { x: 160, y: 30, label: 'DB', color: testDoubles.find(t => t.type === activeDouble)?.color },
                  { x: 20, y: 160, label: 'Email', color: testDoubles.find(t => t.type === activeDouble)?.color },
                  { x: 160, y: 160, label: 'Auth', color: testDoubles.find(t => t.type === activeDouble)?.color },
                ].map((dep, i) => (
                  <g key={dep.label}>
                    <motion.rect
                      x={dep.x}
                      y={dep.y}
                      width="40"
                      height="30"
                      rx="6"
                      fill={`${dep.color}30`}
                      stroke={dep.color}
                      strokeWidth="1.5"
                      strokeDasharray="4 2"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                    />
                    <text
                      x={dep.x + 20}
                      y={dep.y + 18}
                      textAnchor="middle"
                      className="text-[9px]"
                      fill={dep.color}
                    >
                      {dep.label}
                    </text>
                    <text
                      x={dep.x + 20}
                      y={dep.y + 40}
                      textAnchor="middle"
                      className="text-[7px] fill-white/40"
                    >
                      ({activeDouble})
                    </text>

                    {/* Connection line */}
                    <motion.line
                      x1={dep.x + 20}
                      y1={dep.y + (dep.y < 100 ? 30 : 0)}
                      x2={100}
                      y2={dep.y < 100 ? 80 : 130}
                      stroke={`${dep.color}60`}
                      strokeWidth="1"
                      strokeDasharray="3 3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 0.9 + i * 0.1 }}
                    />
                  </g>
                ))}
              </svg>
            </div>

            {/* When to Use What */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-yellow-400" />
                When to Use What
              </h5>

              <div className="space-y-2">
                {[
                  { double: 'Mock', use: 'Verify interactions', avoid: "When behavior doesn't matter" },
                  { double: 'Stub', use: 'Control return values', avoid: 'Complex logic needed' },
                  { double: 'Fake', use: 'Need working implementation', avoid: 'Simple value returns' },
                  { double: 'Spy', use: 'Observe real behavior', avoid: 'Full control needed' },
                ].map((item, i) => (
                  <motion.div
                    key={item.double}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <div className="text-[10px] font-semibold text-white/70 mb-1">
                      {item.double}
                    </div>
                    <div className="flex gap-2 text-[9px]">
                      <span className="text-green-400">✓ {item.use}</span>
                    </div>
                    <div className="text-[9px] text-red-400/60">✗ {item.avoid}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex items-center gap-2 text-[10px] text-violet-400">
                  <CheckCircle className="w-3 h-3" />
                  <span className="font-semibold">Rule of Thumb</span>
                </div>
                <div className="text-[9px] text-white/50 mt-1">
                  Prefer stubs for queries, mocks for commands
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
