import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import {
  Building,
  Boxes,
  Database,
  Globe,
  Shield,
  Zap,
  Clock,
  TrendingUp,
  CheckCircle,
  XCircle,
  ArrowRight,
} from 'lucide-react';

interface ArchitectureChoice {
  name: string;
  icon: typeof Building;
  color: string;
  pros: string[];
  cons: string[];
  useWhen: string[];
  patterns: string[];
  score: { scale: number; simplicity: number; performance: number; cost: number };
}

const architectures: ArchitectureChoice[] = [
  {
    name: 'Monolith',
    icon: Building,
    color: '#6B7280',
    pros: ['Simple to develop', 'Easy debugging', 'Low latency calls', 'Single deployment'],
    cons: ['Hard to scale', 'Tech lock-in', 'Long CI/CD', 'Single point of failure'],
    useWhen: ['Early stage startup', 'Small team (<10)', 'Simple domain', 'MVP/POC'],
    patterns: ['MVC', 'Layered Architecture', 'DDD within Monolith'],
    score: { scale: 2, simplicity: 5, performance: 4, cost: 5 },
  },
  {
    name: 'Modular Monolith',
    icon: Boxes,
    color: '#8B5CF6',
    pros: ['Clear boundaries', 'Easier refactoring', 'Can split later', 'Good for medium teams'],
    cons: ['Shared database', 'Module coupling risk', 'Still single deploy'],
    useWhen: ['Growing startup', 'Medium team (10-30)', 'Complex domain', 'Planning for scale'],
    patterns: ['DDD', 'Vertical Slices', 'Feature Modules', 'Internal Packages'],
    score: { scale: 3, simplicity: 4, performance: 4, cost: 4 },
  },
  {
    name: 'Microservices',
    icon: Globe,
    color: '#10b981',
    pros: ['Independent scaling', 'Tech flexibility', 'Team autonomy', 'Fault isolation'],
    cons: ['Complex operations', 'Network latency', 'Data consistency', 'High overhead'],
    useWhen: ['Large org (100+)', 'Multiple teams', 'High scale needs', 'Domain complexity'],
    patterns: ['Event Sourcing', 'CQRS', 'Saga', 'API Gateway', 'Service Mesh'],
    score: { scale: 5, simplicity: 1, performance: 3, cost: 2 },
  },
  {
    name: 'Serverless',
    icon: Zap,
    color: '#F59E0B',
    pros: ['Zero ops', 'Pay per use', 'Auto-scale', 'Fast deployment'],
    cons: ['Cold starts', 'Vendor lock-in', 'Limited runtime', 'Debugging hard'],
    useWhen: ['Event-driven apps', 'Variable traffic', 'Rapid prototyping', 'Cost-sensitive'],
    patterns: ['Event-Driven', 'BFF Functions', 'Step Functions', 'Edge Computing'],
    score: { scale: 4, simplicity: 3, performance: 3, cost: 4 },
  },
];

const systemDesignPatterns = [
  { category: 'Communication', patterns: ['REST', 'GraphQL', 'gRPC', 'WebSocket', 'Message Queue'] },
  { category: 'Data', patterns: ['Sharding', 'Replication', 'Caching', 'CQRS', 'Event Sourcing'] },
  { category: 'Resilience', patterns: ['Circuit Breaker', 'Retry', 'Timeout', 'Bulkhead', 'Fallback'] },
  { category: 'Scaling', patterns: ['Load Balancing', 'Horizontal Scaling', 'Caching', 'CDN', 'Read Replicas'] },
];

