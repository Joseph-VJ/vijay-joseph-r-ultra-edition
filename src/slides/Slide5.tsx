import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, RadialProgress, CountUp } from '@/components/ui';
import { Shield, Brain, Wrench, Cloud, Lock, Cpu } from 'lucide-react';

const aiProofRoles = [
  {
    role: 'Systems Architect',
    aiRisk: 8,
    reasoning: 'Requires deep understanding of tradeoffs, business context, and novel problem solving',
    icon: <Wrench className="w-6 h-6" />,
    color: '#10b981',
  },
  {
    role: 'Security Engineer',
    aiRisk: 12,
    reasoning: 'Adversarial thinking, ethical judgment, and real-world attack surface knowledge',
    icon: <Shield className="w-6 h-6" />,
    color: '#22c55e',
  },
  {
    role: 'ML/AI Engineer',
    aiRisk: 15,
    reasoning: 'Ironic, but expertise in building AI makes you irreplaceable',
    icon: <Brain className="w-6 h-6" />,
    color: '#84cc16',
  },
  {
    role: 'Platform/Infra',
    aiRisk: 18,
    reasoning: 'Complex distributed systems require human debugging and design',
    icon: <Cloud className="w-6 h-6" />,
    color: '#eab308',
  },
  {
    role: 'Embedded/Systems',
    aiRisk: 22,
    reasoning: 'Hardware constraints and real-time requirements need human expertise',
    icon: <Cpu className="w-6 h-6" />,
    color: '#f59e0b',
  },
];

const atRiskRoles = [
  { role: 'Junior Frontend Dev', risk: 75, color: '#ef4444' },
  { role: 'WordPress Developer', risk: 82, color: '#dc2626' },
  { role: 'Basic CRUD Backend', risk: 68, color: '#f97316' },
  { role: 'Manual QA Tester', risk: 85, color: '#b91c1c' },
  { role: 'Documentation Writer', risk: 72, color: '#ea580c' },
];

export default function Slide5({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Which roles will thrive vs. struggle in the AI era"
      >
        AI-Proof vs. At-Risk Roles
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* AI-Proof roles */}
        <GlassCard className="p-6" glowColor="rgba(16, 185, 129, 0.3)" delay={0.2}>
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-5 h-5 text-matrix-green-400" />
            <h3 className="text-lg font-semibold text-matrix-green-400">AI-Proof Roles</h3>
          </div>
          
          <div className="space-y-4">
            {aiProofRoles.map((item, i) => (
              <motion.div
                key={item.role}
                className="flex items-start gap-4 p-3 rounded-lg bg-white/[0.02] border border-white/5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <RadialProgress
                  value={100 - item.aiRisk}
                  size={50}
                  strokeWidth={4}
                  color={item.color}
                  delay={0.5 + i * 0.1}
                >
                  <span className="text-xs font-mono">{item.aiRisk}%</span>
                </RadialProgress>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span style={{ color: item.color }}>{item.icon}</span>
                    <span className="font-medium">{item.role}</span>
                  </div>
                  <p className="text-xs text-white/50">{item.reasoning}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* At-Risk roles */}
        <GlassCard className="p-6" glowColor="rgba(239, 68, 68, 0.3)" delay={0.3}>
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ⚠️
            </motion.div>
            <h3 className="text-lg font-semibold text-red-400">At-Risk Roles</h3>
          </div>
          
          <div className="space-y-4">
            {atRiskRoles.map((item, i) => (
              <motion.div
                key={item.role}
                className="space-y-2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/80">{item.role}</span>
                  <span className="text-sm font-mono" style={{ color: item.color }}>
                    <CountUp end={item.risk} delay={0.6 + i * 0.1} />%
                  </span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.risk}%` }}
                    transition={{ delay: 0.6 + i * 0.1, duration: 0.8 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            className="mt-6 p-3 rounded-lg bg-red-500/10 border border-red-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p className="text-xs text-red-400/80">
              <strong>Warning:</strong> Roles focused on repetitive, template-based work are 
              most vulnerable to AI replacement by 2027.
            </p>
          </motion.div>
        </GlassCard>

        {/* Key takeaway */}
        <motion.div
          className="lg:col-span-2 p-4 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 via-neon-pink-500/10 to-matrix-green-500/10 border border-white/10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          <p className="text-center text-white/80">
            <strong className="gradient-text">The Formula:</strong> Deep systems knowledge + 
            AI fluency + business context = <span className="text-matrix-green-400">Maximum Job Security</span>
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
