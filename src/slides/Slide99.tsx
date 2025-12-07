import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Accessibility, Check, AlertTriangle, Eye, Ear, Hand } from 'lucide-react';

const ariaCode = `// Accessibility: ARIA & Semantic HTML

// 1. Use semantic HTML first!
// ❌ Bad
<div onclick="submit()">Submit</div>

// ✅ Good
<button type="submit">Submit</button>

// 2. ARIA roles (when needed)
<div role="alert" aria-live="polite">
  Form submitted successfully!
</div>

<nav aria-label="Main navigation">
  <ul role="menubar">
    <li role="none">
      <a role="menuitem" href="/">Home</a>
    </li>
  </ul>
</nav>

// 3. ARIA states
<button 
  aria-expanded={isOpen}
  aria-controls="menu-content"
  aria-haspopup="true"
>
  Menu
</button>
<div 
  id="menu-content" 
  role="menu"
  hidden={!isOpen}
>
  {/* Menu items */}
</div>

// 4. Form accessibility
<label htmlFor="email">Email</label>
<input 
  id="email"
  type="email"
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby="email-error"
/>
{hasError && (
  <span id="email-error" role="alert">
    Please enter a valid email
  </span>
)}`;

const keyboardCode = `// Keyboard Navigation & Focus Management

// 1. Focus management with React
import { useRef, useEffect } from 'react';

function Modal({ isOpen, onClose, children }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  
  useEffect(() => {
    if (isOpen) {
      // Store current focus
      previousFocus.current = document.activeElement as HTMLElement;
      
      // Focus modal
      modalRef.current?.focus();
      
      // Trap focus
      const handleTab = (e: KeyboardEvent) => {
        if (e.key === 'Tab') {
          const focusable = modalRef.current?.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          // ... trap focus logic
        }
        if (e.key === 'Escape') onClose();
      };
      
      document.addEventListener('keydown', handleTab);
      return () => document.removeEventListener('keydown', handleTab);
    } else {
      // Restore focus
      previousFocus.current?.focus();
    }
  }, [isOpen, onClose]);
  
  return (
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      tabIndex={-1}
    >
      <h2 id="modal-title">Modal Title</h2>
      {children}
    </div>
  );
}`;

const a11yComponentsCode = `// Accessible Component Patterns

// 1. Custom Select with Radix UI
import * as Select from '@radix-ui/react-select';

function AccessibleSelect({ options, value, onChange }) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger aria-label="Select option">
        <Select.Value />
        <Select.Icon>▼</Select.Icon>
      </Select.Trigger>
      
      <Select.Portal>
        <Select.Content>
          <Select.Viewport>
            {options.map(opt => (
              <Select.Item key={opt.value} value={opt.value}>
                <Select.ItemText>{opt.label}</Select.ItemText>
                <Select.ItemIndicator>✓</Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

// 2. Skip link for keyboard users
function SkipLink() {
  return (
    <a 
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-white focus:p-4"
    >
      Skip to main content
    </a>
  );
}

// 3. Screen reader only text
<button aria-label="Close dialog">
  <span aria-hidden="true">×</span>
  <span className="sr-only">Close dialog</span>
</button>`;

const testingA11yCode = `// Accessibility Testing

// 1. ESLint Plugin
// .eslintrc.js
{
  "extends": ["plugin:jsx-a11y/recommended"],
  "plugins": ["jsx-a11y"]
}

// 2. axe-core with Testing Library
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

test('Button is accessible', async () => {
  const { container } = render(<Button>Click me</Button>);
  const results = await axe(container);
  expect(results).toHaveNoViolations();
});

// 3. Storybook a11y addon
// .storybook/preview.js
import { withA11y } from '@storybook/addon-a11y';
export const decorators = [withA11y];

// 4. Playwright accessibility testing
test('page is accessible', async ({ page }) => {
  await page.goto('/');
  
  const accessibilityScanResults = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  
  expect(accessibilityScanResults.violations).toEqual([]);
});

// 5. Chrome DevTools Lighthouse
// Lighthouse → Accessibility audit`;

