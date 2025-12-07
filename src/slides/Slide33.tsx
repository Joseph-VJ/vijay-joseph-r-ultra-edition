import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Link, ArrowDown, Box, Layers } from 'lucide-react';

const prototypeCode = `// Every object has a [[Prototype]]
const animal = {
  alive: true,
  speak() {
    console.log("Some sound");
  }
};

const dog = {
  breed: "Labrador",
  bark() {
    console.log("Woof!");
  }
};

// Set prototype chain
Object.setPrototypeOf(dog, animal);

dog.bark();   // "Woof!" (own property)
dog.speak();  // "Some sound" (from prototype)
dog.alive;    // true (from prototype)

// Prototype chain lookup:
// dog → animal → Object.prototype → null`;

const classCode = `// ES6 Classes are syntactic sugar over prototypes
class Animal {
  constructor(name) {
    this.name = name;
  }
  
  speak() {
    console.log(\`\${this.name} makes a sound\`);
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);  // Call parent constructor
    this.breed = breed;
  }
  
  bark() {
    console.log("Woof!");
  }
}

const buddy = new Dog("Buddy", "Golden");
buddy.speak();  // "Buddy makes a sound"
buddy.bark();   // "Woof!"`;

const prototypeChain = [
  { name: 'buddy', type: 'Instance', props: ['name: "Buddy"', 'breed: "Golden"'], color: '#8b5cf6' },
  { name: 'Dog.prototype', type: 'Prototype', props: ['bark()', 'constructor'], color: '#10b981' },
  { name: 'Animal.prototype', type: 'Prototype', props: ['speak()', 'constructor'], color: '#f59e0b' },
  { name: 'Object.prototype', type: 'Root', props: ['toString()', 'hasOwnProperty()', '...'], color: '#ec4899' },
  { name: 'null', type: 'End', props: ['(end of chain)'], color: '#6b7280' },
];

export default function Slide33({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="JavaScript's inheritance model before and after ES6"
      >
        Prototype Chain Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Old way */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Link className="w-4 h-4 text-cyber-violet-400" />
            Direct Prototype Manipulation
          </h4>
          <CodeBlock code={prototypeCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* ES6 Classes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-matrix-green-400" />
            ES6 Classes (Same Thing!)
          </h4>
          <CodeBlock code={classCode} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Prototype chain visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            Prototype Chain
          </h4>

          <div className="space-y-2">
            {prototypeChain.map((item, i) => (
              <div key={item.name}>
                <motion.div
                  className="p-3 rounded-lg border"
                  style={{
                    borderColor: `${item.color}50`,
                    backgroundColor: `${item.color}10`,
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold" style={{ color: item.color }}>
                      {item.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/50">
                      {item.type}
                    </span>
                  </div>
                  <div className="text-[10px] text-white/50 font-mono">
                    {item.props.join(', ')}
                  </div>
                </motion.div>
                
                {i < prototypeChain.length - 1 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="w-4 h-4 text-white/20" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Key differences */}
      <motion.div
        className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold text-amber-400 mb-2">⚠️ Common Gotcha</h5>
          <pre className="text-xs bg-black/30 p-2 rounded font-mono text-white/70">
{`const dog = { name: "Rex" };
dog.hasOwnProperty("name");  // true
dog.hasOwnProperty("toString");  // false
// toString is inherited from Object.prototype!`}
          </pre>
        </GlassCard>

        <GlassCard className="p-4">
          <h5 className="text-sm font-semibold text-matrix-green-400 mb-2">✓ Best Practice</h5>
          <pre className="text-xs bg-black/30 p-2 rounded font-mono text-white/70">
{`// Use Object.hasOwn() (ES2022)
Object.hasOwn(dog, "name");  // true

// Or check the prototype chain
dog instanceof Animal;  // true
Object.getPrototypeOf(dog);  // Dog.prototype`}
          </pre>
        </GlassCard>
      </motion.div>

      {/* Bottom insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-cyber-violet-500/10 border border-cyber-violet-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">Remember:</span>{' '}
          <span className="text-white/80">
            Classes in JavaScript are NOT like classes in Java or C++. They're just a cleaner way to work with prototypes!
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
