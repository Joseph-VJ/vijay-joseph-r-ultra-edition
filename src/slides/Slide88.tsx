import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Compass, Code, Eye, Repeat, ArrowRight, Zap } from 'lucide-react';

const vueReactivityCode = `// Vue 3: Composition API Reactivity
import { ref, reactive, computed, watch, watchEffect } from 'vue';

export default {
  setup() {
    // ref - single values (unwrap with .value)
    const count = ref(0);
    const name = ref('Vue');
    
    // reactive - objects (no .value needed)
    const state = reactive({
      items: [],
      loading: false,
      user: { name: 'Vijay', role: 'admin' }
    });
    
    // computed - cached derivations
    const doubled = computed(() => count.value * 2);
    const message = computed({
      get: () => \`\${name.value}: \${doubled.value}\`,
      set: (val) => { name.value = val; }
    });
    
    // watch - explicit dependency tracking
    watch(count, (newVal, oldVal) => {
      console.log(\`Count: \${oldVal} → \${newVal}\`);
    }, { immediate: true, deep: false });
    
    // watchEffect - auto-track dependencies
    watchEffect(() => {
      console.log(\`Name is \${name.value}\`);
      // Dependencies tracked automatically!
    });
    
    return { count, name, state, doubled, message };
  }
};`;

const vueProxyCode = `// Vue 3 Proxy-Based Reactivity System
// How reactive() works under the hood:

const reactiveHandler = {
  get(target, key, receiver) {
    // Track dependency
    track(target, key);
    
    const result = Reflect.get(target, key, receiver);
    
    // Deep reactivity: wrap nested objects
    if (isObject(result)) {
      return reactive(result);
    }
    return result;
  },
  
  set(target, key, value, receiver) {
    const oldValue = target[key];
    const result = Reflect.set(target, key, value, receiver);
    
    // Trigger effects only if value changed
    if (hasChanged(value, oldValue)) {
      trigger(target, key);
    }
    return result;
  },
  
  deleteProperty(target, key) {
    const result = Reflect.deleteProperty(target, key);
    trigger(target, key);
    return result;
  }
};

// WeakMap: target → Map<key, Set<effect>>
const targetMap = new WeakMap();

function reactive<T extends object>(target: T): T {
  return new Proxy(target, reactiveHandler);
}`;

const vueVsReactCode = `<!-- Vue 3 Template Syntax -->
<template>
  <!-- Two-way binding (v-model) -->
  <input v-model="searchQuery" />
  
  <!-- Conditional rendering -->
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">{{ error }}</div>
  <div v-else>
    <!-- List rendering with key -->
    <TransitionGroup name="list">
      <div 
        v-for="item in filteredItems" 
        :key="item.id"
        :class="{ active: item.selected }"
        @click="selectItem(item)"
      >
        {{ item.name }}
      </div>
    </TransitionGroup>
  </div>
  
  <!-- Slots (like React children) -->
  <Card>
    <template #header>Title</template>
    <template #default>Content</template>
    <template #footer>
      <Button @click="save">Save</Button>
    </template>
  </Card>
</template>

<script setup lang="ts">
// <script setup> - Composition API sugar
import { ref, computed } from 'vue';

const searchQuery = ref('');
const items = ref([...]);

const filteredItems = computed(() =>
  items.value.filter(i => 
    i.name.includes(searchQuery.value)
  )
);
</script>`;

