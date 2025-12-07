import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, FeatureCard } from '@/components/ui';
import { Code, Layers, Database, Cloud, Shield, Brain, Rocket, Gem } from 'lucide-react';

const tcBreakdown = {
  faang: {
    base: 220000,
    stock: 280000,
    bonus: 50000,
    total: 550000,
  },
  unicorn: {
    base: 180000,
    stock: 150000,
    bonus: 30000,
    total: 360000,
  },
  startup: {
    base: 140000,
    stock: 80000,
    bonus: 10000,
    total: 230000,
  },
};

const multipliers = [
  { skill: 'Rust/Systems', multiplier: '1.35x', icon: <Code className="w-5 h-5" />, color: '#dea584' },
  { skill: 'ML/AI', multiplier: '1.45x', icon: <Brain className="w-5 h-5" />, color: '#8b5cf6' },
  { skill: 'Security', multiplier: '1.30x', icon: <Shield className="w-5 h-5" />, color: '#ec4899' },
  { skill: 'Platform/Infra', multiplier: '1.25x', icon: <Cloud className="w-5 h-5" />, color: '#3b82f6' },
];

export default function Slide8({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Understanding total compensation beyond base salary"
      >
        TC Breakdown & Multipliers
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* TC Breakdown visualization */}
        <GlassCard className="p-6" delay={0.2}>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Gem className="w-5 h-5 text-cyber-violet-400" />
            Total Compensation Structure
          </h3>
          
          <div className="space-y-6">
            {Object.entries(tcBreakdown).map(([tier, data], i) => (
              <motion.div
                key={tier}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.15 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium capitalize">
                    {tier === 'faang' ? 'FAANG / Big Tech' : tier === 'unicorn' ? 'Unicorn Startup' : 'Early Startup'}
                  </span>
                  <span className="text-lg font-bold text-cyber-violet-400">
                    ${(data.total / 1000).toFixed(0)}K
                  </span>
                </div>
                
                <div className="flex h-8 rounded-lg overflow-hidden">
                  <motion.div
                    className="bg-cyber-violet-500 flex items-center justify-center text-xs font-medium"
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.base / data.total) * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
                  >
                    Base
                  </motion.div>
                  <motion.div
                    className="bg-matrix-green-500 flex items-center justify-center text-xs font-medium"
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.stock / data.total) * 100}%` }}
                    transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                  >
                    Stock
                  </motion.div>
                  <motion.div
                    className="bg-neon-pink-500 flex items-center justify-center text-xs font-medium"
                    initial={{ width: 0 }}
                    animate={{ width: `${(data.bonus / data.total) * 100}%` }}
                    transition={{ delay: 0.7 + i * 0.15, duration: 0.6 }}
                  >
                    Bonus
                  </motion.div>
                </div>
                
                <div className="flex justify-between text-xs text-white/40 mt-1">
                  <span>${(data.base / 1000).toFixed(0)}K base</span>
                  <span>${(data.stock / 1000).toFixed(0)}K stock</span>
                  <span>${(data.bonus / 1000).toFixed(0)}K bonus</span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Skill multipliers */}
        <GlassCard className="p-6" delay={0.4}>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-matrix-green-400" />
            Salary Multipliers by Skill
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            {multipliers.map((item, i) => (
              <motion.div
                key={item.skill}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ scale: 1.05, borderColor: `${item.color}40` }}
              >
                <div className="flex justify-center mb-3" style={{ color: item.color }}>
                  {item.icon}
                </div>
                <div className="text-2xl font-bold mb-1" style={{ color: item.color }}>
                  {item.multiplier}
                </div>
                <div className="text-sm text-white/70">{item.skill}</div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="mt-6 p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p className="text-xs text-matrix-green-400/80 text-center">
              <strong>Pro Tip:</strong> Combining 2+ multipliers (e.g., Rust + ML) can result in 
              <strong className="text-white"> 1.6-1.8x</strong> base industry salary
            </p>
          </motion.div>
        </GlassCard>

        {/* Key formula */}
        <motion.div
          className="lg:col-span-2 p-6 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 via-transparent to-matrix-green-500/10 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <div className="text-center">
            <p className="text-lg font-mono mb-2">
              <span className="text-white/50">TC = </span>
              <span className="text-cyber-violet-400">Base</span>
              <span className="text-white/50"> + </span>
              <span className="text-matrix-green-400">Stock/yr</span>
              <span className="text-white/50"> + </span>
              <span className="text-neon-pink-400">Bonus</span>
              <span className="text-white/50"> + </span>
              <span className="text-blue-400">Signing/4</span>
            </p>
            <p className="text-sm text-white/50">
              Always negotiate stock refresh rates and performance-based equity grants
            </p>
          </div>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
