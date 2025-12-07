import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeComparison } from '@/components/ui';
import { CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const jsCode = `// JavaScript - Dynamic typing
function add(a, b) {
  return a + b;
}

add(5, 3);      // 8
add("5", 3);    // "53" 💥 String concat!
add([1], [2]);  // "12" 💥 Wat?

// No compile-time errors
// Bugs discovered at runtime
// Type coercion surprises`;

const tsCode = `// TypeScript - Static typing
function add(a: number, b: number): number {
  return a + b;
}

add(5, 3);      // ✅ 8
add("5", 3);    // ❌ Compile error!
add([1], [2]);  // ❌ Compile error!

// Errors caught at compile time
// IntelliSense & autocomplete
// Self-documenting code`;

const features = [
  { feature: 'Type Safety', js: 'none', ts: 'full', winner: 'ts' },
  { feature: 'Runtime Performance', js: 'same', ts: 'same', winner: 'tie' },
  { feature: 'Bundle Size', js: 'smaller', ts: 'slightly larger*', winner: 'js' },
  { feature: 'Developer Experience', js: 'basic', ts: 'excellent', winner: 'ts' },
  { feature: 'Refactoring', js: 'risky', ts: 'safe', winner: 'ts' },
  { feature: 'Learning Curve', js: 'easy', ts: 'moderate', winner: 'js' },
  { feature: 'Large Codebase', js: 'painful', ts: 'manageable', winner: 'ts' },
  { feature: 'Ecosystem', js: 'universal', ts: 'universal', winner: 'tie' },
];

export default function Slide24({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The typing debate that divides the community"
      >
        JavaScript vs TypeScript
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Code comparison */}
        <div className="lg:col-span-2">
          <CodeComparison
            leftCode={jsCode}
            rightCode={tsCode}
            leftTitle="JavaScript"
            rightTitle="TypeScript"
            language="typescript"
          />
        </div>

        {/* Feature comparison table */}
        <GlassCard className="p-4 lg:col-span-2">
          <h4 className="text-sm font-semibold mb-4">Feature Comparison</h4>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-2 px-3 text-white/60">Feature</th>
                  <th className="text-center py-2 px-3 text-amber-400">JavaScript</th>
                  <th className="text-center py-2 px-3 text-blue-400">TypeScript</th>
                  <th className="text-center py-2 px-3 text-white/60">Winner</th>
                </tr>
              </thead>
              <tbody>
                {features.map((row, i) => (
                  <motion.tr
                    key={row.feature}
                    className="border-b border-white/5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <td className="py-2 px-3 font-medium">{row.feature}</td>
                    <td className="text-center py-2 px-3 text-white/70">{row.js}</td>
                    <td className="text-center py-2 px-3 text-white/70">{row.ts}</td>
                    <td className="text-center py-2 px-3">
                      {row.winner === 'ts' && (
                        <span className="text-blue-400">🏆 TS</span>
                      )}
                      {row.winner === 'js' && (
                        <span className="text-amber-400">🏆 JS</span>
                      )}
                      {row.winner === 'tie' && (
                        <span className="text-white/40">—</span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <p className="text-xs text-white/40 mt-2">
            *TypeScript compiles to JavaScript, so runtime performance is identical. 
            Bundle size difference is from source maps in development.
          </p>
        </GlassCard>
      </div>

      {/* Verdict */}
      <motion.div
        className="mt-4 p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyber-violet-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center">
          <span className="text-blue-400 font-semibold">Vijay's Verdict:</span>{' '}
          <span className="text-white/80">
            Use TypeScript for any project beyond a quick script. The upfront investment pays off 10x in maintainability.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
