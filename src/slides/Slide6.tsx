import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, TimelineItem } from '@/components/ui';

const timeline = [
  {
    year: '2024',
    title: 'AI Assistants Become Standard',
    description: 'GitHub Copilot, Cursor, and Claude reach 80%+ adoption in professional dev teams',
    color: '#8b5cf6',
  },
  {
    year: '2025',
    title: 'AI Agents Enter Workflow',
    description: 'Autonomous coding agents handle bug fixes, tests, and simple features independently',
    color: '#a855f7',
  },
  {
    year: '2026',
    title: 'Architecture AI Emerges',
    description: 'AI starts suggesting system designs, but humans still make final decisions',
    color: '#ec4899',
  },
  {
    year: '2027',
    title: 'Junior Role Transformation',
    description: 'Entry-level positions shift from "code writers" to "AI orchestrators"',
    color: '#f43f5e',
  },
  {
    year: '2028',
    title: 'Full-Stack Agents',
    description: 'AI can build complete features end-to-end, humans focus on strategy & review',
    color: '#f97316',
  },
  {
    year: '2030',
    title: 'The New Developer',
    description: 'Developers become "AI Directors" — defining intent, reviewing output, ensuring quality',
    color: '#10b981',
  },
];

const skillEvolution = [
  { skill: 'Prompt Engineering', now: 40, future: 95, color: '#8b5cf6' },
  { skill: 'Systems Design', now: 70, future: 90, color: '#10b981' },
  { skill: 'AI Model Understanding', now: 20, future: 85, color: '#ec4899' },
  { skill: 'Code Review & QA', now: 60, future: 88, color: '#f59e0b' },
  { skill: 'Low-level Programming', now: 30, future: 75, color: '#3b82f6' },
];

export default function Slide6({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="How developer work transforms from 2024 to 2030"
      >
        The AI Timeline
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 flex-1">
        {/* Timeline */}
        <GlassCard className="lg:col-span-3 p-6" delay={0.2}>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="text-2xl">📅</span>
            Developer Evolution Timeline
          </h3>
          
          <div className="space-y-1">
            {timeline.map((item, i) => (
              <TimelineItem
                key={item.year}
                year={item.year}
                title={item.title}
                description={item.description}
                color={item.color}
                isLast={i === timeline.length - 1}
                delay={0.4 + i * 0.15}
              />
            ))}
          </div>
        </GlassCard>

        {/* Skill evolution */}
        <GlassCard className="lg:col-span-2 p-6" delay={0.4}>
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <span className="text-2xl">📈</span>
            Skill Importance Shift
          </h3>
          
          <div className="space-y-5">
            {skillEvolution.map((item, i) => (
              <motion.div
                key={item.skill}
                className="space-y-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="text-white/80">{item.skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">{item.now}%</span>
                    <span className="text-white/40">→</span>
                    <span style={{ color: item.color }}>{item.future}%</span>
                  </div>
                </div>
                
                <div className="relative h-2 bg-white/5 rounded-full overflow-hidden">
                  {/* Now bar */}
                  <motion.div
                    className="absolute h-full bg-white/20 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.now}%` }}
                    transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                  />
                  {/* Future bar */}
                  <motion.div
                    className="absolute h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.future}%` }}
                    transition={{ delay: 1 + i * 0.1, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="mt-6 flex items-center justify-center gap-6 text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-white/20 rounded" />
              <span className="text-white/50">2024</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-cyber-violet-500 rounded" />
              <span className="text-white/50">2030</span>
            </div>
          </motion.div>
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
