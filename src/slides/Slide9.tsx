import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, ProgressRing } from '@/components/ui';
import { Briefcase, GraduationCap, Code2, Users } from 'lucide-react';

const hiringCriteria = [
  { criteria: 'Practical Skills', weight: 35, color: '#8b5cf6', icon: <Code2 className="w-5 h-5" /> },
  { criteria: 'Problem Solving', weight: 30, color: '#10b981', icon: <Briefcase className="w-5 h-5" /> },
  { criteria: 'System Design', weight: 20, color: '#ec4899', icon: <Users className="w-5 h-5" /> },
  { criteria: 'Formal Education', weight: 15, color: '#f59e0b', icon: <GraduationCap className="w-5 h-5" /> },
];

const interviewTrends = [
  { year: '2020', leetcode: 70, systemDesign: 20, practical: 10 },
  { year: '2022', leetcode: 55, systemDesign: 30, practical: 15 },
  { year: '2024', leetcode: 40, systemDesign: 35, practical: 25 },
  { year: '2025', leetcode: 30, systemDesign: 35, practical: 35 },
];

const whatMatters = [
  { item: 'Open source contributions', impact: 'High', trend: '↑' },
  { item: 'Side projects / portfolio', impact: 'High', trend: '↑' },
  { item: 'AI tool proficiency', impact: 'Critical', trend: '↑↑' },
  { item: 'LeetCode grinding', impact: 'Medium', trend: '↓' },
  { item: 'CS degree (alone)', impact: 'Low', trend: '↓↓' },
  { item: 'Years of experience', impact: 'Medium', trend: '→' },
];

export default function Slide9({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="What top companies actually look for in 2025"
      >
        What Gets You Hired
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Hiring criteria breakdown */}
        <GlassCard className="p-6" delay={0.2}>
          <h3 className="text-lg font-semibold mb-6">Hiring Weight Distribution</h3>
          
          <div className="flex justify-center mb-6">
            <ProgressRing
              segments={hiringCriteria.map(c => ({ value: c.weight, color: c.color, label: c.criteria }))}
              size={160}
              strokeWidth={24}
              delay={0.4}
            />
          </div>
          
          <div className="space-y-3">
            {hiringCriteria.map((item, i) => (
              <motion.div
                key={item.criteria}
                className="flex items-center justify-between"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-white/70">{item.criteria}</span>
                </div>
                <span className="text-sm font-bold" style={{ color: item.color }}>
                  {item.weight}%
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Interview format evolution */}
        <GlassCard className="p-6" delay={0.3}>
          <h3 className="text-lg font-semibold mb-6">Interview Format Evolution</h3>
          
          <div className="space-y-4">
            {interviewTrends.map((year, i) => (
              <motion.div
                key={year.year}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="text-sm font-mono text-white/50 mb-2">{year.year}</div>
                <div className="flex h-6 rounded-lg overflow-hidden">
                  <motion.div
                    className="bg-red-500/80 flex items-center justify-center text-[10px]"
                    initial={{ width: 0 }}
                    animate={{ width: `${year.leetcode}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                  >
                    LC
                  </motion.div>
                  <motion.div
                    className="bg-blue-500/80 flex items-center justify-center text-[10px]"
                    initial={{ width: 0 }}
                    animate={{ width: `${year.systemDesign}%` }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                  >
                    SD
                  </motion.div>
                  <motion.div
                    className="bg-matrix-green-500/80 flex items-center justify-center text-[10px]"
                    initial={{ width: 0 }}
                    animate={{ width: `${year.practical}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                  >
                    Practical
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="flex justify-center gap-4 mt-4 text-xs">
            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-red-500 rounded" /> LeetCode</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500 rounded" /> System Design</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 bg-matrix-green-500 rounded" /> Practical</span>
          </div>
        </GlassCard>

        {/* What actually matters */}
        <GlassCard className="p-6" delay={0.4}>
          <h3 className="text-lg font-semibold mb-6">What Actually Matters</h3>
          
          <div className="space-y-3">
            {whatMatters.map((item, i) => (
              <motion.div
                key={item.item}
                className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02]"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.08 }}
              >
                <span className="text-sm text-white/80">{item.item}</span>
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    item.impact === 'Critical' ? 'bg-cyber-violet-500/20 text-cyber-violet-400' :
                    item.impact === 'High' ? 'bg-matrix-green-500/20 text-matrix-green-400' :
                    item.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {item.impact}
                  </span>
                  <span className={`text-lg ${
                    item.trend.includes('↑') ? 'text-matrix-green-400' :
                    item.trend.includes('↓') ? 'text-red-400' :
                    'text-white/40'
                  }`}>
                    {item.trend}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
