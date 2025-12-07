import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { TestTube, Check, Play, FileCode, Zap, Bug } from 'lucide-react';

const vitestCode = `// Vitest: Blazing Fast Unit Tests
// vite.config.ts already integrated!

import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Counter } from './Counter';

describe('Counter', () => {
  it('increments on click', async () => {
    render(<Counter initialCount={0} />);
    
    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Count: 0');
    
    await fireEvent.click(button);
    expect(button).toHaveTextContent('Count: 1');
  });
  
  it('calls onChange callback', async () => {
    const onChange = vi.fn();
    render(<Counter initialCount={0} onChange={onChange} />);
    
    await fireEvent.click(screen.getByRole('button'));
    
    expect(onChange).toHaveBeenCalledWith(1);
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});

// Mocking modules
vi.mock('./api', () => ({
  fetchUser: vi.fn().mockResolvedValue({ name: 'Test' }),
}));

// Snapshot testing
it('matches snapshot', () => {
  const { container } = render(<Card title="Test" />);
  expect(container).toMatchSnapshot();
});`;

const playwrightCode = `// Playwright: E2E Testing
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'mobile', use: devices['iPhone 12'] },
  ],
});

// e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('user can login', async ({ page }) => {
    await page.goto('/login');
    
    await page.getByLabel('Email').fill('test@example.com');
    await page.getByLabel('Password').fill('password123');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    // Wait for navigation
    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('Welcome back')).toBeVisible();
  });
  
  test('handles invalid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.getByLabel('Email').fill('wrong@email.com');
    await page.getByLabel('Password').fill('wrongpass');
    await page.getByRole('button', { name: 'Sign In' }).click();
    
    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});`;

const cypressCode = `// Cypress: Component + E2E Testing
// cypress/e2e/cart.cy.ts

describe('Shopping Cart', () => {
  beforeEach(() => {
    cy.visit('/products');
    cy.intercept('GET', '/api/products', { fixture: 'products.json' });
  });
  
  it('adds product to cart', () => {
    cy.get('[data-testid="product-card"]').first()
      .within(() => {
        cy.get('[data-testid="add-to-cart"]').click();
      });
    
    cy.get('[data-testid="cart-count"]').should('have.text', '1');
    cy.get('[data-testid="cart-icon"]').click();
    cy.get('[data-testid="cart-item"]').should('have.length', 1);
  });
  
  it('removes product from cart', () => {
    cy.get('[data-testid="product-card"]').first()
      .find('[data-testid="add-to-cart"]').click();
    
    cy.get('[data-testid="cart-icon"]').click();
    cy.get('[data-testid="remove-item"]').click();
    cy.get('[data-testid="empty-cart"]').should('be.visible');
  });
  
  it('completes checkout flow', () => {
    cy.addToCart(0); // Custom command
    cy.get('[data-testid="checkout"]').click();
    cy.fillShippingForm(); // Custom command
    cy.get('[data-testid="place-order"]').click();
    
    cy.url().should('include', '/order-confirmation');
    cy.contains('Thank you for your order').should('be.visible');
  });
});`;

const testingLibraryCode = `// Testing Library: Best Practices
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('ContactForm', () => {
  it('submits form with valid data', async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    
    render(<ContactForm onSubmit={onSubmit} />);
    
    // Query by role/label (accessible!)
    await user.type(screen.getByLabelText('Name'), 'John Doe');
    await user.type(screen.getByLabelText('Email'), 'john@test.com');
    await user.type(screen.getByLabelText('Message'), 'Hello!');
    
    await user.click(screen.getByRole('button', { name: /send/i }));
    
    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@test.com',
        message: 'Hello!',
      });
    });
  });
  
  it('shows validation errors', async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={vi.fn()} />);
    
    await user.click(screen.getByRole('button', { name: /send/i }));
    
    expect(screen.getByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
  });
  
  // Custom render with providers
  function renderWithProviders(ui: React.ReactElement) {
    return render(
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          {ui}
        </ThemeProvider>
      </QueryClientProvider>
    );
  }
});`;

