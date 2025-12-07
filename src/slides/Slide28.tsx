import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { CheckCircle, XCircle, Minus, AlertTriangle } from 'lucide-react';

const paradigms = [
  {
    name: 'Object-Oriented Programming',
    abbr: 'OOP',
    color: '#8b5cf6',
    description: 'Organize code around objects containing data and behavior',
    languages: ['Java', 'C#', 'Python', 'TypeScript'],
    pros: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Code reuse'],
    cons: ['Can lead to over-engineering', 'Inheritance hierarchies get messy', 'Mutable state issues'],
    bestFor: 'Large enterprise applications, GUI apps, game dev',
  },
  {
    name: 'Functional Programming',
    abbr: 'FP',
    color: '#10b981',
    description: 'Build programs using pure functions and immutable data',
    languages: ['Haskell', 'Elixir', 'Scala', 'F#'],
    pros: ['Predictable (no side effects)', 'Easy to test', 'Great for concurrency', 'Composable'],
    cons: ['Steep learning curve', 'Can be verbose', 'Performance overhead'],
    bestFor: 'Data pipelines, concurrent systems, compilers',
  },
  {
    name: 'Procedural Programming',
    abbr: 'PP',
    color: '#f59e0b',
    description: 'Step-by-step instructions in sequence',
    languages: ['C', 'Go', 'Pascal', 'Bash'],
    pros: ['Simple mental model', 'Easy to follow', 'Low overhead'],
    cons: ['Hard to scale', 'Code duplication', 'Global state issues'],
    bestFor: 'Scripts, system programming, embedded systems',
  },
];

const multiParadigm = [
  { lang: 'JavaScript', oop: true, fp: true, pp: true },
  { lang: 'Python', oop: true, fp: true, pp: true },
  { lang: 'TypeScript', oop: true, fp: true, pp: true },
  { lang: 'Rust', oop: 'partial', fp: true, pp: true },
  { lang: 'Go', oop: 'partial', fp: 'partial', pp: true },
  { lang: 'Java', oop: true, fp: 'partial', pp: false },
  { lang: 'Haskell', oop: false, fp: true, pp: false },
];

const StatusIcon = ({ status }: { status: boolean | string }) => {
  if (status === true) return <CheckCircle className="w-4 h-4 text-matrix-green-400" />;
  if (status === false) return <XCircle className="w-4 h-4 text-red-400" />;
  return <Minus className="w-4 h-4 text-amber-400" />;
};

export default function Slide28({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Different ways to think about code"
      >
        Programming Paradigms Explained
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {paradigms.map((paradigm, i) => (
          <motion.div
            key={paradigm.abbr}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-4 h-full" glowColor={`${paradigm.color}20`}>
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                  style={{ backgroundColor: `${paradigm.color}30`, color: paradigm.color }}
                >
                  {paradigm.abbr}
                </div>
                <h4 className="font-semibold text-sm">{paradigm.name}</h4>
              </div>

              <p className="text-xs text-white/60 mb-3">{paradigm.description}</p>

              <div className="flex flex-wrap gap-1 mb-3">
                {paradigm.languages.map(lang => (
                  <span 
                    key={lang}
                    className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/60"
                  >
                    {lang}
                  </span>
                ))}
              </div>

              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-matrix-green-400 font-semibold">Pros:</span>
                  <ul className="mt-1 space-y-0.5">
                    {paradigm.pros.slice(0, 3).map((pro, j) => (
                      <li key={j} className="text-white/60 flex items-start gap-1">
                        <span className="text-matrix-green-400">+</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <span className="text-red-400 font-semibold">Cons:</span>
                  <ul className="mt-1 space-y-0.5">
                    {paradigm.cons.slice(0, 2).map((con, j) => (
                      <li key={j} className="text-white/60 flex items-start gap-1">
                        <span className="text-red-400">-</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-3 p-2 rounded-lg bg-white/5 text-[10px] text-white/50">
                <strong>Best for:</strong> {paradigm.bestFor}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Multi-paradigm support table */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3">Multi-Paradigm Support</h4>
          
          <div className="grid grid-cols-8 gap-2 text-sm">
            <div className="text-white/60 font-medium">Language</div>
            {multiParadigm.map(m => (
              <div key={m.lang} className="text-center font-medium">{m.lang}</div>
            ))}
            
            <div className="text-white/60">OOP</div>
            {multiParadigm.map(m => (
              <div key={m.lang} className="flex justify-center">
                <StatusIcon status={m.oop} />
              </div>
            ))}
            
            <div className="text-white/60">FP</div>
            {multiParadigm.map(m => (
              <div key={m.lang} className="flex justify-center">
                <StatusIcon status={m.fp} />
              </div>
            ))}
            
            <div className="text-white/60">PP</div>
            {multiParadigm.map(m => (
              <div key={m.lang} className="flex justify-center">
                <StatusIcon status={m.pp} />
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-cyber-violet-500/10 border border-cyber-violet-500/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">💡 Reality:</span>{' '}
          <span className="text-white/80">
            Most modern languages are multi-paradigm. Master the concepts, not the labels.
          </span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
