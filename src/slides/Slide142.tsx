import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { TestTube, CheckCircle, XCircle, AlertTriangle, Layers } from 'lucide-react';

const unitTestCode = `// Unit Testing with Jest & Vitest

describe('ShoppingCart', () => {
  let cart: ShoppingCart;
  
  beforeEach(() => {
    cart = new ShoppingCart();
  });
  
  describe('addItem', () => {
    it('should add item to empty cart', () => {
      const item = { id: '1', name: 'Widget', price: 9.99 };
      
      cart.addItem(item);
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0]).toEqual({ ...item, quantity: 1 });
    });
    
    it('should increment quantity for existing item', () => {
      const item = { id: '1', name: 'Widget', price: 9.99 };
      
      cart.addItem(item);
      cart.addItem(item);
      
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(2);
    });
    
    it('should throw error for invalid item', () => {
      const invalidItem = { id: '', name: '', price: -1 };
      
      expect(() => cart.addItem(invalidItem))
        .toThrow('Invalid item');
    });
  });
  
  describe('calculateTotal', () => {
    it('should return 0 for empty cart', () => {
      expect(cart.calculateTotal()).toBe(0);
    });
    
    it('should calculate total with tax', () => {
      cart.addItem({ id: '1', name: 'A', price: 10 });
      cart.addItem({ id: '2', name: 'B', price: 20 });
      
      // With 10% tax
      expect(cart.calculateTotal(0.1)).toBe(33);
    });
    
    it('should apply discount codes', () => {
      cart.addItem({ id: '1', name: 'A', price: 100 });
      cart.applyDiscount('SAVE20');  // 20% off
      
      expect(cart.calculateTotal()).toBe(80);
    });
  });
});`;

const testPatternsCode = `// Testing Patterns & Best Practices

// 1. AAA Pattern (Arrange, Act, Assert)
test('user can complete checkout', () => {
  // Arrange
  const user = createTestUser({ balance: 100 });
  const cart = createTestCart([{ price: 50 }]);
  const checkout = new CheckoutService(user, cart);
  
  // Act
  const result = checkout.complete();
  
  // Assert
  expect(result.success).toBe(true);
  expect(user.balance).toBe(50);
});

// 2. Given-When-Then (BDD Style)
describe('Given a user with premium subscription', () => {
  let user: User;
  
  beforeEach(() => {
    user = createUser({ subscription: 'premium' });
  });
  
  describe('When they access premium features', () => {
    it('Then they should have full access', () => {
      expect(user.canAccess('premium-feature')).toBe(true);
    });
  });
});

// 3. Test Data Builders
class UserBuilder {
  private user: Partial<User> = {
    id: 'test-user-id',
    name: 'Test User',
    email: 'test@example.com',
  };
  
  withEmail(email: string): this {
    this.user.email = email;
    return this;
  }
  
  withRole(role: Role): this {
    this.user.role = role;
    return this;
  }
  
  build(): User {
    return this.user as User;
  }
}

// 4. Parameterized Tests
test.each([
  { input: 'hello', expected: 'HELLO' },
  { input: 'World', expected: 'WORLD' },
  { input: '', expected: '' },
])('toUpperCase($input) = $expected', ({ input, expected }) => {
  expect(input.toUpperCase()).toBe(expected);
});`;

