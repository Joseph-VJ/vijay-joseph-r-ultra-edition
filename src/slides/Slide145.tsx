import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { RefreshCw, TestTube, CheckCircle, Code, ArrowRight, FileText } from 'lucide-react';

const tddCode = `// Test-Driven Development (TDD)

// Step 1: RED - Write a failing test first
describe('EmailValidator', () => {
  it('should validate correct email format', () => {
    const validator = new EmailValidator();
    
    expect(validator.isValid('user@example.com')).toBe(true);
    expect(validator.isValid('test.user@domain.co.uk')).toBe(true);
  });
  
  it('should reject invalid emails', () => {
    const validator = new EmailValidator();
    
    expect(validator.isValid('invalid')).toBe(false);
    expect(validator.isValid('missing@')).toBe(false);
    expect(validator.isValid('@domain.com')).toBe(false);
  });
});

// Step 2: GREEN - Write minimal code to pass
class EmailValidator {
  private readonly EMAIL_REGEX = 
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;
  
  isValid(email: string): boolean {
    return this.EMAIL_REGEX.test(email);
  }
}

// Step 3: REFACTOR - Improve without breaking tests
class EmailValidator {
  private readonly EMAIL_REGEX = 
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/;
  
  isValid(email: string): boolean {
    if (!email || typeof email !== 'string') {
      return false;
    }
    return this.EMAIL_REGEX.test(email.trim().toLowerCase());
  }
  
  // Added during refactoring
  normalize(email: string): string {
    return email.trim().toLowerCase();
  }
}`;

const bddCode = `// Behavior-Driven Development (BDD) with Cucumber

// Feature file: shopping-cart.feature
Feature: Shopping Cart
  As a customer
  I want to manage items in my cart
  So that I can purchase products
  
  Background:
    Given I am logged in as "customer@example.com"
    And the cart is empty
  
  Scenario: Adding items to cart
    Given I am viewing the product "Widget Pro"
    When I click "Add to Cart"
    Then the cart should contain 1 item
    And the cart total should be "$49.99"
  
  Scenario: Applying discount code
    Given I have items worth "$100" in cart
    When I apply discount code "SAVE20"
    Then the cart total should be "$80.00"
    And I should see "20% discount applied"
  
  Scenario: Removing items from cart
    Given I have 3 items in cart
    When I remove the first item
    Then the cart should contain 2 items

// Step definitions: shopping-cart.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from 'chai';

Given('the cart is empty', function() {
  this.cart = new ShoppingCart();
});

Given('I am viewing the product {string}', async function(name) {
  this.product = await ProductService.findByName(name);
});

When('I click {string}', function(button) {
  if (button === 'Add to Cart') {
    this.cart.add(this.product);
  }
});

Then('the cart should contain {int} item(s)', function(count) {
  expect(this.cart.items.length).to.equal(count);
});

Then('the cart total should be {string}', function(amount) {
  expect(this.cart.formattedTotal).to.equal(amount);
});`;

type TDDPhase = 'red' | 'green' | 'refactor';

