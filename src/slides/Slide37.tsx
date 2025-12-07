import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { AlertTriangle, Skull, Zap, Laugh } from 'lucide-react';

const coercionExamples = `// The "Wat" Talk Classics
[] + []           // "" (empty string!)
[] + {}           // "[object Object]"
{} + []           // 0 (depends on context!)
{} + {}           // NaN

// More fun
"5" - 3           // 2 (string coerced to number)
"5" + 3           // "53" (number coerced to string)
"5" - - "3"       // 8

// Boolean coercion madness
!!"false"         // true (non-empty string)
!!""              // false
!!0               // false
!!null            // false
!!undefined       // false
!!NaN             // false

// Array coercion
[1, 2, 3] == "1,2,3"  // true
[1] == 1              // true
[[1]] == 1            // true
[[[1]]] == 1          // true`;

const equalityMadness = `// == vs ===
0 == false        // true
0 === false       // false
"" == false       // true
"" === false      // false
null == undefined // true
null === undefined// false

// NaN is special
NaN == NaN        // false (!)
NaN === NaN       // false (!)
Number.isNaN(NaN) // true (use this!)

// Objects are compared by reference
{} == {}          // false
[] == []          // false
const a = {};
const b = a;
a == b            // true (same reference)

// Sorting "fun"
[10, 9, 80].sort()     // [10, 80, 9] (string sort!)
[10, 9, 80].sort((a, b) => a - b) // [9, 10, 80]`;

const typeofQuirks = `// typeof weirdness
typeof null       // "object" (historical bug!)
typeof []         // "object"
typeof function(){} // "function"
typeof NaN        // "number" 🤯
typeof undefined  // "undefined"

// Better checks
Array.isArray([]) // true
Number.isNaN(NaN) // true
Object.prototype.toString.call([])
// "[object Array]"

// Number parsing
parseInt("10px")  // 10
parseInt("px10")  // NaN
parseInt("08")    // 8 (ES5+, was 0 in old JS!)
parseFloat("3.14something") // 3.14

// Math quirks
0.1 + 0.2         // 0.30000000000000004
0.1 + 0.2 === 0.3 // false!
Math.round((0.1 + 0.2) * 100) / 100 // 0.3`;

const avoidanceStrategies = [
  { problem: 'Type coercion', solution: 'Use === always, TypeScript, explicit conversion' },
  { problem: '0.1 + 0.2 ≠ 0.3', solution: 'Use integers (cents not dollars) or decimal.js' },
  { problem: 'typeof null', solution: 'value === null for null check' },
  { problem: 'Array sorting', solution: 'Always pass comparison function' },
  { problem: 'NaN checks', solution: 'Number.isNaN() not isNaN()' },
];

export default function Slide37({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The famous quirks that make JavaScript... unique"
      >
        JavaScript Quirks & WAT Moments
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Coercion */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Laugh className="w-4 h-4 text-amber-400" />
            Type Coercion Madness
          </h4>
          <CodeBlock code={coercionExamples} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Equality */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Skull className="w-4 h-4 text-red-400" />
            Equality & Comparison
          </h4>
          <CodeBlock code={equalityMadness} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* typeof */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-neon-pink-400" />
            typeof & Number Quirks
          </h4>
          <CodeBlock code={typeofQuirks} language="javascript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Avoidance strategies */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-matrix-green-400" />
            How to Avoid These Issues
          </h4>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {avoidanceStrategies.map((item, i) => (
              <motion.div
                key={item.problem}
                className="p-3 rounded-lg bg-matrix-green-500/5 border border-matrix-green-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              >
                <div className="text-xs text-red-400 mb-1">❌ {item.problem}</div>
                <div className="text-xs text-matrix-green-400">✓ {item.solution}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Bottom wisdom */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
      >
        <p className="text-center text-sm">
          <span className="text-amber-400 font-semibold">Why These Exist:</span>{' '}
          <span className="text-white/80">
            JavaScript was designed in 10 days. Many quirks are due to backward compatibility. 
            TypeScript, ESLint, and strict mode are your friends!
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
