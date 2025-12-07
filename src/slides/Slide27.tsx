import React from 'react';
import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, RadialProgress } from '@/components/ui';
import { TrendingUp, Users, Briefcase, Heart, DollarSign, Zap } from 'lucide-react';

const languages = [
  {
    name: 'JavaScript',
    logo: '🟨',
    color: '#F7DF1E',
    popularity: 65,
    jobs: 85,
    salary: 72,
    loved: 58,
    learning: 'Easy',
    bestFor: 'Web, Full-stack',
  },
  {
    name: 'Python',
    logo: '🐍',
    color: '#3776AB',
    popularity: 52,
    jobs: 75,
    salary: 68,
    loved: 67,
    learning: 'Easy',
    bestFor: 'AI/ML, Data Science',
  },
  {
    name: 'TypeScript',
    logo: '📘',
    color: '#3178C6',
    popularity: 38,
    jobs: 70,
    salary: 78,
    loved: 73,
    learning: 'Moderate',
    bestFor: 'Enterprise Web',
  },
  {
    name: 'Rust',
    logo: '🦀',
    color: '#f97316',
    popularity: 13,
    jobs: 25,
    salary: 92,
    loved: 87,
    learning: 'Hard',
    bestFor: 'Systems, WASM',
  },
  {
    name: 'Go',
    logo: '🐹',
    color: '#00ADD8',
    popularity: 14,
    jobs: 45,
    salary: 85,
    loved: 62,
    learning: 'Moderate',
    bestFor: 'Backend, DevOps',
  },
  {
    name: 'Java',
    logo: '☕',
    color: '#ED8B00',
    popularity: 35,
    jobs: 80,
    salary: 70,
    loved: 45,
    learning: 'Moderate',
    bestFor: 'Enterprise, Android',
  },
];

export default function Slide27({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="2025 language landscape at a glance"
      >
        Language Popularity Dashboard
      </SlideTitle>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
        {languages.map((lang, i) => (
          <motion.div
            key={lang.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="p-4 h-full" glowColor={`${lang.color}20`}>
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{lang.logo}</span>
                <div>
                  <h4 className="font-semibold">{lang.name}</h4>
                  <p className="text-xs text-white/50">{lang.bestFor}</p>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="text-center">
                  <RadialProgress
                    value={lang.popularity}
                    max={100}
                    size={50}
                    color={lang.color}
                    label=""
                  />
                  <p className="text-[10px] text-white/50 mt-1">Popularity</p>
                </div>
                <div className="text-center">
                  <RadialProgress
                    value={lang.loved}
                    max={100}
                    size={50}
                    color="#ec4899"
                    label=""
                  />
                  <p className="text-[10px] text-white/50 mt-1">❤️ Loved</p>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-white/50 flex items-center gap-1">
                    <Briefcase className="w-3 h-3" /> Jobs
                  </span>
                  <div className="flex-1 mx-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.jobs}%` }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                    />
                  </div>
                  <span className="text-white/70 w-8 text-right">{lang.jobs}%</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-white/50 flex items-center gap-1">
                    <DollarSign className="w-3 h-3" /> Pay
                  </span>
                  <div className="flex-1 mx-2 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-matrix-green-400"
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.salary}%` }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                    />
                  </div>
                  <span className="text-white/70 w-8 text-right">{lang.salary}%</span>
                </div>
              </div>

              {/* Learning curve badge */}
              <div className="mt-3 text-center">
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  lang.learning === 'Easy' 
                    ? 'bg-matrix-green-500/20 text-matrix-green-400' 
                    : lang.learning === 'Hard'
                    ? 'bg-red-500/20 text-red-400'
                    : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {lang.learning} to learn
                </span>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Legend */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-white/5 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex justify-center gap-6 text-xs text-white/60">
          <span className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-cyber-violet-400" /> Popularity: Stack Overflow Survey
          </span>
          <span className="flex items-center gap-1">
            <Heart className="w-4 h-4 text-neon-pink-400" /> Loved: Developer satisfaction
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="w-4 h-4 text-matrix-green-400" /> Jobs: LinkedIn postings
          </span>
        </div>
      </motion.div>
    </SlideLayout>
  );
}