export default function Slide145({ isActive }: { isActive: boolean }) {
  const [currentPhase, setCurrentPhase] = useState<TDDPhase>('red');
  const [cycleCount, setCycleCount] = useState(0);

  const phases: { phase: TDDPhase; label: string; color: string; desc: string }[] = [
    { phase: 'red', label: 'RED', color: '#EF4444', desc: 'Write failing test' },
    { phase: 'green', label: 'GREEN', color: '#10b981', desc: 'Make it pass' },
    { phase: 'refactor', label: 'REFACTOR', color: '#3B82F6', desc: 'Clean up code' },
  ];

  useEffect(() => {
    if (!isActive) {
      setCurrentPhase('red');
      setCycleCount(0);
      return;
    }

    const phaseOrder: TDDPhase[] = ['red', 'green', 'refactor'];
    let phaseIndex = 0;

    const interval = setInterval(() => {
      phaseIndex = (phaseIndex + 1) % 3;
      setCurrentPhase(phaseOrder[phaseIndex]);
      if (phaseIndex === 0) {
        setCycleCount(prev => prev + 1);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Test-First Development Methodologies">
        TDD & BDD
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* TDD */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-red-400" />
            Test-Driven Development
          </h4>
          <CodeBlock code={tddCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* BDD */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-green-400" />
            Behavior-Driven Development
          </h4>
          <CodeBlock code={bddCode} language="gherkin" showLineNumbers={false} />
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
            {/* TDD Cycle */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-violet-400" />
                Red-Green-Refactor Cycle
              </h5>

              <svg width="100%" height="200" viewBox="0 0 200 200">
                {/* Cycle arrows */}
                <defs>
                  <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255,255,255,0.5)" />
                  </marker>
                </defs>

                {/* Circular path */}
                <motion.circle
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="2"
                />

                {/* Phase nodes */}
                {phases.map((p, i) => {
                  const angle = (i * 120 - 90) * (Math.PI / 180);
                  const x = 100 + Math.cos(angle) * 70;
                  const y = 100 + Math.sin(angle) * 70;
                  const isActive = currentPhase === p.phase;

                  return (
                    <g key={p.phase}>
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={isActive ? 28 : 24}
                        fill={`${p.color}${isActive ? '40' : '20'}`}
                        stroke={p.color}
                        strokeWidth={isActive ? 3 : 2}
                        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                      />
                      <text
                        x={x}
                        y={y + 4}
                        textAnchor="middle"
                        className="text-[10px] font-bold"
                        fill={p.color}
                      >
                        {p.label}
                      </text>
                    </g>
                  );
                })}

                {/* Connecting arrows */}
                {[0, 1, 2].map(i => {
                  const angle1 = (i * 120 - 90 + 25) * (Math.PI / 180);
                  const angle2 = ((i + 1) * 120 - 90 - 25) * (Math.PI / 180);
                  const x1 = 100 + Math.cos(angle1) * 70;
                  const y1 = 100 + Math.sin(angle1) * 70;
                  const x2 = 100 + Math.cos(angle2) * 70;
                  const y2 = 100 + Math.sin(angle2) * 70;

                  return (
                    <motion.path
                      key={i}
                      d={`M ${x1} ${y1} A 70 70 0 0 1 ${x2} ${y2}`}
                      fill="none"
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      markerEnd="url(#arrowhead)"
                    />
                  );
                })}

                {/* Center cycle count */}
                <text x="100" y="95" textAnchor="middle" className="text-[10px] fill-white/40">
                  Cycle
                </text>
                <text x="100" y="115" textAnchor="middle" className="text-lg font-bold fill-white">
                  #{cycleCount}
                </text>
              </svg>
            </div>

            {/* Phase Details */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <TestTube className="w-4 h-4 text-blue-400" />
                Current Phase
              </h5>

              <div className="space-y-3">
                {phases.map((p, i) => (
                  <motion.div
                    key={p.phase}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      currentPhase === p.phase ? '' : 'opacity-40'
                    }`}
                    style={{
                      borderColor: currentPhase === p.phase ? p.color : 'rgba(255,255,255,0.1)',
                      backgroundColor: currentPhase === p.phase ? `${p.color}15` : 'transparent',
                    }}
                    animate={currentPhase === p.phase ? { x: [0, 5, 0] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {currentPhase === p.phase && (
                        <motion.div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: p.color }}
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        />
                      )}
                      <span className="text-sm font-bold" style={{ color: p.color }}>
                        {p.label}
                      </span>
                    </div>
                    <div className="text-[10px] text-white/60">{p.desc}</div>
                    <div className="text-[9px] text-white/40 mt-1">
                      {p.phase === 'red' && 'Write test BEFORE implementation'}
                      {p.phase === 'green' && 'Minimum code to pass test'}
                      {p.phase === 'refactor' && 'Improve design, keep tests green'}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* BDD vs TDD */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Code className="w-4 h-4 text-green-400" />
                TDD vs BDD
              </h5>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30">
                  <div className="text-[11px] font-semibold text-red-400 mb-2">
                    TDD (Test-Driven Development)
                  </div>
                  <ul className="text-[9px] text-white/60 space-y-1">
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-red-400" />
                      Developer-focused
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-red-400" />
                      Unit/function level
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-red-400" />
                      Technical assertions
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-red-400" />
                      Inside-out approach
                    </li>
                  </ul>
                </div>

                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30">
                  <div className="text-[11px] font-semibold text-green-400 mb-2">
                    BDD (Behavior-Driven Development)
                  </div>
                  <ul className="text-[9px] text-white/60 space-y-1">
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-green-400" />
                      Business-focused
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-green-400" />
                      Feature/behavior level
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-green-400" />
                      Given-When-Then syntax
                    </li>
                    <li className="flex items-center gap-1">
                      <ArrowRight className="w-3 h-3 text-green-400" />
                      Outside-in approach
                    </li>
                  </ul>
                </div>

                <motion.div
                  className="p-2 rounded bg-white/5 text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <CheckCircle className="w-4 h-4 text-violet-400 mx-auto mb-1" />
                  <div className="text-[9px] text-white/50">
                    Use both! TDD for units, BDD for features
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