export default function Slide88({ isActive }: { isActive: boolean }) {
  const [proxyStep, setProxyStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setProxyStep(0);
      return;
    }

    const interval = setInterval(() => {
      setProxyStep(prev => (prev + 1) % 4);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const proxySteps = [
    { action: 'GET', desc: 'Access property', color: 'text-blue-400' },
    { action: 'TRACK', desc: 'Record dependency', color: 'text-purple-400' },
    { action: 'SET', desc: 'Modify property', color: 'text-amber-400' },
    { action: 'TRIGGER', desc: 'Update effects', color: 'text-matrix-green-400' },
  ];

  const comparisons = [
    { feature: 'State Definition', vue: 'ref() / reactive()', react: 'useState()', winner: 'tie' },
    { feature: 'Derived State', vue: 'computed()', react: 'useMemo()', winner: 'vue' },
    { feature: 'Side Effects', vue: 'watchEffect()', react: 'useEffect()', winner: 'vue' },
    { feature: 'Two-way Binding', vue: 'v-model', react: 'value + onChange', winner: 'vue' },
    { feature: 'Template Syntax', vue: 'Directives', react: 'JSX', winner: 'tie' },
    { feature: 'SSR', vue: 'Nuxt', react: 'Next.js', winner: 'tie' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Proxy-Based Reactivity & Composition API"
      >
        Vue 3: Progressive Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Composition API */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Compass className="w-4 h-4 text-green-400" />
            Composition API
          </h4>
          <CodeBlock 
            code={vueReactivityCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Proxy System */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" />
            Proxy Reactivity
          </h4>
          <CodeBlock 
            code={vueProxyCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Template Syntax */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-amber-400" />
            Template + Script Setup
          </h4>
          <CodeBlock 
            code={vueVsReactCode} 
            language="vue" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Reactivity Flow & Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Repeat className="w-4 h-4 text-neon-pink-400" />
            Vue Reactivity Cycle
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Proxy flow animation */}
            <div className="flex items-center justify-center">
              <div className="relative w-72 h-72">
                {/* Central Proxy */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-xl bg-green-500/20 border-2 border-green-400 flex items-center justify-center"
                  animate={{
                    boxShadow: ['0 0 20px rgba(16, 185, 129, 0.3)', '0 0 40px rgba(16, 185, 129, 0.6)', '0 0 20px rgba(16, 185, 129, 0.3)'],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-400">Proxy</div>
                    <div className="text-xs text-white/50">Intercepts</div>
                  </div>
                </motion.div>

                {/* Surrounding steps */}
                {proxySteps.map((step, i) => {
                  const angle = (i * 90 - 45) * (Math.PI / 180);
                  const radius = 110;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = i === proxyStep;

                  return (
                    <motion.div
                      key={step.action}
                      className={`absolute w-20 h-16 -translate-x-1/2 -translate-y-1/2 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                        isActive 
                          ? `bg-white/20 border-current ${step.color} shadow-lg` 
                          : 'bg-white/5 border-white/20'
                      }`}
                      style={{
                        left: `calc(50% + ${x}px)`,
                        top: `calc(50% + ${y}px)`,
                      }}
                      animate={{
                        scale: isActive ? 1.15 : 1,
                      }}
                    >
                      <div className={`text-xs font-bold ${isActive ? step.color : 'text-white/50'}`}>
                        {step.action}
                      </div>
                      <div className="text-[10px] text-white/40">{step.desc}</div>
                    </motion.div>
                  );
                })}

                {/* Connecting arrows */}
                {proxySteps.map((step, i) => {
                  const angle = (i * 90 - 45) * (Math.PI / 180);
                  const innerR = 50;
                  const outerR = 80;
                  const isActive = i === proxyStep;

                  return (
                    <motion.div
                      key={`arrow-${i}`}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        transform: `rotate(${i * 90 - 45}deg)`,
                      }}
                    >
                      <motion.div
                        className={`w-6 h-0.5 ${isActive ? 'bg-matrix-green-400' : 'bg-white/20'}`}
                        style={{ marginLeft: innerR }}
                        animate={{
                          scaleX: isActive ? [1, 1.2, 1] : 1,
                        }}
                        transition={{ duration: 0.5 }}
                      />
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Vue vs React comparison */}
            <div className="space-y-2">
              <div className="text-xs text-white/50 mb-2 flex items-center gap-2">
                <Zap className="w-3 h-3" />
                Vue 3 vs React Comparison
              </div>
              <div className="grid grid-cols-3 gap-1 text-xs font-semibold text-white/70 pb-1 border-b border-white/10">
                <div>Feature</div>
                <div className="text-center text-green-400">Vue 3</div>
                <div className="text-center text-cyan-400">React</div>
              </div>
              {comparisons.map((item, i) => (
                <motion.div
                  key={item.feature}
                  className="grid grid-cols-3 gap-1 text-xs py-1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.08 }}
                >
                  <div className="text-white/60">{item.feature}</div>
                  <div className={`text-center font-mono ${
                    item.winner === 'vue' ? 'text-green-400 font-semibold' : 'text-green-400/70'
                  }`}>
                    {item.vue}
                  </div>
                  <div className={`text-center font-mono ${
                    item.winner === 'react' ? 'text-cyan-400 font-semibold' : 'text-cyan-400/70'
                  }`}>
                    {item.react}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Vue advantages */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Automatic Tracking', desc: 'No deps array', icon: '🎯' },
              { label: 'Deep Reactivity', desc: 'Nested objects', icon: '🔄' },
              { label: 'SFC Support', desc: 'Template + Script + Style', icon: '📄' },
              { label: 'Built-in Transitions', desc: 'TransitionGroup', icon: '✨' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-green-500/10 border border-green-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-green-400">{item.label}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
