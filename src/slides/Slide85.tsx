import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Wand2, Code, Zap, Package, ArrowRight } from 'lucide-react';

const svelteCode = `<!-- Svelte: Compiler-First Approach -->
<!-- No virtual DOM - compiles to imperative DOM updates -->

<script lang="ts">
  // Reactive by default - just use let
  let count = 0;
  
  // Reactive declarations (derived state)
  $: doubled = count * 2;
  $: quadrupled = doubled * 2;
  
  // Reactive statements (side effects)
  $: if (count > 10) {
    console.log('Count is high!');
    alert(\`Count is \${count}\`);
  }
  
  // Reactive with complex expressions
  $: {
    console.log(\`Count: \${count}\`);
    console.log(\`Doubled: \${doubled}\`);
  }
  
  function increment() {
    count += 1; // Direct mutation triggers update!
  }
</script>

<button on:click={increment}>
  Clicks: {count}
</button>
<p>Doubled: {doubled}</p>
<p>Quadrupled: {quadrupled}</p>

<style>
  /* Scoped CSS by default */
  button {
    background: #ff3e00;
  }
</style>`;

const compiledCode = `// What Svelte compiles to:
// No runtime library - just efficient DOM operations

function create_fragment(ctx) {
  let button;
  let t0;
  let t1;
  let p0;
  let t2;
  let t3;

  return {
    c() {
      // create
      button = element("button");
      t0 = text("Clicks: ");
      t1 = text(/*count*/ ctx[0]);
      p0 = element("p");
      t2 = text("Doubled: ");
      t3 = text(/*doubled*/ ctx[1]);
    },
    m(target, anchor) {
      // mount
      insert(target, button, anchor);
      append(button, t0);
      append(button, t1);
      insert(target, p0, anchor);
      append(p0, t2);
      append(p0, t3);
    },
    p(ctx, [dirty]) {
      // update (only what changed!)
      if (dirty & /*count*/ 1) {
        set_data(t1, /*count*/ ctx[0]);
      }
      if (dirty & /*doubled*/ 2) {
        set_data(t3, /*doubled*/ ctx[1]);
      }
    },
    d(detaching) {
      // destroy
      if (detaching) detach(button);
      if (detaching) detach(p0);
    }
  };
}`;

const svelte5Code = `<!-- Svelte 5: Runes (New Reactivity) -->
<script lang="ts">
  // $state rune - reactive state
  let count = $state(0);
  
  // $derived rune - computed values
  let doubled = $derived(count * 2);
  
  // $derived.by for complex derivations
  let stats = $derived.by(() => {
    return {
      count,
      doubled,
      isEven: count % 2 === 0
    };
  });
  
  // $effect rune - side effects
  $effect(() => {
    console.log(\`Count changed to \${count}\`);
    
    // Cleanup function (like useEffect)
    return () => {
      console.log('Cleanup');
    };
  });
  
  // $props rune - component props
  let { name, onUpdate } = $props<{
    name: string;
    onUpdate: (n: number) => void;
  }>();
  
  // $bindable rune - two-way binding
  let { value = $bindable() } = $props();
</script>

<button onclick={() => count++}>
  {count} × 2 = {doubled}
</button>`;

const bundleSizes = [
  { framework: 'Svelte', size: 1.6, runtime: 0 },
  { framework: 'Solid', size: 2.8, runtime: 2.8 },
  { framework: 'Vue 3', size: 16, runtime: 16 },
  { framework: 'React', size: 42, runtime: 42 },
];

export default function Slide85({ isActive }: { isActive: boolean }) {
  const [compileStep, setCompileStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setCompileStep(0);
      return;
    }

    const interval = setInterval(() => {
      setCompileStep(prev => (prev + 1) % 4);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const compileSteps = [
    { label: 'Source', icon: Code, color: 'text-orange-400' },
    { label: 'Parse', icon: Wand2, color: 'text-purple-400' },
    { label: 'Analyze', icon: Zap, color: 'text-amber-400' },
    { label: 'Generate', icon: Package, color: 'text-matrix-green-400' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Compile-Time Reactivity & Runes"
      >
        Svelte: The Compiler Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Svelte Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-orange-400" />
            Svelte Reactivity
          </h4>
          <CodeBlock 
            code={svelteCode} 
            language="svelte" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Compiled Output */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-matrix-green-400" />
            Compiled Output
          </h4>
          <CodeBlock 
            code={compiledCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Svelte 5 Runes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-purple-400" />
            Svelte 5 Runes
          </h4>
          <CodeBlock 
            code={svelte5Code} 
            language="svelte" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Compilation Pipeline */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Package className="w-4 h-4 text-neon-pink-400" />
            Svelte Compilation Pipeline
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compile steps */}
            <div className="flex items-center justify-between">
              {compileSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.div
                    key={step.label}
                    className="flex-1 relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex flex-col items-center">
                      <motion.div
                        className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center transition-all ${
                          i === compileStep
                            ? `bg-white/20 border-current ${step.color} shadow-lg`
                            : i < compileStep
                            ? 'bg-matrix-green-500/20 border-matrix-green-400/50 text-matrix-green-400'
                            : 'bg-white/5 border-white/20 text-white/40'
                        }`}
                        animate={{ scale: i === compileStep ? 1.1 : 1 }}
                      >
                        <Icon className="w-6 h-6" />
                      </motion.div>
                      <span className={`mt-2 text-xs font-semibold ${
                        i === compileStep ? step.color : 'text-white/50'
                      }`}>
                        {step.label}
                      </span>
                    </div>
                    
                    {i < compileSteps.length - 1 && (
                      <motion.div
                        className="absolute top-7 right-0 translate-x-1/2"
                        animate={{
                          x: i < compileStep ? [0, 5, 0] : 0,
                          opacity: i < compileStep ? 1 : 0.3,
                        }}
                        transition={{ duration: 0.5, repeat: i < compileStep ? Infinity : 0 }}
                      >
                        <ArrowRight className="w-5 h-5 text-white/30" />
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </div>

            {/* Bundle size comparison */}
            <div className="space-y-2">
              <div className="text-xs text-white/50 mb-2">Bundle Size Comparison (min+gzip)</div>
              {bundleSizes.map((fw, i) => (
                <motion.div
                  key={fw.framework}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <span className={`w-16 text-sm font-semibold ${
                    fw.framework === 'Svelte' ? 'text-orange-400' : 'text-white/70'
                  }`}>
                    {fw.framework}
                  </span>
                  <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        fw.framework === 'Svelte' ? 'bg-orange-400' :
                        fw.framework === 'Solid' ? 'bg-blue-400' :
                        fw.framework === 'Vue 3' ? 'bg-green-400' : 'bg-cyan-400'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(fw.size / 42) * 100}%` }}
                      transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                    />
                  </div>
                  <span className="w-12 text-xs text-white/50">{fw.size}KB</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key advantages */}
          <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'No Virtual DOM', desc: 'Direct DOM updates', icon: '⚡' },
              { label: 'Tiny Runtime', desc: '~1.6KB min+gzip', icon: '📦' },
              { label: 'Built-in Transitions', desc: 'CSS + JS animations', icon: '🎨' },
            ].map((adv, i) => (
              <motion.div
                key={adv.label}
                className="text-center p-3 rounded-lg bg-orange-500/10 border border-orange-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="text-2xl mb-1">{adv.icon}</div>
                <div className="text-sm font-semibold text-orange-400">{adv.label}</div>
                <div className="text-xs text-white/50">{adv.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
