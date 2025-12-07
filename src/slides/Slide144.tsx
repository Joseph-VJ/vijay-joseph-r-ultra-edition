import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Monitor, MousePointer, Eye, CheckCircle, Play, Globe } from 'lucide-react';

const playwrightCode = `// E2E Testing with Playwright

import { test, expect } from '@playwright/test';

test.describe('E-Commerce Checkout Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://shop.example.com');
  });
  
  test('complete purchase flow', async ({ page }) => {
    // Browse products
    await page.getByRole('link', { name: 'Products' }).click();
    await expect(page).toHaveURL(/.*products/);
    
    // Add item to cart
    await page.getByTestId('product-card').first().click();
    await page.getByRole('button', { name: 'Add to Cart' }).click();
    
    // Verify cart badge updated
    await expect(page.getByTestId('cart-badge')).toHaveText('1');
    
    // Go to checkout
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    
    // Fill shipping form
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="address"]', '123 Test St');
    await page.fill('[name="city"]', 'Test City');
    await page.selectOption('[name="country"]', 'US');
    
    // Fill payment (using test card)
    await page.fill('[name="cardNumber"]', '4242424242424242');
    await page.fill('[name="expiry"]', '12/25');
    await page.fill('[name="cvc"]', '123');
    
    // Complete order
    await page.getByRole('button', { name: 'Place Order' }).click();
    
    // Verify success
    await expect(page.getByText('Order Confirmed')).toBeVisible();
    await expect(page.getByTestId('order-number')).toBeVisible();
  });
  
  test('handles payment errors', async ({ page }) => {
    // ... navigate to checkout
    
    // Use failing test card
    await page.fill('[name="cardNumber"]', '4000000000000002');
    await page.getByRole('button', { name: 'Place Order' }).click();
    
    await expect(page.getByText('Payment declined')).toBeVisible();
  });
});`;

const cypressCode = `// E2E Testing with Cypress

describe('User Authentication', () => {
  beforeEach(() => {
    cy.visit('/login');
  });
  
  it('successful login redirects to dashboard', () => {
    cy.get('[data-cy=email]').type('user@example.com');
    cy.get('[data-cy=password]').type('password123');
    cy.get('[data-cy=submit]').click();
    
    cy.url().should('include', '/dashboard');
    cy.get('[data-cy=welcome-message]')
      .should('contain', 'Welcome back');
  });
  
  it('shows error for invalid credentials', () => {
    cy.get('[data-cy=email]').type('wrong@example.com');
    cy.get('[data-cy=password]').type('wrongpassword');
    cy.get('[data-cy=submit]').click();
    
    cy.get('[data-cy=error-message]')
      .should('be.visible')
      .and('contain', 'Invalid credentials');
    
    cy.url().should('include', '/login');
  });
  
  it('validates required fields', () => {
    cy.get('[data-cy=submit]').click();
    
    cy.get('[data-cy=email-error]')
      .should('contain', 'Email is required');
    cy.get('[data-cy=password-error]')
      .should('contain', 'Password is required');
  });
});

// Custom Commands
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login');
    cy.get('[data-cy=email]').type(email);
    cy.get('[data-cy=password]').type(password);
    cy.get('[data-cy=submit]').click();
    cy.url().should('include', '/dashboard');
  });
});`;

interface Step {
  action: string;
  target: string;
  status: 'pending' | 'running' | 'passed';
}

