import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Palette, Zap, Box, Grid, Sparkles } from 'lucide-react';

const tailwindBasicsCode = `// Tailwind CSS: Utility-First Styling
// No more naming classes, no CSS files!

function Card({ title, description }: Props) {
  return (
    <div className="
      bg-white dark:bg-slate-800
      rounded-xl shadow-lg
      p-6 m-4
      hover:shadow-xl
      transition-all duration-300
      border border-gray-200 dark:border-gray-700
    ">
      {/* Typography utilities */}
      <h2 className="
        text-2xl font-bold
        text-gray-900 dark:text-white
        mb-2 tracking-tight
      ">
        {title}
      </h2>
      
      {/* Spacing & colors */}
      <p className="
        text-gray-600 dark:text-gray-300
        leading-relaxed
      ">
        {description}
      </p>
      
      {/* Flexbox layout */}
      <div className="flex items-center gap-2 mt-4">
        <button className="
          px-4 py-2
          bg-blue-500 hover:bg-blue-600
          text-white font-medium
          rounded-lg
          transition-colors
        ">
          Learn More
        </button>
      </div>
    </div>
  );
}`;

const tailwindAdvancedCode = `// Tailwind: Responsive, States & Custom

// 1. Responsive breakpoints (mobile-first)
<div className="
  grid grid-cols-1
  sm:grid-cols-2
  md:grid-cols-3
  lg:grid-cols-4
  gap-4
">

// 2. State variants
<button className="
  bg-blue-500
  hover:bg-blue-600
  focus:ring-2 focus:ring-blue-500/50
  active:scale-95
  disabled:opacity-50 disabled:cursor-not-allowed
">

// 3. Group & Peer states
<div className="group">
  <span className="group-hover:text-blue-500">
    Hover parent to change me!
  </span>
</div>

<input className="peer" />
<span className="peer-invalid:text-red-500">
  Shows when input is invalid
</span>

// 4. Arbitrary values
<div className="top-[117px] w-[calc(100%-2rem)]">
<div className="bg-[#1da1f2] grid-cols-[1fr,2fr]">

// 5. Custom variants (tailwind.config)
// first-letter:, selection:, marker:
// dark:, print:, motion-reduce:
// supports-[display:grid]:`;

const cssInJsCode = `// CSS-in-JS Approaches Compared

// 1. styled-components (Runtime)
const Button = styled.button\`
  background: \${props => props.primary ? 'blue' : 'gray'};
  color: white;
  padding: 1rem 2rem;
  border-radius: 8px;
  
  &:hover {
    transform: scale(1.05);
  }
\`;

// 2. Emotion (Runtime)
const styles = css\`
  display: flex;
  gap: 1rem;
\`;
<div css={styles}>...</div>

// 3. Vanilla Extract (Zero-Runtime)
// styles.css.ts
export const button = style({
  background: 'blue',
  ':hover': { transform: 'scale(1.05)' }
});
// component.tsx
<button className={button}>Click</button>

// 4. Panda CSS (Zero-Runtime + Atomic)
import { css } from './styled-system/css';
<div className={css({ bg: 'blue.500', p: '4' })}>

// 5. StyleX (Meta, Atomic + Type-Safe)
const styles = stylex.create({
  button: { backgroundColor: 'blue' }
});
<button {...stylex.props(styles.button)}>`;

const cssModulesCode = `// CSS Modules: Scoped by Default
// Button.module.css
.button {
  background: #3b82f6;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s;
}

.button:hover {
  background: #2563eb;
  transform: translateY(-2px);
}

.button.primary {
  background: linear-gradient(135deg, #8B5CF6, #EC4899);
}

.button.secondary {
  background: transparent;
  border: 2px solid #8B5CF6;
  color: #8B5CF6;
}

// Button.tsx
import styles from './Button.module.css';
import clsx from 'clsx';

function Button({ variant = 'primary', children }) {
  return (
    <button className={clsx(
      styles.button,
      styles[variant]
    )}>
      {children}
    </button>
  );
}`;

