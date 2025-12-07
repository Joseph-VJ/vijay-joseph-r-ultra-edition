import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Target, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';

const thisExamples = `// 1. Global context
console.log(this);  // Window (browser) or global (Node)

// 2. Object method
const obj = {
  name: "Object",
  greet() {
    console.log(this.name);  // "Object"
  }
};

// 3. Arrow function (lexical this)
const obj2 = {
  name: "Arrow",
  greet: () => {
    console.log(this.name);  // undefined! (inherits from parent)
  }
};

// 4. Event handler
button.addEventListener('click', function() {
  console.log(this);  // the button element
});

// 5. Event handler with arrow
button.addEventListener('click', () => {
  console.log(this);  // Window! (lexical binding)
});`;

const bindCallApply = `// Explicit binding with call, apply, bind

function introduce(greeting, punctuation) {
  console.log(\`\${greeting}, I'm \${this.name}\${punctuation}\`);
}

const person = { name: "Vijay" };

// call: comma-separated args
introduce.call(person, "Hello", "!");
// "Hello, I'm Vijay!"

// apply: array of args  
introduce.apply(person, ["Hi", "."]);
// "Hi, I'm Vijay."

// bind: returns new function with bound this
const boundIntro = introduce.bind(person);
boundIntro("Hey", "?");
// "Hey, I'm Vijay?"

// Bind with partial application
const sayHi = introduce.bind(person, "Hi");
sayHi("!!!");
// "Hi, I'm Vijay!!!"`;

const rules = [
  {
    rule: 'Default Binding',
    when: 'Standalone function call',
    this: 'global / undefined (strict)',
    example: 'fn()',
    color: '#6b7280',
  },
  {
    rule: 'Implicit Binding',
    when: 'Method call with dot',
    this: 'Object before the dot',
    example: 'obj.fn()',
    color: '#8b5cf6',
  },
  {
    rule: 'Explicit Binding',
    when: 'call/apply/bind',
    this: 'First argument',
    example: 'fn.call(obj)',
    color: '#10b981',
  },
  {
    rule: 'new Binding',
    when: 'Constructor call',
    this: 'Newly created object',
    example: 'new Fn()',
    color: '#f59e0b',
  },
  {
    rule: 'Arrow Function',
    when: 'Lexical scope',
    this: 'Enclosing scope this',
    example: '() => {}',
    color: '#ec4899',
  },
];

export default function Slide34({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The most confusing keyword in JavaScript"
      >
        Understanding "this" Keyword
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* this examples */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Target className="w-4 h-4 text-cyber-violet-400" />
            How "this" Changes
          </h4>
          <CodeBlock code={thisExamples} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* call/apply/bind */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-matrix-green-400" />
            call() / apply() / bind()
          </h4>
          <CodeBlock code={bindCallApply} language="javascript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Rules table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4">The 5 Rules (in priority order)</h4>
          
          <div className="grid grid-cols-5 gap-2 text-xs">
            <div className="font-semibold text-white/60">Rule</div>
            <div className="font-semibold text-white/60">When</div>
            <div className="font-semibold text-white/60">"this" equals</div>
            <div className="font-semibold text-white/60">Example</div>
            <div className="font-semibold text-white/60">Priority</div>
            
            {rules.map((r, i) => (
              <>
                <div className="py-2 font-medium" style={{ color: r.color }}>{r.rule}</div>
                <div className="py-2 text-white/70">{r.when}</div>
                <div className="py-2 text-white/80">{r.this}</div>
                <div className="py-2 font-mono text-white/60">{r.example}</div>
                <div className="py-2 text-center">
                  {5 - i === 1 && '⭐ Highest'}
                  {5 - i === 2 && '⭐⭐'}
                  {5 - i === 3 && '⭐⭐⭐'}
                  {5 - i === 4 && '⭐⭐⭐⭐'}
                  {5 - i === 5 && 'Lowest'}
                </div>
              </>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Common mistakes */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <GlassCard className="p-3">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-400">Common Mistake</p>
                <pre className="text-[10px] mt-1 text-white/70 font-mono">
{`const obj = {
  name: "Test",
  getName: function() {
    setTimeout(function() {
      console.log(this.name); // undefined!
    }, 100);
  }
};`}
                </pre>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <GlassCard className="p-3">
            <div className="flex items-start gap-2">
              <CheckCircle className="w-5 h-5 text-matrix-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-matrix-green-400">Fixed with Arrow</p>
                <pre className="text-[10px] mt-1 text-white/70 font-mono">
{`const obj = {
  name: "Test",
  getName: function() {
    setTimeout(() => {
      console.log(this.name); // "Test" ✓
    }, 100);
  }
};`}
                </pre>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