export default function Slide142({ isActive }: { isActive: boolean }) {
  const [testResults, setTestResults] = useState<Array<{ name: string; status: 'pass' | 'fail' | 'running' | 'pending' }>>([]);
  const [runningTest, setRunningTest] = useState(-1);

  const tests = [
    'ShoppingCart › addItem › should add item to empty cart',
    'ShoppingCart › addItem › should increment quantity',
    'ShoppingCart › addItem › should throw error for invalid',
    'ShoppingCart › calculateTotal › should return 0',
    'ShoppingCart › calculateTotal › should calculate with tax',
    'ShoppingCart › calculateTotal › should apply discount',
  ];

  useEffect(() => {
    if (!isActive) {
      setTestResults([]);
      setRunningTest(-1);
      return;
    }

    setTestResults(tests.map(name => ({ name, status: 'pending' })));

    let currentTest = 0;
    const interval = setInterval(() => {
      if (currentTest < tests.length) {
        setRunningTest(currentTest);
        
        setTimeout(() => {
          setTestResults(prev => {
            const newResults = [...prev];
            // Most pass, one might fail randomly
            newResults[currentTest].status = currentTest === 2 && Math.random() > 0.7 ? 'fail' : 'pass';
            return newResults;
          });
        }, 300);
        
        currentTest++;
      } else {
        clearInterval(interval);
        setRunningTest(-1);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  const passCount = testResults.filter(t => t.status === 'pass').length;
  const failCount = testResults.filter(t => t.status === 'fail').length;

  return (
    <SlideLayout>
      <SlideTitle subtitle="Testing Individual Components in Isolation">
        Unit Testing Fundamentals
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Unit Test Examples */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TestTube className="w-4 h-4 text-green-400" />
            Unit Test Examples
          </h4>
          <CodeBlock code={unitTestCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Test Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Testing Patterns
          </h4>
          <CodeBlock code={testPatternsCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Test Runner Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Test Results */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <TestTube className="w-4 h-4 text-matrix-400" />
                Test Runner Output
              </h5>

              <div className="bg-gray-900 rounded-lg p-3 font-mono text-xs">
                <div className="text-green-400 mb-2">$ npm test</div>
                <div className="text-white/50 mb-2">Running tests...</div>
                
                <div className="space-y-1">
                  {testResults.map((test, i) => (
                    <motion.div
                      key={test.name}
                      className="flex items-center gap-2"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      {test.status === 'pending' && (
                        <span className="text-gray-500">○</span>
                      )}
                      {test.status === 'running' || runningTest === i && test.status === 'pending' ? (
                        <motion.span
                          className="text-yellow-400"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          ◐
                        </motion.span>
                      ) : null}
                      {test.status === 'pass' && (
                        <span className="text-green-400">✓</span>
                      )}
                      {test.status === 'fail' && (
                        <span className="text-red-400">✗</span>
                      )}
                      <span
                        className={
                          test.status === 'pass'
                            ? 'text-white/70'
                            : test.status === 'fail'
                            ? 'text-red-400'
                            : 'text-white/40'
                        }
                      >
                        {test.name}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {passCount + failCount === tests.length && (
                  <motion.div
                    className="mt-3 pt-2 border-t border-white/10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-white">Tests: </span>
                    <span className="text-green-400">{passCount} passed</span>
                    {failCount > 0 && (
                      <>
                        <span className="text-white">, </span>
                        <span className="text-red-400">{failCount} failed</span>
                      </>
                    )}
                    <span className="text-white">, {tests.length} total</span>
                    <div className="text-white/50 mt-1">Time: 0.{Math.floor(Math.random() * 900) + 100}s</div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Test Pyramid */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Testing Pyramid
              </h5>

              <svg width="100%" height="180" viewBox="0 0 200 180">
                {/* E2E Layer */}
                <motion.path
                  d="M 100 10 L 140 50 L 60 50 Z"
                  fill="rgba(239, 68, 68, 0.3)"
                  stroke="#EF4444"
                  strokeWidth="2"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                />
                <text x="100" y="38" textAnchor="middle" className="text-[10px] font-bold fill-red-400">
                  E2E
                </text>

                {/* Integration Layer */}
                <motion.path
                  d="M 60 55 L 140 55 L 160 100 L 40 100 Z"
                  fill="rgba(245, 158, 11, 0.3)"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                />
                <text x="100" y="82" textAnchor="middle" className="text-[10px] font-bold fill-yellow-400">
                  Integration
                </text>

                {/* Unit Layer */}
                <motion.path
                  d="M 40 105 L 160 105 L 180 160 L 20 160 Z"
                  fill="rgba(16, 185, 129, 0.3)"
                  stroke="#10b981"
                  strokeWidth="2"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                />
                <text x="100" y="138" textAnchor="middle" className="text-[10px] font-bold fill-green-400">
                  Unit Tests
                </text>

                {/* Labels */}
                <text x="185" y="38" className="text-[8px] fill-white/40">Few</text>
                <text x="185" y="82" className="text-[8px] fill-white/40">Some</text>
                <text x="185" y="138" className="text-[8px] fill-white/40">Many</text>
              </svg>

              {/* Key Points */}
              <div className="mt-2 space-y-1">
                {[
                  { text: 'Fast feedback', icon: CheckCircle, color: '#10b981' },
                  { text: 'Easy to write', icon: CheckCircle, color: '#10b981' },
                  { text: 'Isolates logic', icon: CheckCircle, color: '#10b981' },
                  { text: 'High coverage', icon: CheckCircle, color: '#10b981' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.text}
                      className="flex items-center gap-2 text-[10px] text-white/60"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.1 }}
                    >
                      <Icon className="w-3 h-3" style={{ color: item.color }} />
                      {item.text}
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
