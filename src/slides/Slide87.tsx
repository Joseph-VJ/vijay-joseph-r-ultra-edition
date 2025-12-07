import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Sparkles, Code, Zap, Box, Eye, Download } from 'lucide-react';

const qwikComponentCode = `// Qwik: Resumability - Zero JS on Load
import { component$, useSignal, $ } from '@builder.io/qwik';

// component$ - lazy loaded by default
export const Counter = component$(() => {
  // useSignal - fine-grained reactivity
  const count = useSignal(0);
  
  // $() - creates a QRL (lazy-loadable closure)
  const increment = $(() => {
    count.value++;
    console.log('Incremented!');
  });
  
  // onClick$ - handler loaded ONLY when clicked
  return (
    <button onClick$={increment}>
      Count: {count.value}
    </button>
  );
});

// Comparison: React loads ALL JS upfront
// Qwik: Only loads handler code when needed!

// Server-side: Serializes state + listeners
// Client-side: Resumes from serialized state
// Result: Instant interactivity, tiny initial JS`;

const qwikLazyCode = `// Qwik: Automatic Code Splitting
import { 
  component$, 
  useVisibleTask$,
  useTask$,
  useResource$
} from '@builder.io/qwik';

export const Dashboard = component$(() => {
  // useTask$ - runs on server, then reactive
  useTask$(({ track }) => {
    track(() => someSignal.value);
    // Runs when signal changes
  });
  
  // useVisibleTask$ - runs ONLY in browser
  useVisibleTask$(({ cleanup }) => {
    const timer = setInterval(() => {
      console.log('Visible!');
    }, 1000);
    
    cleanup(() => clearInterval(timer));
  });
  
  // useResource$ - async data with streaming
  const user = useResource$(async ({ track }) => {
    track(() => userId.value);
    
    const res = await fetch(\`/api/user/\${userId.value}\`);
    return res.json();
  });
  
  return (
    <Resource
      value={user}
      onPending={() => <Loading />}
      onResolved={(user) => <Profile user={user} />}
      onRejected={(error) => <Error error={error} />}
    />
  );
});`;

const qwikSerializationCode = `<!-- Qwik HTML Output (Server) -->
<button 
  on:click="chunk-abc.js#Counter_click[0]"
  q:id="123"
>
  Count: <span q:id="124">0</span>
</button>

<!-- State serialized in HTML -->
<script type="qwik/json">
{
  "refs": {"123": "Counter", "124": "count"},
  "objs": [0],
  "subs": [["124", "123", "count"]]
}
</script>

<!-- Resume script (tiny ~1KB) -->
<script>
  // Qwikloader: listens for events
  // Loads handlers on-demand
  // Resumes component state from JSON
</script>

<!-- Traditional SPA: 100KB+ JS blocks rendering -->
<!-- Qwik: <1KB, loads rest progressively -->`;

const hydrationComparison = [
  { 
    framework: 'React', 
    strategy: 'Full Hydration',
    initialJS: '100KB+',
    tti: '3-5s',
    icon: '🔄'
  },
  { 
    framework: 'Next.js', 
    strategy: 'Partial Hydration',
    initialJS: '80KB+',
    tti: '2-4s',
    icon: '⚡'
  },
  { 
    framework: 'Astro', 
    strategy: 'Island Hydration',
    initialJS: '10-50KB',
    tti: '1-2s',
    icon: '🏝️'
  },
  { 
    framework: 'Qwik', 
    strategy: 'Resumability',
    initialJS: '<1KB',
    tti: '0.1s',
    icon: '🚀'
  },
];

export default function Slide87({ isActive }: { isActive: boolean }) {
  const [loadStep, setLoadStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setLoadStep(0);
      return;
    }

    const interval = setInterval(() => {
      setLoadStep(prev => (prev + 1) % 5);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const loadSteps = [
    { label: 'HTML', desc: 'Rendered', color: 'bg-green-400' },
    { label: 'State', desc: 'Serialized', color: 'bg-blue-400' },
    { label: 'Visible', desc: 'Interactive', color: 'bg-purple-400' },
    { label: 'Click', desc: 'Load handler', color: 'bg-amber-400' },
    { label: 'Execute', desc: 'Run code', color: 'bg-cyan-400' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Zero Hydration, Instant Interactivity"
      >
        Qwik: Resumability Revolution
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Qwik Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            Resumable Components
          </h4>
          <CodeBlock 
            code={qwikComponentCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Lazy Loading */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Download className="w-4 h-4 text-amber-400" />
            Progressive Loading
          </h4>
          <CodeBlock 
            code={qwikLazyCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Serialization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" />
            HTML Serialization
          </h4>
          <CodeBlock 
            code={qwikSerializationCode} 
            language="html" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Resumability Timeline */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Qwik Loading Timeline
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Loading timeline */}
            <div className="space-y-4">
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/20" />
                {loadSteps.map((step, i) => (
                  <motion.div
                    key={step.label}
                    className="relative flex items-center gap-4 py-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <motion.div
                      className={`w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all ${
                        i <= loadStep 
                          ? `${step.color} shadow-lg` 
                          : 'bg-white/10 border border-white/20'
                      }`}
                      animate={{
                        scale: i === loadStep ? 1.2 : 1,
                      }}
                    >
                      <span className={`text-xs font-bold ${
                        i <= loadStep ? 'text-black' : 'text-white/50'
                      }`}>
                        {i + 1}
                      </span>
                    </motion.div>
                    <div className="flex-1">
                      <div className={`text-sm font-semibold ${
                        i <= loadStep ? 'text-white' : 'text-white/50'
                      }`}>
                        {step.label}
                      </div>
                      <div className="text-xs text-white/40">{step.desc}</div>
                    </div>
                    {i <= loadStep && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="text-matrix-green-400"
                      >
                        ✓
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hydration comparison */}
            <div className="space-y-3">
              <div className="text-xs text-white/50 mb-2 flex items-center gap-2">
                <Eye className="w-3 h-3" />
                Hydration Strategies Compared
              </div>
              {hydrationComparison.map((fw, i) => (
                <motion.div
                  key={fw.framework}
                  className={`p-3 rounded-lg border ${
                    fw.framework === 'Qwik'
                      ? 'bg-purple-500/20 border-purple-400/50'
                      : 'bg-white/5 border-white/10'
                  }`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{fw.icon}</span>
                      <div>
                        <div className={`text-sm font-semibold ${
                          fw.framework === 'Qwik' ? 'text-purple-400' : 'text-white/70'
                        }`}>
                          {fw.framework}
                        </div>
                        <div className="text-xs text-white/40">{fw.strategy}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-mono ${
                        fw.framework === 'Qwik' ? 'text-matrix-green-400' : 'text-white/60'
                      }`}>
                        {fw.initialJS}
                      </div>
                      <div className="text-xs text-white/40">TTI: {fw.tti}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key concepts */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Serialize All', desc: 'State + Listeners in HTML', icon: '📦' },
              { label: 'Lazy Everything', desc: 'Load on interaction', icon: '💤' },
              { label: 'No Replay', desc: 'Skip hydration entirely', icon: '⏭️' },
              { label: 'Fine-Grained', desc: 'Chunk per handler', icon: '🔬' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-purple-400">{item.label}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