export default function Slide144({ isActive }: { isActive: boolean }) {
  const [steps, setSteps] = useState<Step[]>([
    { action: 'Navigate', target: 'shop.example.com', status: 'pending' },
    { action: 'Click', target: 'Products link', status: 'pending' },
    { action: 'Click', target: 'Product card', status: 'pending' },
    { action: 'Click', target: 'Add to Cart', status: 'pending' },
    { action: 'Assert', target: 'Cart badge = 1', status: 'pending' },
    { action: 'Click', target: 'Checkout', status: 'pending' },
    { action: 'Fill', target: 'Shipping form', status: 'pending' },
    { action: 'Fill', target: 'Payment form', status: 'pending' },
    { action: 'Click', target: 'Place Order', status: 'pending' },
    { action: 'Assert', target: 'Order Confirmed', status: 'pending' },
  ]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [browserUrl, setBrowserUrl] = useState('about:blank');

  useEffect(() => {
    if (!isActive) {
      setSteps(steps.map(s => ({ ...s, status: 'pending' })));
      setCurrentStep(-1);
      setBrowserUrl('about:blank');
      return;
    }

    let stepIndex = 0;
    const urls = [
      'https://shop.example.com',
      'https://shop.example.com/products',
      'https://shop.example.com/products/widget-1',
      'https://shop.example.com/products/widget-1',
      'https://shop.example.com/products/widget-1',
      'https://shop.example.com/checkout',
      'https://shop.example.com/checkout',
      'https://shop.example.com/checkout',
      'https://shop.example.com/checkout',
      'https://shop.example.com/order/confirmed',
    ];

    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setCurrentStep(stepIndex);
        setSteps(prev => {
          const newSteps = [...prev];
          newSteps[stepIndex].status = 'running';
          if (stepIndex > 0) {
            newSteps[stepIndex - 1].status = 'passed';
          }
          return newSteps;
        });
        setBrowserUrl(urls[stepIndex]);
        stepIndex++;
      } else {
        setSteps(prev => {
          const newSteps = [...prev];
          newSteps[newSteps.length - 1].status = 'passed';
          return newSteps;
        });
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Testing Complete User Journeys">
        End-to-End Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Playwright */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Monitor className="w-4 h-4 text-green-400" />
            Playwright
          </h4>
          <CodeBlock code={playwrightCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Cypress */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-violet-400" />
            Cypress
          </h4>
          <CodeBlock code={cypressCode} language="typescript" showLineNumbers={false} />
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
            {/* Browser Simulation */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Eye className="w-4 h-4 text-matrix-400" />
                Browser Simulation
              </h5>

              {/* Browser Frame */}
              <div className="bg-gray-800 rounded-lg overflow-hidden border border-white/10">
                {/* Browser Header */}
                <div className="bg-gray-700 px-3 py-2 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="bg-gray-600 rounded px-3 py-1 text-[10px] text-white/60 font-mono">
                      {browserUrl}
                    </div>
                  </div>
                </div>

                {/* Browser Content */}
                <div className="p-4 h-[120px] bg-gray-900 relative overflow-hidden">
                  {/* Simulated page content */}
                  <motion.div
                    className="space-y-2"
                    key={browserUrl}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {browserUrl.includes('products') && !browserUrl.includes('widget') && (
                      <div className="grid grid-cols-3 gap-2">
                        {[1, 2, 3].map(i => (
                          <motion.div
                            key={i}
                            className={`h-16 rounded bg-white/10 flex items-center justify-center text-[10px] text-white/40 ${
                              i === 1 && currentStep === 2 ? 'ring-2 ring-green-400' : ''
                            }`}
                          >
                            Product {i}
                          </motion.div>
                        ))}
                      </div>
                    )}
                    
                    {browserUrl.includes('widget-1') && (
                      <div className="flex gap-4">
                        <div className="w-20 h-20 bg-white/10 rounded" />
                        <div className="flex-1 space-y-2">
                          <div className="h-4 w-32 bg-white/20 rounded" />
                          <div className="h-3 w-24 bg-white/10 rounded" />
                          <motion.button
                            className={`px-3 py-1 rounded text-[10px] ${
                              currentStep === 3 ? 'bg-green-500 text-white' : 'bg-violet-500/50 text-white/70'
                            }`}
                            animate={currentStep === 3 ? { scale: [1, 0.95, 1] } : {}}
                          >
                            Add to Cart
                          </motion.button>
                        </div>
                      </div>
                    )}
                    
                    {browserUrl.includes('checkout') && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          {['Email', 'Address', 'City'].map(field => (
                            <div key={field} className="flex gap-2 items-center">
                              <span className="text-[8px] text-white/40 w-12">{field}</span>
                              <motion.div
                                className="flex-1 h-4 bg-white/10 rounded text-[8px] px-1 text-green-400"
                                animate={currentStep >= 6 ? { opacity: 1 } : { opacity: 0.5 }}
                              >
                                {currentStep >= 6 && '✓'}
                              </motion.div>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-1">
                          {['Card', 'Expiry', 'CVC'].map(field => (
                            <div key={field} className="flex gap-2 items-center">
                              <span className="text-[8px] text-white/40 w-12">{field}</span>
                              <motion.div
                                className="flex-1 h-4 bg-white/10 rounded text-[8px] px-1 text-green-400"
                                animate={currentStep >= 7 ? { opacity: 1 } : { opacity: 0.5 }}
                              >
                                {currentStep >= 7 && '✓'}
                              </motion.div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {browserUrl.includes('confirmed') && (
                      <motion.div
                        className="text-center py-4"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                      >
                        <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
                        <div className="text-green-400 text-sm font-bold">Order Confirmed!</div>
                        <div className="text-white/40 text-[10px]">Order #12345</div>
                      </motion.div>
                    )}
                  </motion.div>

                  {/* Cursor */}
                  {currentStep >= 0 && currentStep < steps.length && (
                    <motion.div
                      className="absolute"
                      animate={{
                        x: [50, 100, 150][currentStep % 3],
                        y: [30, 50, 70][currentStep % 3],
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <MousePointer className="w-4 h-4 text-white" />
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Test Steps */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-green-400" />
                Test Steps
              </h5>

              <div className="space-y-1 max-h-[180px] overflow-y-auto pr-2">
                {steps.map((step, i) => (
                  <motion.div
                    key={i}
                    className={`p-2 rounded text-[10px] flex items-center gap-2 ${
                      step.status === 'running'
                        ? 'bg-blue-500/20 border border-blue-500'
                        : step.status === 'passed'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-white/5 border border-transparent'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    {step.status === 'passed' && <CheckCircle className="w-3 h-3 text-green-400" />}
                    {step.status === 'running' && (
                      <motion.div
                        className="w-3 h-3 rounded-full border-2 border-blue-400 border-t-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                    {step.status === 'pending' && <div className="w-3 h-3 rounded-full border border-white/20" />}
                    
                    <span className={`font-semibold ${
                      step.status === 'running' ? 'text-blue-400' : 'text-white/60'
                    }`}>
                      {step.action}
                    </span>
                    <span className="text-white/40">{step.target}</span>
                  </motion.div>
                ))}
              </div>

              {/* Progress */}
              <div className="mt-3 p-2 rounded bg-white/5">
                <div className="flex justify-between text-[10px] text-white/50 mb-1">
                  <span>Progress</span>
                  <span>{steps.filter(s => s.status === 'passed').length}/{steps.length}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-green-500 rounded-full"
                    animate={{ width: `${(steps.filter(s => s.status === 'passed').length / steps.length) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
