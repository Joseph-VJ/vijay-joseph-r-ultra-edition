import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, SlideContent, GlassCard, StatCard, CountUp } from '@/components/ui';
import { TrendingUp, DollarSign, Globe, Cpu, Users, Zap } from 'lucide-react';

const stats = [
  {
    value: 28.7,
    suffix: 'M',
    label: 'Global Developers',
    icon: <Users className="w-5 h-5" />,
    color: '#8b5cf6',
    trend: { value: 8.2, isPositive: true },
  },
  {
    value: 195,
    prefix: '$',
    suffix: 'K',
    label: 'Avg. Senior TC (US)',
    icon: <DollarSign className="w-5 h-5" />,
    color: '#10b981',
    trend: { value: 12, isPositive: true },
  },
  {
    value: 73,
    suffix: '%',
    label: 'Remote Work Rate',
    icon: <Globe className="w-5 h-5" />,
    color: '#ec4899',
    trend: { value: 5, isPositive: true },
  },
  {
    value: 92,
    suffix: '%',
    label: 'Use AI Tools Daily',
    icon: <Cpu className="w-5 h-5" />,
    color: '#f59e0b',
    trend: { value: 45, isPositive: true },
  },
];

const topRoles = [
  { role: 'AI/ML Engineer', salary: '$185K', growth: '+32%', color: '#8b5cf6' },
  { role: 'Platform Engineer', salary: '$175K', growth: '+28%', color: '#10b981' },
  { role: 'Security Engineer', salary: '$165K', growth: '+24%', color: '#ec4899' },
  { role: 'Full-Stack (Rust)', salary: '$160K', growth: '+22%', color: '#f59e0b' },
  { role: 'DevOps/SRE', salary: '$155K', growth: '+18%', color: '#3b82f6' },
];

export default function Slide3({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The real numbers behind the code — 2025 snapshot"
        gradient
      >
        2025 Developer Economy
      </SlideTitle>

      <SlideContent columns={1} gap="lg">
        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
            >
              <GlassCard className="p-5" glowColor={`${stat.color}30`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/50 text-sm">{stat.label}</span>
                  <span style={{ color: stat.color }}>{stat.icon}</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-bold" style={{ color: stat.color }}>
                    {stat.prefix}
                    <CountUp end={stat.value} duration={1.5} delay={0.5 + i * 0.1} />
                    {stat.suffix}
                  </span>
                  <span className={`text-sm font-medium mb-1 ${stat.trend.isPositive ? 'text-matrix-green-400' : 'text-red-400'}`}>
                    {stat.trend.isPositive ? '+' : '-'}{stat.trend.value}%
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Top roles table */}
        <GlassCard className="p-6" delay={0.6}>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-matrix-green-400" />
            <span>Highest Paying AI-Proof Roles (2025)</span>
          </h3>
          
          <div className="space-y-3">
            {topRoles.map((item, i) => (
              <motion.div
                key={item.role}
                className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02] border border-white/5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className="w-2 h-8 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-medium">{item.role}</span>
                </div>
                <div className="flex items-center gap-6">
                  <span className="font-mono text-lg font-bold" style={{ color: item.color }}>
                    {item.salary}
                  </span>
                  <span className="text-matrix-green-400 text-sm font-medium w-12 text-right">
                    {item.growth}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Key insight */}
        <motion.div
          className="flex items-center gap-4 p-4 rounded-xl bg-cyber-violet-500/10 border border-cyber-violet-500/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <Zap className="w-8 h-8 text-cyber-violet-400 flex-shrink-0" />
          <p className="text-white/80">
            <strong className="text-cyber-violet-400">Key Insight:</strong> Engineers who combine AI expertise with 
            systems programming (Rust, Go, Zig) command the highest premiums and have the strongest job security.
          </p>
        </motion.div>
      </SlideContent>
    </SlideLayout>
  );
}
