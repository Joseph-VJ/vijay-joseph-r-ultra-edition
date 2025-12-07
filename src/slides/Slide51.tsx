import { motion } from 'framer-motion';
import { SlideLayout, GlassCard } from '@/components/ui';
import { Server, Zap, Globe, Layers } from 'lucide-react';

export default function Slide51({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 15 }}
          className="mb-8"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-matrix-green-500 to-cyber-violet-500 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-matrix-green-500 to-cyber-violet-500 flex items-center justify-center">
              <Server className="w-16 h-16 text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h2 className="text-xl text-matrix-green-400 font-mono mb-2">
            SECTION 05
          </h2>
          <h1 className="text-5xl md:text-7xl font-black mb-4 bg-gradient-to-r from-matrix-green-400 via-cyber-violet-400 to-neon-pink-400 bg-clip-text text-transparent">
            BACKEND RUNTIMES
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Node.js • Deno • Bun • Runtime Internals
          </p>
        </motion.div>

        {/* Topic cards */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {[
            { icon: Zap, title: 'Node.js', subtitle: 'V8 + libuv', color: '#10b981' },
            { icon: Globe, title: 'Deno', subtitle: 'Secure by default', color: '#8b5cf6' },
            { icon: Layers, title: 'Bun', subtitle: 'All-in-one', color: '#f59e0b' },
            { icon: Server, title: 'Internals', subtitle: 'Event loops', color: '#ec4899' },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <GlassCard
                key={item.title}
                className="p-4 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.6 + i * 0.1, type: 'spring' }}
                >
                  <Icon 
                    className="w-8 h-8 mx-auto mb-2" 
                    style={{ color: item.color }} 
                  />
                  <div className="font-bold" style={{ color: item.color }}>
                    {item.title}
                  </div>
                  <div className="text-xs text-white/50">{item.subtitle}</div>
                </motion.div>
              </GlassCard>
            );
          })}
        </motion.div>

        {/* Slide range */}
        <motion.div
          className="mt-8 text-sm text-white/40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Slides 51-70
        </motion.div>
      </div>
    </SlideLayout>
  );
}
