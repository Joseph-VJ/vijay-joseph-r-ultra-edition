import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart } from '@/components/ui';
import { Globe, TrendingUp } from 'lucide-react';

const regionData = [
  { label: '🇺🇸 United States', value: 195000, color: '#8b5cf6' },
  { label: '🇨🇭 Switzerland', value: 175000, color: '#a855f7' },
  { label: '🇦🇺 Australia', value: 135000, color: '#c084fc' },
  { label: '🇬🇧 UK', value: 120000, color: '#10b981' },
  { label: '🇩🇪 Germany', value: 110000, color: '#22c55e' },
  { label: '🇨🇦 Canada', value: 105000, color: '#34d399' },
  { label: '🇳🇱 Netherlands', value: 95000, color: '#f59e0b' },
  { label: '🇮🇳 India', value: 35000, color: '#ec4899' },
];

const emergingHubs = [
  { city: 'Dubai, UAE', growth: '+45%', avgSalary: '$95K', specialization: 'FinTech' },
  { city: 'Singapore', growth: '+38%', avgSalary: '$85K', specialization: 'AI/ML' },
  { city: 'Lisbon, Portugal', growth: '+52%', avgSalary: '$65K', specialization: 'Remote-first' },
  { city: 'Austin, TX', growth: '+42%', avgSalary: '$165K', specialization: 'Crypto/Web3' },
  { city: 'Miami, FL', growth: '+35%', avgSalary: '$155K', specialization: 'FinTech' },
];

const remoteStats = [
  { label: 'Fully Remote', value: 42, color: '#10b981' },
  { label: 'Hybrid', value: 35, color: '#f59e0b' },
  { label: 'On-site', value: 23, color: '#ef4444' },
];

export default function Slide7({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Where the best opportunities and talent are located"
      >
        Global Tech Hubs 2025
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Salary by region */}
        <GlassCard className="lg:col-span-2 p-6" delay={0.2}>
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-5 h-5 text-cyber-violet-400" />
            <h3 className="text-lg font-semibold">Average Senior Dev Salary by Region</h3>
          </div>
          
          <AnimatedBarChart
            data={regionData}
            showValues
            unit=""
            delay={0.3}
          />
        </GlassCard>

        {/* Remote work distribution */}
        <GlassCard className="p-6" delay={0.4}>
          <h3 className="text-lg font-semibold mb-6">Work Mode Distribution</h3>
          
          <div className="space-y-6">
            {remoteStats.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/70">{item.label}</span>
                  <span className="text-lg font-bold" style={{ color: item.color }}>
                    {item.value}%
                  </span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.p
            className="mt-6 text-xs text-white/40 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Remote-first is now the default for startups
          </motion.p>
        </GlassCard>

        {/* Emerging hubs */}
        <GlassCard className="lg:col-span-3 p-6" delay={0.6}>
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-5 h-5 text-matrix-green-400" />
            <h3 className="text-lg font-semibold">🚀 Emerging Tech Hubs (Fastest Growing)</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {emergingHubs.map((hub, i) => (
              <motion.div
                key={hub.city}
                className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                whileHover={{ scale: 1.02, borderColor: 'rgba(16, 185, 129, 0.3)' }}
              >
                <div className="text-matrix-green-400 font-bold text-lg mb-1">
                  {hub.growth}
                </div>
                <div className="font-medium text-white/90 mb-2">{hub.city}</div>
                <div className="text-sm text-cyber-violet-400">{hub.avgSalary}</div>
                <div className="text-xs text-white/40 mt-1">{hub.specialization}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
