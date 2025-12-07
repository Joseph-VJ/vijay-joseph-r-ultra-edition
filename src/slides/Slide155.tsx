import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Trophy, Target, Shield, Zap, Clock, CheckCircle, Scale, Layers } from 'lucide-react';

interface TestStrategy {
  name: string;
  icon: React.ReactNode;
  color: string;
  speed: number;
  confidence: number;
  cost: number;
  scope: string;
  bestFor: string[];
  avoid: string[];
}

const strategies: TestStrategy[] = [
  {
    name: 'Unit Testing',
    icon: <Target className="w-6 h-6" />,
    color: '#22c55e',
    speed: 95,
    confidence: 70,
    cost: 20,
    scope: 'Functions & Classes',
    bestFor: ['Business logic', 'Algorithms', 'Utilities', 'Pure functions'],
    avoid: ['UI interactions', 'External APIs', 'Complex integrations'],
  },
  {
    name: 'Integration Testing',
    icon: <Layers className="w-6 h-6" />,
    color: '#3b82f6',
    speed: 70,
    confidence: 85,
    cost: 50,
    scope: 'Module Interactions',
    bestFor: ['API endpoints', 'Database queries', 'Service layers', 'Data flow'],
    avoid: ['UI specifics', 'Visual design', 'Edge cases'],
  },
  {
    name: 'E2E Testing',
    icon: <Shield className="w-6 h-6" />,
    color: '#a855f7',
    speed: 30,
    confidence: 95,
    cost: 80,
    scope: 'User Journeys',
    bestFor: ['Critical paths', 'User workflows', 'Cross-browser', 'Regression'],
    avoid: ['Every scenario', 'Unit-level bugs', 'Frequent runs'],
  },
  {
    name: 'Contract Testing',
    icon: <Scale className="w-6 h-6" />,
    color: '#f59e0b',
    speed: 85,
    confidence: 80,
    cost: 40,
    scope: 'API Contracts',
    bestFor: ['Microservices', 'API changes', 'Consumer-provider', 'Schemas'],
    avoid: ['Monoliths', 'Static APIs', 'Simple integrations'],
  },
  {
    name: 'Chaos Engineering',
    icon: <Zap className="w-6 h-6" />,
    color: '#ef4444',
    speed: 20,
    confidence: 90,
    cost: 90,
    scope: 'System Resilience',
    bestFor: ['Production readiness', 'Failure recovery', 'Scaling limits', 'Dependencies'],
    avoid: ['Development', 'Simple apps', 'Without runbooks'],
  },
];

