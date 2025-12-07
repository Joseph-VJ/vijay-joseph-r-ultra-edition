import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Sparkles, Code2, Wrench, Layers } from 'lucide-react';

const decoratorCode = `// Stage 3 Decorators (TC39)
function logged(value, context) {
  if (context.kind === "method") {
    return function (...args) {
      console.log(\`Calling \${context.name}\`);
      return value.apply(this, args);
    };
  }
}

function bound(value, context) {
  if (context.kind === "method") {
    context.addInitializer(function () {
      this[context.name] = this[context.name].bind(this);
    });
  }
  return value;
}

class Calculator {
  value = 0;

  @logged
  @bound
  add(n) {
    this.value += n;
    return this;
  }

  @logged
  multiply(n) {
    this.value *= n;
    return this;
  }
}`;

const legacyDecoratorCode = `// Legacy TS Decorators (experimentalDecorators)
function Component(options: ComponentOptions) {
  return function(target: Function) {
    target.prototype.options = options;
    return target;
  };
}

function Prop() {
  return function(target: any, key: string) {
    // Property decorator logic
    Object.defineProperty(target, key, {
      writable: true,
      configurable: true
    });
  };
}

@Component({ selector: 'app-root' })
class AppComponent {
  @Prop() title: string = '';
  @Prop() count: number = 0;
}`;

const decoratorTypes = [
  {
    type: 'Class',
    target: 'Class constructor',
    example: '@Component',
    color: '#8b5cf6',
  },
  {
    type: 'Method',
    target: 'Method definition',
    example: '@logged',
    color: '#10b981',
  },
  {
    type: 'Accessor',
    target: 'get/set',
    example: '@cached',
    color: '#f59e0b',
  },
  {
    type: 'Field',
    target: 'Class field',
    example: '@observable',
    color: '#ec4899',
  },
];

export default function Slide41({ isActive }: { isActive: boolean }) {
  const [showLegacy, setShowLegacy] = useState(false);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Metaprogramming with Decorators"
      >
        JavaScript Decorators (Stage 3)
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Modern decorators */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyber-violet-400" />
              Stage 3 Decorators
            </h4>
            <span className="text-xs px-2 py-1 rounded bg-matrix-green-500/20 text-matrix-green-400">
              Standard
            </span>
          </div>
          <CodeBlock 
            code={decoratorCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Legacy decorators */}
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-400" />
              Legacy TS Decorators
            </h4>
            <span className="text-xs px-2 py-1 rounded bg-amber-500/20 text-amber-400">
              Experimental
            </span>
          </div>
          <CodeBlock 
            code={legacyDecoratorCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Decorator types */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Decorator Types
          </h4>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {decoratorTypes.map((dec, i) => (
              <motion.div
                key={dec.type}
                className="p-4 rounded-lg border text-center"
                style={{
                  borderColor: `${dec.color}40`,
                  backgroundColor: `${dec.color}10`,
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div 
                  className="text-lg font-bold mb-1"
                  style={{ color: dec.color }}
                >
                  {dec.type}
                </div>
                <div className="text-xs text-white/60 mb-2">{dec.target}</div>
                <code className="text-xs bg-black/30 px-2 py-1 rounded font-mono">
                  {dec.example}
                </code>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Key differences */}
      <motion.div
        className="mt-4 grid grid-cols-2 gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold text-matrix-green-400 mb-2">
            ✓ Stage 3 (Standard)
          </h5>
          <ul className="space-y-1 text-xs text-white/70">
            <li>• New context object with metadata</li>
            <li>• Works with static and private fields</li>
            <li>• addInitializer for setup logic</li>
            <li>• No reflect-metadata needed</li>
            <li>• Browser-native (soon)</li>
          </ul>
        </GlassCard>

        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold text-amber-400 mb-2">
            ⚠ Legacy TS (Experimental)
          </h5>
          <ul className="space-y-1 text-xs text-white/70">
            <li>• experimentalDecorators flag needed</li>
            <li>• reflect-metadata for runtime info</li>
            <li>• Used by Angular, NestJS</li>
            <li>• Different API than Stage 3</li>
            <li>• Will be deprecated eventually</li>
          </ul>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
