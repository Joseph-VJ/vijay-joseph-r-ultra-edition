import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Layout, Layers, Zap, RefreshCw, Code, Palette } from 'lucide-react';

const topics = [
  { icon: Layout, label: 'React Deep Dive', desc: 'Fiber, reconciliation, hooks' },
  { icon: Layers, label: 'Vue Internals', desc: 'Reactivity, virtual DOM, composition' },
  { icon: Zap, label: 'Svelte & Solid', desc: 'Compile-time magic vs signals' },
  { icon: RefreshCw, label: 'State Management', desc: 'Redux, Zustand, Pinia, signals' },
  { icon: Code, label: 'Meta-Frameworks', desc: 'Next.js, Nuxt, SvelteKit' },
  { icon: Palette, label: 'Styling Solutions', desc: 'CSS-in-JS, Tailwind, CSS Modules' },
];

export default function Slide81({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 0.8 }}
        >
          <Layout className="w-24 h-24 text-cyber-violet-400 mb-6" />
        </motion.div>

        <SlideTitle
          subtitle="React, Vue, Svelte, Solid & Meta-Frameworks"
        >
          Section 7: Frontend Frameworks Deep Dive
        </SlideTitle>

        <motion.p
          className="text-center text-lg text-white/70 max-w-3xl mx-auto mt-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Explore the internals of modern frontend frameworks—from React Fiber to Svelte's 
          compile-time approach to Solid's fine-grained reactivity.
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

        {/* Animated framework logos */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: ['#61DAFB', '#42B883', '#FF3E00', '#2C4F7C', '#000000'][i % 5],
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.2, 0.5, 0.2],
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
