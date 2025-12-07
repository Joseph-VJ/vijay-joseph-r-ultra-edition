import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Eye, Zap, RefreshCw, Layers, ArrowRight } from 'lucide-react';

const reactivityCode = `// Vue 3 Reactivity System
// Based on ES6 Proxy (not Object.defineProperty)

function reactive<T extends object>(target: T): T {
  const handler: ProxyHandler<T> = {
    get(target, key, receiver) {
      // Track dependency
      track(target, key);
      
      const result = Reflect.get(target, key, receiver);
      
      // Deep reactivity - wrap nested objects
      if (isObject(result)) {
        return reactive(result);
      }
      
      return result;
    },
    
    set(target, key, value, receiver) {
      const oldValue = target[key];
      const result = Reflect.set(target, key, value, receiver);
      
      // Trigger updates if value changed
      if (hasChanged(value, oldValue)) {
        trigger(target, key);
      }
      
      return result;
    }
  };
  
  return new Proxy(target, handler);
}

// Ref for primitives
function ref<T>(value: T): Ref<T> {
  return {
    get value() {
      track(this, 'value');
      return value;
    },
    set value(newVal) {
      if (hasChanged(newVal, value)) {
        value = newVal;
        trigger(this, 'value');
      }
    }
  };
}`;

const effectSystemCode = `// Vue Effect System
let activeEffect: ReactiveEffect | null = null;
const targetMap = new WeakMap<object, Map<string, Set<ReactiveEffect>>>();

function track(target: object, key: string | symbol) {
  if (!activeEffect) return;
  
  let depsMap = targetMap.get(target);
  if (!depsMap) {
    targetMap.set(target, (depsMap = new Map()));
  }
  
  let dep = depsMap.get(key as string);
  if (!dep) {
    depsMap.set(key as string, (dep = new Set()));
  }
  
  // Add effect to this property's dependencies
  dep.add(activeEffect);
  activeEffect.deps.push(dep);
}

function trigger(target: object, key: string | symbol) {
  const depsMap = targetMap.get(target);
  if (!depsMap) return;
  
  const dep = depsMap.get(key as string);
  if (!dep) return;
  
  // Run all effects that depend on this property
  const effectsToRun = new Set<ReactiveEffect>();
  
  dep.forEach(effect => {
    // Avoid infinite loops
    if (effect !== activeEffect) {
      effectsToRun.add(effect);
    }
  });
  
  effectsToRun.forEach(effect => {
    if (effect.scheduler) {
      effect.scheduler();
    } else {
      effect.run();
    }
  });
}`;

const compositionCode = `// Vue 3 Composition API
import { ref, reactive, computed, watch, onMounted } from 'vue';

// Composable function (like custom hooks)
function useCounter(initialValue = 0) {
  const count = ref(initialValue);
  
  const double = computed(() => count.value * 2);
  
  function increment() {
    count.value++;
  }
  
  function decrement() {
    count.value--;
  }
  
  // Watch for changes
  watch(count, (newVal, oldVal) => {
    console.log(\`Count changed: \${oldVal} → \${newVal}\`);
  });
  
  return { count, double, increment, decrement };
}

// Usage in component
export default defineComponent({
  setup() {
    const { count, double, increment } = useCounter(10);
    
    const user = reactive({
      name: 'Vue Dev',
      settings: { theme: 'dark' }
    });
    
    onMounted(() => {
      console.log('Component mounted');
    });
    
    // Template has access to returned values
    return { count, double, increment, user };
  }
});

// <script setup> - Simpler syntax
<script setup lang="ts">
const { count, increment } = useCounter(0);
const name = ref('Vue Dev');
</script>`;

interface DepNode {
  name: string;
  effects: string[];
}

const deps: DepNode[] = [
  { name: 'user.name', effects: ['render', 'watchName'] },
  { name: 'user.age', effects: ['render', 'computedIsAdult'] },
  { name: 'count', effects: ['render', 'watchCount', 'computedDouble'] },
];

export default function Slide84({ isActive }: { isActive: boolean }) {
  const [trackedDep, setTrackedDep] = useState<number | null>(null);
  const [triggeredEffects, setTriggeredEffects] = useState<string[]>([]);

  useEffect(() => {
    if (!isActive) {
      setTrackedDep(null);
      setTriggeredEffects([]);
      return;
    }

    let depIndex = 0;
    const interval = setInterval(() => {
      setTrackedDep(depIndex);
      setTriggeredEffects(deps[depIndex].effects);
      depIndex = (depIndex + 1) % deps.length;
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Proxy-Based Reactivity & Composition API"
      >
        Vue 3 Internals
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Reactivity */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-green-400" />
            Proxy Reactivity
          </h4>
          <CodeBlock 
            code={reactivityCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Effect System */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-matrix-green-400" />
            Effect System
          </h4>
          <CodeBlock 
            code={effectSystemCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Composition API */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Composition API
          </h4>
          <CodeBlock 
            code={compositionCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Dependency Tracking Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-neon-pink-400" />
            Dependency Tracking: track() → trigger()
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {deps.map((dep, i) => (
              <motion.div
                key={dep.name}
                className={`p-4 rounded-lg border transition-all ${
                  i === trackedDep
                    ? 'bg-green-500/20 border-green-400 shadow-lg shadow-green-400/20'
                    : 'bg-white/5 border-white/10'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-sm font-mono font-semibold mb-2 text-green-400">
                  {dep.name}
                </div>

                <div className="text-xs text-white/50 mb-2">Subscribed effects:</div>
                
                <div className="space-y-1">
                  {dep.effects.map((effect, j) => (
                    <motion.div
                      key={effect}
                      className={`flex items-center gap-2 p-1.5 rounded transition-all ${
                        i === trackedDep && triggeredEffects.includes(effect)
                          ? 'bg-amber-500/20 text-amber-400'
                          : 'bg-white/5 text-white/60'
                      }`}
                      animate={{
                        x: i === trackedDep ? [0, 5, 0] : 0,
                      }}
                      transition={{ delay: j * 0.1 }}
                    >
                      <Zap className={`w-3 h-3 ${
                        i === trackedDep ? 'text-amber-400' : 'text-white/30'
                      }`} />
                      <span className="text-xs font-mono">{effect}()</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Vue vs React comparison */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-400/30">
              <div className="text-sm font-semibold text-green-400 mb-2">Vue 3 Reactivity</div>
              <ul className="text-xs text-white/60 space-y-1">
                <li>✓ Automatic dependency tracking</li>
                <li>✓ Fine-grained updates (per property)</li>
                <li>✓ No manual dependency arrays</li>
                <li>✓ Deep reactivity by default</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-400/30">
              <div className="text-sm font-semibold text-cyan-400 mb-2">React Hooks</div>
              <ul className="text-xs text-white/60 space-y-1">
                <li>• Manual dependency arrays</li>
                <li>• Component-level re-renders</li>
                <li>• Immutable state updates</li>
                <li>• More explicit control</li>
              </ul>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
