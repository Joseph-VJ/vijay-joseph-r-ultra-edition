import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Database, GitBranch, Layers, Zap, Search, Lock } from 'lucide-react';

const topics = [
  { icon: GitBranch, label: 'B-Trees & Indexes', desc: 'How databases organize data' },
  { icon: Layers, label: 'LSM Trees', desc: 'Write-optimized storage engines' },
  { icon: Search, label: 'Query Optimization', desc: 'Execution plans & cost models' },
  { icon: Lock, label: 'ACID & Transactions', desc: 'Isolation levels & locking' },
  { icon: Database, label: 'CAP Theorem', desc: 'Consistency vs Availability' },
  { icon: Zap, label: 'Sharding & Replication', desc: 'Horizontal scaling strategies' },
];

export default function Slide70({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
        >
          <Database className="w-24 h-24 text-cyber-violet-400 mb-6" />
        </motion.div>

        <SlideTitle
          subtitle="Deep Dive into Storage Engines & Query Processing"
        >
          Section 6: Database Internals
        </SlideTitle>

        <motion.p
          className="text-center text-lg text-white/70 max-w-3xl mx-auto mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Explore the foundational data structures, algorithms, and distributed systems
          principles that power modern databases—from B-Trees to CAP theorem.
        </motion.p>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-8 w-full max-w-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {topics.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={topic.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <GlassCard className="p-4 flex items-center gap-4 hover:scale-105 transition-transform cursor-default">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyber-violet-500/30 to-neon-pink-500/30">
                    <Icon className="w-6 h-6 text-cyber-violet-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{topic.label}</h4>
                    <p className="text-xs text-white/50">{topic.desc}</p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-matrix-green-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
