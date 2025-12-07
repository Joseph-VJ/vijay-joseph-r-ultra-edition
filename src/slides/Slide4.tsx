import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, AnimatedBarChart } from '@/components/ui';

const salaryData = {
  sanFrancisco: [
    { label: 'Junior (0-2 yrs)', value: 145000, color: '#8b5cf6' },
    { label: 'Mid (2-5 yrs)', value: 195000, color: '#a855f7' },
    { label: 'Senior (5-8 yrs)', value: 265000, color: '#c084fc' },
    { label: 'Staff (8+ yrs)', value: 350000, color: '#d8b4fe' },
    { label: 'Principal', value: 450000, color: '#e9d5ff' },
  ],
  remote: [
    { label: 'Junior (0-2 yrs)', value: 85000, color: '#10b981' },
    { label: 'Mid (2-5 yrs)', value: 125000, color: '#34d399' },
    { label: 'Senior (5-8 yrs)', value: 175000, color: '#6ee7b7' },
    { label: 'Staff (8+ yrs)', value: 225000, color: '#a7f3d0' },
    { label: 'Principal', value: 300000, color: '#d1fae5' },
  ],
};

const topCompanies = [
  { name: 'Netflix', tc: '$650K', level: 'L5', color: '#e50914' },
  { name: 'Google', tc: '$580K', level: 'L6', color: '#4285f4' },
  { name: 'Meta', tc: '$550K', level: 'E6', color: '#0668e1' },
  { name: 'Apple', tc: '$520K', level: 'ICT5', color: '#a3a3a3' },
  { name: 'OpenAI', tc: '$500K', level: 'L4', color: '#00a67e' },
];

export default function Slide4({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Total Compensation breakdown by location and experience"
      >
        Salary Heatmap 2025
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* SF Bay Area */}
        <GlassCard className="p-6" glowColor="rgba(139, 92, 246, 0.3)" delay={0.2}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-cyber-violet-500" />
            <h3 className="text-lg font-semibold">SF Bay Area / NYC</h3>
            <span className="text-xs text-white/40 ml-auto">On-site</span>
          </div>
          <AnimatedBarChart
            data={salaryData.sanFrancisco}
            showValues
            unit=""
            delay={0.4}
          />
        </GlassCard>

        {/* Remote Global */}
        <GlassCard className="p-6" glowColor="rgba(16, 185, 129, 0.3)" delay={0.3}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full bg-matrix-green-500" />
            <h3 className="text-lg font-semibold">Remote / Global</h3>
            <span className="text-xs text-white/40 ml-auto">Distributed</span>
          </div>
          <AnimatedBarChart
            data={salaryData.remote}
            showValues
            unit=""
            delay={0.5}
          />
        </GlassCard>

        {/* Top paying companies */}
        <GlassCard className="p-6 lg:col-span-2" glowColor="rgba(236, 72, 153, 0.2)" delay={0.6}>
          <h3 className="text-lg font-semibold mb-6">🏆 Top Total Compensation (2025)</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {topCompanies.map((company, i) => (
              <motion.div
                key={company.name}
                className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/5"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div 
                  className="text-2xl font-bold mb-1"
                  style={{ color: company.color }}
                >
                  {company.tc}
                </div>
                <div className="text-sm font-medium text-white/80">{company.name}</div>
                <div className="text-xs text-white/40 mt-1">{company.level}</div>
              </motion.div>
            ))}
          </div>
          
          <motion.p 
            className="text-sm text-white/50 mt-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            * TC includes base salary, stock grants (annualized), and sign-on bonuses
          </motion.p>
        </GlassCard>
      </div>
    </SlideLayout>
  );
}
