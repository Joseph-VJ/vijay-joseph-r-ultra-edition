import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, FeatureCard } from '@/components/ui';
import { Code, Layers, Cpu, Zap, Target, BookOpen, Users, Rocket } from 'lucide-react';

const portfolioElements = [
  {
    title: 'Complex Full-Stack App',
    description: 'Build something non-trivial: real-time features, auth, payments, deployment',
    icon: <Layers className="w-6 h-6" />,
    color: '#8b5cf6',
    examples: ['SaaS dashboard', 'Real-time collab tool', 'E-commerce platform'],
  },
  {
    title: 'Open Source Contribution',
    description: 'Contribute to projects you use. Fix bugs, add features, improve docs.',
    icon: <Code className="w-6 h-6" />,
    color: '#10b981',
    examples: ['Bug fixes', 'Feature PRs', 'Documentation'],
  },
  {
    title: 'Systems/Performance Project',
    description: 'Show you understand what happens under the hood',
    icon: <Cpu className="w-6 h-6" />,
    color: '#ec4899',
    examples: ['Database from scratch', 'HTTP server', 'Compiler/interpreter'],
  },
  {
    title: 'AI-Integrated Tool',
    description: 'Build something that leverages AI APIs meaningfully',
    icon: <Zap className="w-6 h-6" />,
    color: '#f59e0b',
    examples: ['RAG application', 'AI agent', 'Code analyzer'],
  },
];

const quickWins = [
  '📝 Clean, well-documented README files',
  '🧪 Tests! Even basic coverage shows professionalism',
  '🚀 Live demos with proper deployment',
  '📊 Performance benchmarks and optimizations',
  '🎥 Video walkthroughs for complex features',
  '📈 Analytics/metrics dashboards',
];

export default function Slide10({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Building a portfolio that actually gets you interviews"
      >
        The Portfolio That Lands Jobs
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
        {/* Portfolio elements */}
        {portfolioElements.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
          >
            <GlassCard className="p-5 h-full" glowColor={`${item.color}20`}>
              <div className="flex items-start gap-4">
                <div 
                  className="p-3 rounded-xl"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <span style={{ color: item.color }}>{item.icon}</span>
                </div>
                
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{item.title}</h4>
                  <p className="text-sm text-white/60 mb-3">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {item.examples.map((example, j) => (
                      <span 
                        key={j}
                        className="text-xs px-2 py-1 rounded-full bg-white/5 text-white/50"
                      >
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}

        {/* Quick wins */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-matrix-green-400" />
              Quick Wins That Make You Stand Out
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {quickWins.map((win, i) => (
                <motion.div
                  key={i}
                  className="p-3 rounded-lg bg-white/[0.02] border border-white/5 text-sm text-white/80"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.05 }}
                >
                  {win}
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        {/* Pro tip */}
        <motion.div
          className="lg:col-span-2 p-4 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 to-matrix-green-500/10 border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <p className="text-center">
            <span className="text-cyber-violet-400 font-semibold">Vijay's Rule:</span>{' '}
            <span className="text-white/80">
              One exceptional project beats ten mediocre ones. Go deep, not wide.
            </span>
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
}
