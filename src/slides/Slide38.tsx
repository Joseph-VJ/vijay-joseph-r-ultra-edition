import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Package, Layers, Zap, RefreshCw } from 'lucide-react';

const esModules = `// ES Modules (ESM) - The Modern Standard
// Named exports
export const PI = 3.14159;
export function calculate(x) { return x * PI; }
export class Calculator { /* ... */ }

// Default export
export default class MainCalculator { /* ... */ }

// Import
import MainCalculator, { PI, calculate } from './calc.js';
import * as Calc from './calc.js';  // Namespace import

// Dynamic import (code splitting!)
const module = await import('./heavy-module.js');

// Re-exports
export { PI } from './constants.js';
export * from './utils.js';`;

const commonJS = `// CommonJS (CJS) - Node.js Classic
// Exporting
const PI = 3.14159;
function calculate(x) { return x * PI; }

module.exports = {
  PI,
  calculate,
};
// or
exports.PI = PI;
exports.calculate = calculate;

// Importing
const { PI, calculate } = require('./calc.js');
const calc = require('./calc.js');

// Key differences from ESM:
// - Synchronous loading
// - Can require() conditionally
// - No static analysis (tree shaking harder)
// - require.cache for caching`;

const modulePatterns = `// IIFE - Immediately Invoked Function Expression
const MyModule = (function() {
  let privateVar = 0;
  
  return {
    increment() { return ++privateVar; },
    getCount() { return privateVar; }
  };
})();

// Revealing Module Pattern
const Calculator = (function() {
  // Private
  const history = [];
  function log(op) { history.push(op); }
  
  // Public
  function add(a, b) { log('add'); return a + b; }
  function getHistory() { return [...history]; }
  
  return { add, getHistory };
})();

// UMD - Universal Module Definition
(function(root, factory) {
  if (typeof define === 'function' && define.amd) {
    define(['dependency'], factory);  // AMD
  } else if (typeof module === 'object') {
    module.exports = factory(require('dependency'));  // CJS
  } else {
    root.MyModule = factory(root.Dependency);  // Global
  }
})(this, function(dep) { return { /* module */ }; });`;

const comparison = [
  { feature: 'Loading', esm: 'Static (compile-time)', cjs: 'Dynamic (runtime)' },
  { feature: 'Syntax', esm: 'import/export', cjs: 'require/module.exports' },
  { feature: 'Top-level await', esm: '✓ Supported', cjs: '✗ Not supported' },
  { feature: 'Tree shaking', esm: '✓ Excellent', cjs: '✗ Limited' },
  { feature: 'File extension', esm: '.mjs / "type": "module"', cjs: '.cjs / default' },
  { feature: 'Browser native', esm: '✓ Yes', cjs: '✗ Needs bundler' },
];

export default function Slide38({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="ESM, CommonJS, and the module evolution"
      >
        Module Systems Explained
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* ES Modules */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-matrix-green-400" />
            ES Modules (Modern) ✓
          </h4>
          <CodeBlock code={esModules} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* CommonJS */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            CommonJS (Legacy)
          </h4>
          <CodeBlock code={commonJS} language="javascript" showLineNumbers={false} />
        </GlassCard>

        {/* Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-cyber-violet-400" />
            Other Patterns (History)
          </h4>
          <CodeBlock code={modulePatterns} language="javascript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Comparison table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            ESM vs CommonJS Comparison
          </h4>
          
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="font-semibold text-white/60 py-1">Feature</div>
            <div className="font-semibold text-center py-1 text-matrix-green-400">ES Modules</div>
            <div className="font-semibold text-center py-1 text-amber-400">CommonJS</div>
            
            {comparison.map((row, i) => (
              <>
                <div key={`f-${i}`} className="py-1.5 text-white/70 border-t border-white/5">{row.feature}</div>
                <div key={`e-${i}`} className="py-1.5 text-center text-white/80 border-t border-white/5">{row.esm}</div>
                <div key={`c-${i}`} className="py-1.5 text-center text-white/80 border-t border-white/5">{row.cjs}</div>
              </>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Recommendation */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-matrix-green-500/10 border border-matrix-green-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm">
          <span className="text-matrix-green-400 font-semibold">2025 Recommendation:</span>{' '}
          <span className="text-white/80">
            Use ESM for new projects. Set <code className="text-amber-400">"type": "module"</code> in package.json. 
            Most libraries now ship ESM versions.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