export default function Slide96({ isActive }: { isActive: boolean }) {
  const [activePyramid, setActivePyramid] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      setActivePyramid(null);
      return;
    }

    const interval = setInterval(() => {
      setActivePyramid(prev => {
        if (prev === null || prev >= 2) return 0;
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const testingPyramid = [
    { 
      level: 'E2E', 
      width: '40%', 
      count: '~10%',
      tools: 'Playwright, Cypress',
      color: 'bg-red-500',
      desc: 'Full user flows'
    },
    { 
      level: 'Integration', 
      width: '60%', 
      count: '~30%',
      tools: 'Testing Library, MSW',
      color: 'bg-amber-500',
      desc: 'Component interactions'
    },
    { 
      level: 'Unit', 
      width: '80%', 
      count: '~60%',
      tools: 'Vitest, Jest',
      color: 'bg-green-500',
      desc: 'Functions, hooks, utils'
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Vitest, Playwright, Cypress, Testing Library"
      >
        Frontend Testing: A Complete Strategy
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Vitest */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Vitest (Unit Tests)
          </h4>
          <CodeBlock 
            code={vitestCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Playwright */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Play className="w-4 h-4 text-green-400" />
            Playwright (E2E)
          </h4>
          <CodeBlock 
            code={playwrightCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Cypress */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TestTube className="w-4 h-4 text-cyan-400" />
            Cypress (E2E + Component)
          </h4>
          <CodeBlock 
            code={cypressCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Testing Library */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-purple-400" />
            Testing Library (Integration)
          </h4>
          <CodeBlock 
            code={testingLibraryCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Testing Pyramid */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Bug className="w-4 h-4 text-neon-pink-400" />
            Testing Pyramid
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pyramid visualization */}
            <div className="flex flex-col items-center justify-center space-y-2">
              {testingPyramid.map((level, i) => (
                <motion.div
                  key={level.level}
                  className={`relative rounded-lg transition-all cursor-pointer ${
                    activePyramid === i
                      ? `${level.color} shadow-lg`
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                  style={{ width: level.width }}
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.5 + i * 0.15 }}
                  onClick={() => setActivePyramid(i)}
                >
                  <div className="py-4 px-6 text-center">
                    <div className="font-bold text-white">{level.level}</div>
                    <div className="text-xs text-white/70">{level.count} of tests</div>
                  </div>
                </motion.div>
              ))}
              <div className="text-xs text-white/40 mt-4">
                ⬆️ Slower, More Coverage | ⬇️ Faster, More Tests
              </div>
            </div>

            {/* Level details */}
            <div className="space-y-3">
              {testingPyramid.map((level, i) => (
                <motion.div
                  key={level.level}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    activePyramid === i
                      ? 'bg-white/10 border-white/40'
                      : 'bg-white/5 border-white/10'
                  }`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${level.color}`} />
                      <span className="font-semibold text-white">{level.level}</span>
                    </div>
                    <span className="text-xs text-white/50">{level.count}</span>
                  </div>
                  <div className="text-xs text-white/60 mb-1">{level.desc}</div>
                  <div className="flex flex-wrap gap-1">
                    {level.tools.split(', ').map((tool) => (
                      <span 
                        key={tool}
                        className="px-2 py-0.5 rounded bg-white/10 text-xs text-white/70"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Best practices */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Query by Role', desc: 'Accessibility first', icon: Check },
              { label: 'User Events', desc: 'Real interactions', icon: Check },
              { label: 'Async/Await', desc: 'Handle async properly', icon: Check },
              { label: 'Mock APIs', desc: 'Use MSW', icon: Check },
              { label: 'CI/CD', desc: 'Run on every PR', icon: Check },
            ].map((practice, i) => (
              <motion.div
                key={practice.label}
                className="text-center p-2 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.05 }}
              >
                <practice.icon className="w-4 h-4 mx-auto mb-1 text-matrix-green-400" />
                <div className="text-xs font-semibold text-matrix-green-400">{practice.label}</div>
                <div className="text-[10px] text-white/50">{practice.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