export default function Slide99({ isActive }: { isActive: boolean }) {
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveCategory(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveCategory(prev => (prev + 1) % 4);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  const categories = [
    { 
      name: 'Visual',
      icon: Eye,
      users: '~300M globally',
      needs: ['Color contrast', 'Text size', 'Focus indicators'],
      color: 'bg-blue-400'
    },
    { 
      name: 'Auditory',
      icon: Ear,
      users: '~466M globally',
      needs: ['Captions', 'Transcripts', 'Visual alerts'],
      color: 'bg-green-400'
    },
    { 
      name: 'Motor',
      icon: Hand,
      users: '~110M globally',
      needs: ['Keyboard nav', 'Large targets', 'No time limits'],
      color: 'bg-amber-400'
    },
    { 
      name: 'Cognitive',
      icon: AlertTriangle,
      users: '~200M globally',
      needs: ['Simple language', 'Consistent UI', 'Error prevention'],
      color: 'bg-purple-400'
    },
  ];

  const wcagLevels = [
    { level: 'A', desc: 'Minimum', items: 30, color: 'bg-red-400' },
    { level: 'AA', desc: 'Standard (Legal)', items: 20, color: 'bg-amber-400' },
    { level: 'AAA', desc: 'Enhanced', items: 28, color: 'bg-green-400' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="ARIA, Keyboard Navigation, Screen Readers"
      >
        Accessibility: Building for Everyone
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* ARIA */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Accessibility className="w-4 h-4 text-blue-400" />
            ARIA & Semantic HTML
          </h4>
          <CodeBlock 
            code={ariaCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Keyboard */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Hand className="w-4 h-4 text-amber-400" />
            Keyboard & Focus
          </h4>
          <CodeBlock 
            code={keyboardCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Components */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Check className="w-4 h-4 text-green-400" />
            Accessible Components
          </h4>
          <CodeBlock 
            code={a11yComponentsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Testing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-purple-400" />
            A11y Testing
          </h4>
          <CodeBlock 
            code={testingA11yCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* User Categories & WCAG */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Accessibility className="w-4 h-4 text-neon-pink-400" />
            Who Benefits from Accessibility?
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* User categories */}
            <div className="grid grid-cols-2 gap-3">
              {categories.map((cat, i) => {
                const Icon = cat.icon;
                const isActive = i === activeCategory;

                return (
                  <motion.div
                    key={cat.name}
                    className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white/10 border-white/50'
                        : 'bg-white/5 border-white/10 hover:border-white/30'
                    }`}
                    onClick={() => setActiveCategory(i)}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-8 h-8 rounded-lg ${cat.color} flex items-center justify-center`}>
                        <Icon className="w-4 h-4 text-black" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white">{cat.name}</div>
                        <div className="text-[10px] text-white/50">{cat.users}</div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {cat.needs.map((need, j) => (
                        <div key={j} className="text-[10px] text-white/60 flex items-center gap-1">
                          <Check className="w-2 h-2 text-matrix-green-400" />
                          {need}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* WCAG Levels */}
            <div className="space-y-4">
              <div className="text-xs text-white/50 mb-2">WCAG 2.2 Conformance Levels</div>
              {wcagLevels.map((level, i) => (
                <motion.div
                  key={level.level}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className={`w-12 h-12 rounded-lg ${level.color} flex items-center justify-center`}>
                    <span className="text-lg font-bold text-black">{level.level}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-white">{level.desc}</div>
                    <div className="text-xs text-white/50">{level.items} success criteria</div>
                  </div>
                  <div className="h-3 flex-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${level.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(level.items / 78) * 100}%` }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                    />
                  </div>
                </motion.div>
              ))}

              <div className="p-3 rounded-lg bg-violet-500/10 border border-violet-400/30 mt-4">
                <div className="text-xs font-semibold text-violet-400 mb-1">
                  Legal Requirements
                </div>
                <div className="text-[10px] text-white/60">
                  <strong>US:</strong> ADA, Section 508 (WCAG AA)<br/>
                  <strong>EU:</strong> EN 301 549 (WCAG AA)<br/>
                  <strong>UK:</strong> Equality Act (WCAG AA)
                </div>
              </div>
            </div>
          </div>

          {/* Quick checklist */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { item: 'Alt text', icon: '🖼️' },
              { item: 'Headings', icon: '📑' },
              { item: 'Contrast', icon: '🎨' },
              { item: 'Focus ring', icon: '🔵' },
              { item: 'Labels', icon: '🏷️' },
              { item: 'Tab order', icon: '⌨️' },
            ].map((check, i) => (
              <motion.div
                key={check.item}
                className="text-center p-2 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.05 }}
              >
                <div className="text-xl mb-1">{check.icon}</div>
                <div className="text-xs font-semibold text-matrix-green-400">{check.item}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