export default function Slide140({ isActive }: { isActive: boolean }) {
  const [selectedArch, setSelectedArch] = useState(0);
  const [showDecisionTree, setShowDecisionTree] = useState(false);
  const [animatedIndex, setAnimatedIndex] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setSelectedArch(0);
      setShowDecisionTree(false);
      setAnimatedIndex(0);
      return;
    }

    const interval = setInterval(() => {
      setAnimatedIndex(prev => (prev + 1) % 4);
    }, 3000);

    setTimeout(() => setShowDecisionTree(true), 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const arch = architectures[selectedArch];

  return (
    <SlideLayout>
      <SlideTitle subtitle="The Ultimate Architecture Decision Framework">
        System Design Final Showdown 🏆
      </SlideTitle>

      <div className="grid grid-cols-3 gap-4 flex-1">
        {/* Architecture Selector */}
        <div className="space-y-3">
          <GlassCard className="p-3">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <Building className="w-4 h-4 text-violet-400" />
              Architecture Styles
            </h4>

            <div className="space-y-2">
              {architectures.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.button
                    key={a.name}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      selectedArch === i
                        ? 'border-2'
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                    style={{
                      borderColor: selectedArch === i ? a.color : undefined,
                      backgroundColor: selectedArch === i ? `${a.color}20` : undefined,
                    }}
                    onClick={() => setSelectedArch(i)}
                    animate={animatedIndex === i ? { scale: [1, 1.02, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-5 h-5" style={{ color: a.color }} />
                      <span className="text-sm font-semibold" style={{ color: a.color }}>
                        {a.name}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </GlassCard>

          {/* Score Radar */}
          <GlassCard className="p-3">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              Architecture Score
            </h4>

            <div className="space-y-2">
              {Object.entries(arch.score).map(([key, value]) => (
                <div key={key}>
                  <div className="flex justify-between text-[10px] text-white/60 mb-1">
                    <span className="capitalize">{key}</span>
                    <span>{value}/5</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: arch.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(value / 5) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Architecture Details */}
        <div className="space-y-3">
          <GlassCard
            className="p-3"
            style={{ borderColor: `${arch.color}50`, borderWidth: '2px' }}
          >
            <h4
              className="text-sm font-bold mb-3 flex items-center gap-2"
              style={{ color: arch.color }}
            >
              {(() => {
                const Icon = arch.icon;
                return <Icon className="w-5 h-5" />;
              })()}
              {arch.name}
            </h4>

            <div className="grid grid-cols-2 gap-3">
              {/* Pros */}
              <div>
                <div className="text-[10px] font-semibold text-green-400 mb-2 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> Pros
                </div>
                <ul className="space-y-1">
                  {arch.pros.map((pro, i) => (
                    <motion.li
                      key={pro}
                      className="text-[9px] text-white/60 flex items-start gap-1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-green-400">✓</span> {pro}
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Cons */}
              <div>
                <div className="text-[10px] font-semibold text-red-400 mb-2 flex items-center gap-1">
                  <XCircle className="w-3 h-3" /> Cons
                </div>
                <ul className="space-y-1">
                  {arch.cons.map((con, i) => (
                    <motion.li
                      key={con}
                      className="text-[9px] text-white/60 flex items-start gap-1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <span className="text-red-400">✗</span> {con}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Use When */}
            <div className="mt-3 p-2 rounded bg-white/5">
              <div className="text-[10px] font-semibold text-blue-400 mb-1 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Use When
              </div>
              <div className="flex flex-wrap gap-1">
                {arch.useWhen.map(condition => (
                  <span
                    key={condition}
                    className="px-2 py-0.5 rounded-full text-[8px] bg-blue-500/20 text-blue-300"
                  >
                    {condition}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Patterns */}
            <div className="mt-3">
              <div className="text-[10px] font-semibold text-violet-400 mb-1 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Related Patterns
              </div>
              <div className="flex flex-wrap gap-1">
                {arch.patterns.map(pattern => (
                  <span
                    key={pattern}
                    className="px-2 py-0.5 rounded-full text-[8px]"
                    style={{ backgroundColor: `${arch.color}20`, color: arch.color }}
                  >
                    {pattern}
                  </span>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Pattern Categories */}
          <GlassCard className="p-3">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <Database className="w-4 h-4 text-matrix-400" />
              Essential Patterns
            </h4>

            <div className="grid grid-cols-2 gap-2">
              {systemDesignPatterns.map((cat, i) => (
                <motion.div
                  key={cat.category}
                  className="p-2 rounded bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="text-[9px] font-semibold text-white/70 mb-1">
                    {cat.category}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cat.patterns.slice(0, 3).map(pattern => (
                      <span
                        key={pattern}
                        className="px-1.5 py-0.5 rounded text-[7px] bg-white/10 text-white/50"
                      >
                        {pattern}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Decision Tree */}
        <GlassCard className="p-3">
          <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
            <ArrowRight className="w-4 h-4 text-yellow-400" />
            Decision Framework
          </h4>

          {showDecisionTree && (
            <svg width="100%" height="380" viewBox="0 0 220 380">
              {/* Start */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <rect x="70" y="10" width="80" height="30" rx="15" fill="#8B5CF620" stroke="#8B5CF6" strokeWidth="2" />
                <text x="110" y="30" textAnchor="middle" className="text-[9px] font-bold fill-violet-400">
                  START
                </text>
              </motion.g>

              {/* Question 1 */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <line x1="110" y1="40" x2="110" y2="60" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <rect x="40" y="60" width="140" height="35" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <text x="110" y="80" textAnchor="middle" className="text-[8px] fill-white">
                  Team size &gt; 50?
                </text>
              </motion.g>

              {/* Yes branch - Microservices path */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <line x1="180" y1="77" x2="200" y2="77" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <text x="185" y="73" className="text-[7px] fill-green-400">Yes</text>
                <line x1="200" y1="77" x2="200" y2="120" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <rect x="140" y="120" width="70" height="28" rx="6" fill="#10b98120" stroke="#10b981" strokeWidth="1.5" />
                <text x="175" y="138" textAnchor="middle" className="text-[8px] font-bold fill-green-400">
                  Microservices
                </text>
              </motion.g>

              {/* No branch - continue */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <line x1="110" y1="95" x2="110" y2="115" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1" />
                <text x="115" y="107" className="text-[7px] fill-red-400">No</text>
              </motion.g>

              {/* Question 2 */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                <rect x="30" y="115" width="140" height="35" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <text x="100" y="135" textAnchor="middle" className="text-[8px] fill-white">
                  Complex domain?
                </text>
              </motion.g>

              {/* Yes - Modular Monolith */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <line x1="170" y1="132" x2="190" y2="132" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <text x="175" y="128" className="text-[7px] fill-green-400">Yes</text>
                <line x1="190" y1="132" x2="190" y2="175" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <rect x="130" y="175" width="80" height="28" rx="6" fill="#8B5CF620" stroke="#8B5CF6" strokeWidth="1.5" />
                <text x="170" y="193" textAnchor="middle" className="text-[8px] font-bold fill-violet-400">
                  Modular Monolith
                </text>
              </motion.g>

              {/* No - continue */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
              >
                <line x1="100" y1="150" x2="100" y2="170" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1" />
                <text x="105" y="162" className="text-[7px] fill-red-400">No</text>
              </motion.g>

              {/* Question 3 */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
              >
                <rect x="20" y="170" width="140" height="35" rx="6" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                <text x="90" y="190" textAnchor="middle" className="text-[8px] fill-white">
                  Event-driven / Variable load?
                </text>
              </motion.g>

              {/* Yes - Serverless */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                <line x1="160" y1="187" x2="180" y2="187" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <text x="165" y="183" className="text-[7px] fill-green-400">Yes</text>
                <line x1="180" y1="187" x2="180" y2="230" stroke="rgba(16, 185, 129, 0.5)" strokeWidth="1" />
                <rect x="130" y="230" width="70" height="28" rx="6" fill="#F59E0B20" stroke="#F59E0B" strokeWidth="1.5" />
                <text x="165" y="248" textAnchor="middle" className="text-[8px] font-bold fill-yellow-400">
                  Serverless
                </text>
              </motion.g>

              {/* No - Monolith */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.0 }}
              >
                <line x1="90" y1="205" x2="90" y2="230" stroke="rgba(239, 68, 68, 0.5)" strokeWidth="1" />
                <text x="95" y="218" className="text-[7px] fill-red-400">No</text>
                <rect x="50" y="230" width="70" height="28" rx="6" fill="#6B728020" stroke="#6B7280" strokeWidth="1.5" />
                <text x="85" y="248" textAnchor="middle" className="text-[8px] font-bold fill-gray-400">
                  Monolith
                </text>
              </motion.g>

              {/* Key Insight Box */}
              <motion.g
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
              >
                <rect x="15" y="280" width="190" height="90" rx="8" fill="rgba(139, 92, 246, 0.1)" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="4 2" />
                <text x="110" y="300" textAnchor="middle" className="text-[10px] font-bold fill-violet-400">
                  💡 Golden Rules
                </text>
                <text x="25" y="320" className="text-[8px] fill-white/60">
                  1. Start simple, evolve as needed
                </text>
                <text x="25" y="335" className="text-[8px] fill-white/60">
                  2. Monolith → Modular → Micro
                </text>
                <text x="25" y="350" className="text-[8px] fill-white/60">
                  3. Conway's Law: Org = Architecture
                </text>
                <text x="25" y="365" className="text-[8px] fill-white/60">
                  4. Complexity = Team × Scale × Domain
                </text>
              </motion.g>
            </svg>
          )}
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