export default function Slide94({ isActive }: { isActive: boolean }) {
  const [activeApproach, setActiveApproach] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveApproach(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveApproach(prev => (prev + 1) % 5);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const approaches = [
    { 
      name: 'Tailwind CSS',
      type: 'Utility-First',
      runtime: 'None (build-time)',
      dx: '⚡⚡⚡⚡⚡',
      bundle: '~10KB',
      color: 'bg-cyan-400'
    },
    { 
      name: 'styled-components',
      type: 'CSS-in-JS',
      runtime: 'Yes (~12KB)',
      dx: '⚡⚡⚡⚡',
      bundle: '~15KB',
      color: 'bg-pink-400'
    },
    { 
      name: 'CSS Modules',
      type: 'Scoped CSS',
      runtime: 'None',
      dx: '⚡⚡⚡',
      bundle: 'Varies',
      color: 'bg-green-400'
    },
    { 
      name: 'Vanilla Extract',
      type: 'Zero-Runtime',
      runtime: 'None',
      dx: '⚡⚡⚡⚡',
      bundle: '0KB JS',
      color: 'bg-yellow-400'
    },
    { 
      name: 'Panda CSS',
      type: 'Atomic + Zero-RT',
      runtime: 'None',
      dx: '⚡⚡⚡⚡⚡',
      bundle: 'Atomic',
      color: 'bg-orange-400'
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Tailwind, CSS-in-JS, and CSS Modules"
      >
        Modern CSS: Styling Strategies
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Tailwind Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Palette className="w-4 h-4 text-cyan-400" />
            Tailwind Fundamentals
          </h4>
          <CodeBlock 
            code={tailwindBasicsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Tailwind Advanced */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Tailwind Advanced
          </h4>
          <CodeBlock 
            code={tailwindAdvancedCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* CSS-in-JS */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            CSS-in-JS Comparison
          </h4>
          <CodeBlock 
            code={cssInJsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* CSS Modules */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Grid className="w-4 h-4 text-green-400" />
            CSS Modules
          </h4>
          <CodeBlock 
            code={cssModulesCode} 
            language="css" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Comparison Table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-neon-pink-400" />
            CSS Approaches Comparison
          </h4>

          <div className="grid grid-cols-5 gap-3">
            {approaches.map((approach, i) => (
              <motion.div
                key={approach.name}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                  i === activeApproach
                    ? 'bg-white/10 border-white/50 shadow-lg'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
                onClick={() => setActiveApproach(i)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${approach.color}`} />
                  <div className="text-sm font-bold text-white">{approach.name}</div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/40">Type</span>
                    <span className="text-white/70">{approach.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Runtime</span>
                    <span className={approach.runtime === 'None' || approach.runtime === 'None (build-time)' ? 'text-matrix-green-400' : 'text-amber-400'}>
                      {approach.runtime}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/40">Bundle</span>
                    <span className="text-white/70">{approach.bundle}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/40">DX</span>
                    <span className="text-sm">{approach.dx}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Recommendations */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { 
                useCase: 'New Projects',
                recommendation: 'Tailwind CSS',
                reason: 'Best DX, great ecosystem',
                icon: '🚀'
              },
              { 
                useCase: 'Design Systems',
                recommendation: 'Vanilla Extract',
                reason: 'Type-safe, zero runtime',
                icon: '🎨'
              },
              { 
                useCase: 'Dynamic Styles',
                recommendation: 'styled-components',
                reason: 'Runtime flexibility',
                icon: '💡'
              },
              { 
                useCase: 'Legacy/Migration',
                recommendation: 'CSS Modules',
                reason: 'Familiar, safe',
                icon: '🔒'
              },
            ].map((rec, i) => (
              <motion.div
                key={rec.useCase}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{rec.icon}</span>
                  <span className="text-xs text-white/40">{rec.useCase}</span>
                </div>
                <div className="text-sm font-semibold text-violet-400">{rec.recommendation}</div>
                <div className="text-[10px] text-white/50">{rec.reason}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