export default function Slide155({ isActive }: { isActive: boolean }) {
  const [selectedStrategy, setSelectedStrategy] = useState(0);
  const [isComparing, setIsComparing] = useState(false);
  const [winner, setWinner] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      setSelectedStrategy(0);
      setIsComparing(false);
      setWinner(null);
      return;
    }

    // Cycle through strategies
    const interval = setInterval(() => {
      setSelectedStrategy(prev => (prev + 1) % strategies.length);
    }, 3000);

    // Show comparison after cycling
    const comparisonTimer = setTimeout(() => {
      setIsComparing(true);
    }, 12000);

    // Show winner
    const winnerTimer = setTimeout(() => {
      setWinner(-1); // All are winners when used appropriately
    }, 15000);

    return () => {
      clearInterval(interval);
      clearTimeout(comparisonTimer);
      clearTimeout(winnerTimer);
    };
  }, [isActive]);

  const strategy = strategies[selectedStrategy];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Testing Strategy Comparison & When to Use What">
        Testing Final Showdown
      </SlideTitle>

      <div className="flex-1 flex gap-4">
        {/* Strategy Selector */}
        <div className="w-48">
          <GlassCard className="p-3 h-full">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              Test Strategies
            </h4>
            
            <div className="space-y-2">
              {strategies.map((s, i) => (
                <motion.button
                  key={s.name}
                  className={`w-full p-2 rounded-lg flex items-center gap-2 transition-all ${
                    selectedStrategy === i
                      ? 'bg-white/20 border border-white/30'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedStrategy(i)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${s.color}20` }}
                  >
                    <div style={{ color: s.color }}>{s.icon}</div>
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-white/90">{s.name}</div>
                    <div className="text-[9px] text-white/40">{s.scope}</div>
                  </div>
                </motion.button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {!isComparing ? (
              <motion.div
                key={selectedStrategy}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="h-full"
              >
                <GlassCard className="p-4 h-full">
                  {/* Strategy Header */}
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      className="w-16 h-16 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${strategy.color}20` }}
                      animate={{ 
                        boxShadow: [
                          `0 0 20px ${strategy.color}40`,
                          `0 0 40px ${strategy.color}60`,
                          `0 0 20px ${strategy.color}40`
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div style={{ color: strategy.color }}>{strategy.icon}</div>
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: strategy.color }}>
                        {strategy.name}
                      </h3>
                      <div className="text-sm text-white/50">{strategy.scope}</div>
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {[
                      { label: 'Speed', value: strategy.speed, icon: <Clock className="w-4 h-4" /> },
                      { label: 'Confidence', value: strategy.confidence, icon: <Shield className="w-4 h-4" /> },
                      { label: 'Cost', value: strategy.cost, icon: <Target className="w-4 h-4" />, invert: true },
                    ].map((metric) => (
                      <div key={metric.label} className="bg-white/5 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-white/40">{metric.icon}</span>
                          <span className="text-[10px] text-white/60">{metric.label}</span>
                        </div>
                        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{
                              backgroundColor: metric.invert
                                ? metric.value > 70 ? '#ef4444' : metric.value > 40 ? '#f59e0b' : '#22c55e'
                                : metric.value > 70 ? '#22c55e' : metric.value > 40 ? '#f59e0b' : '#ef4444'
                            }}
                            initial={{ width: '0%' }}
                            animate={{ width: `${metric.value}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                        <div className="text-right text-[10px] text-white/40 mt-1">
                          {metric.value}%
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Best For / Avoid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-500/10 rounded-lg p-3">
                      <h5 className="text-xs font-semibold text-green-400 mb-2 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Best For
                      </h5>
                      <div className="space-y-1">
                        {strategy.bestFor.map((item) => (
                          <div key={item} className="text-[10px] text-white/60 flex items-center gap-1">
                            <span className="text-green-400">•</span> {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-red-500/10 rounded-lg p-3">
                      <h5 className="text-xs font-semibold text-red-400 mb-2 flex items-center gap-1">
                        ⚠️ Avoid For
                      </h5>
                      <div className="space-y-1">
                        {strategy.avoid.map((item) => (
                          <div key={item} className="text-[10px] text-white/60 flex items-center gap-1">
                            <span className="text-red-400">•</span> {item}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="comparison"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full"
              >
                <GlassCard className="p-4 h-full">
                  <h4 className="text-sm font-semibold mb-4 text-center">
                    🏆 The Ultimate Testing Strategy Comparison
                  </h4>

                  {/* Comparison Table */}
                  <div className="overflow-auto">
                    <table className="w-full text-[10px]">
                      <thead>
                        <tr className="border-b border-white/10">
                          <th className="text-left p-2">Strategy</th>
                          <th className="p-2">Speed</th>
                          <th className="p-2">Confidence</th>
                          <th className="p-2">Cost</th>
                          <th className="text-left p-2">Ideal Use Case</th>
                        </tr>
                      </thead>
                      <tbody>
                        {strategies.map((s, i) => (
                          <motion.tr
                            key={s.name}
                            className="border-b border-white/5"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                          >
                            <td className="p-2">
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-5 h-5 rounded flex items-center justify-center text-xs"
                                  style={{ backgroundColor: `${s.color}30`, color: s.color }}
                                >
                                  {s.icon}
                                </div>
                                <span className="font-semibold" style={{ color: s.color }}>
                                  {s.name}
                                </span>
                              </div>
                            </td>
                            <td className="p-2 text-center">
                              <span className={s.speed > 70 ? 'text-green-400' : s.speed > 40 ? 'text-yellow-400' : 'text-red-400'}>
                                {s.speed > 70 ? '⚡ Fast' : s.speed > 40 ? '🔄 Medium' : '🐢 Slow'}
                              </span>
                            </td>
                            <td className="p-2 text-center">
                              <span className={s.confidence > 80 ? 'text-green-400' : s.confidence > 60 ? 'text-yellow-400' : 'text-orange-400'}>
                                {s.confidence}%
                              </span>
                            </td>
                            <td className="p-2 text-center">
                              <span className={s.cost < 40 ? 'text-green-400' : s.cost < 70 ? 'text-yellow-400' : 'text-red-400'}>
                                {s.cost < 40 ? '💰 Low' : s.cost < 70 ? '💵 Medium' : '💸 High'}
                              </span>
                            </td>
                            <td className="p-2 text-white/60">{s.bestFor[0]}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Winner Announcement */}
                  <AnimatePresence>
                    {winner !== null && (
                      <motion.div
                        className="mt-4 p-4 rounded-xl bg-gradient-to-r from-yellow-500/20 via-orange-500/20 to-red-500/20 border border-yellow-500/30"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <div className="text-center">
                          <motion.div
                            className="text-4xl mb-2"
                            animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 0.5, repeat: 3 }}
                          >
                            🏆
                          </motion.div>
                          <h3 className="text-lg font-bold text-yellow-400 mb-1">
                            The Winner Is... ALL OF THEM!
                          </h3>
                          <p className="text-sm text-white/60">
                            The best testing strategy is a <span className="text-violet-400 font-semibold">balanced combination</span>
                          </p>
                          <div className="mt-3 flex justify-center gap-2 flex-wrap">
                            <span className="px-2 py-1 rounded bg-green-500/20 text-green-400 text-[10px]">70% Unit</span>
                            <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-400 text-[10px]">20% Integration</span>
                            <span className="px-2 py-1 rounded bg-violet-500/20 text-violet-400 text-[10px]">10% E2E</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Key Insights */}
        <div className="w-56">
          <GlassCard className="p-3 h-full">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              💡 Key Insights
            </h4>

            <div className="space-y-2">
              {[
                { emoji: '🎯', text: 'Test behavior, not implementation' },
                { emoji: '⚖️', text: 'Balance speed vs confidence' },
                { emoji: '🔺', text: 'Follow the testing pyramid' },
                { emoji: '🚀', text: 'Fast tests = fast feedback' },
                { emoji: '🧪', text: 'Test the right things, not everything' },
                { emoji: '💰', text: 'E2E tests are expensive - use wisely' },
                { emoji: '🔄', text: 'Continuously improve test suite' },
              ].map((insight, i) => (
                <motion.div
                  key={insight.text}
                  className="p-2 rounded bg-white/5 text-[10px]"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="mr-1">{insight.emoji}</span>
                  <span className="text-white/70">{insight.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-4 p-3 rounded-lg bg-gradient-to-br from-violet-500/10 to-matrix-500/10 border border-violet-500/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="text-[10px] text-center text-violet-400 font-semibold mb-1">
                🎓 The Golden Rule
              </div>
              <div className="text-[9px] text-white/60 text-center">
                "Write tests that give you confidence to refactor and deploy"
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </div>
    </SlideLayout>
  );
}
