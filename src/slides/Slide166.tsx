import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Brain, Cpu, Sparkles, Zap, Database, Network, Bot, Code } from 'lucide-react';

export default function Slide166({ isActive }: { isActive: boolean }) {
  const [activeNode, setActiveNode] = useState(0);

  const aiConcepts = [
    { icon: <Brain className="w-8 h-8" />, label: 'ML Models', color: '#8B5CF6' },
    { icon: <Database className="w-8 h-8" />, label: 'Training Data', color: '#3b82f6' },
    { icon: <Network className="w-8 h-8" />, label: 'Neural Networks', color: '#22c55e' },
    { icon: <Bot className="w-8 h-8" />, label: 'AI Assistants', color: '#f59e0b' },
    { icon: <Code className="w-8 h-8" />, label: 'Code Generation', color: '#ec4899' },
    { icon: <Sparkles className="w-8 h-8" />, label: 'LLMs', color: '#10b981' },
  ];

  useEffect(() => {
    if (!isActive) {
      setActiveNode(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveNode(prev => (prev + 1) % aiConcepts.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, aiConcepts.length]);

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Neural network background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => {
          const x1 = Math.random() * 100;
          const y1 = Math.random() * 100;
          const x2 = Math.random() * 100;
          const y2 = Math.random() * 100;
          
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${x1}%`,
                top: `${y1}%`,
                width: '2px',
                height: `${Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)}%`,
                background: 'linear-gradient(to bottom, rgba(139, 92, 246, 0.1), transparent)',
                transform: `rotate(${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI}deg)`,
                transformOrigin: 'top left',
              }}
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2 + Math.random() * 2, delay: i * 0.1, repeat: Infinity }}
            />
          );
        })}
        
        {/* Floating nodes */}
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-violet-500/30"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 2 + Math.random() * 2, delay: i * 0.2, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Central brain animation */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        <motion.div
          className="relative"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          {/* Rotating rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              className="absolute rounded-full border-2"
              style={{
                width: `${ring * 80 + 120}px`,
                height: `${ring * 80 + 120}px`,
                left: `${-ring * 40}px`,
                top: `${-ring * 40}px`,
                borderColor: ring === 1 ? '#8B5CF6' : ring === 2 ? '#10b981' : '#ec4899',
                opacity: 0.3,
              }}
              animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 15 + ring * 5, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Central brain */}
          <motion.div
            className="w-32 h-32 rounded-2xl bg-gradient-to-br from-violet-500 via-purple-600 to-pink-500 flex items-center justify-center shadow-2xl relative"
            animate={{
              boxShadow: [
                '0 0 40px rgba(139, 92, 246, 0.4)',
                '0 0 80px rgba(236, 72, 153, 0.6)',
                '0 0 40px rgba(139, 92, 246, 0.4)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Brain className="w-16 h-16 text-white" />
            
            {/* Pulse effect */}
            <motion.div
              className="absolute inset-0 rounded-2xl border-2 border-white/30"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>

          {/* Orbiting AI concepts */}
          {aiConcepts.map((item, i) => {
            const angle = (i / aiConcepts.length) * Math.PI * 2;
            const radius = 160;
            return (
              <motion.div
                key={item.label}
                className="absolute"
                style={{
                  left: Math.cos(angle) * radius + 48,
                  top: Math.sin(angle) * radius + 48,
                }}
                animate={{
                  scale: activeNode === i ? 1.3 : 1,
                  opacity: activeNode === i ? 1 : 0.5,
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-14 h-14 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${item.color}20`,
                    border: `2px solid ${item.color}`,
                    color: item.color,
                  }}
                  animate={activeNode === i ? {
                    boxShadow: [`0 0 20px ${item.color}60`, `0 0 40px ${item.color}80`, `0 0 20px ${item.color}60`],
                  } : {}}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  {item.icon}
                </motion.div>
                <div 
                  className="text-[10px] text-center mt-1 font-semibold"
                  style={{ color: item.color }}
                >
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Title */}
        <motion.div
          className="mt-32 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="text-sm text-violet-400 font-semibold tracking-widest mb-2">
            SECTION 12
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400 bg-clip-text text-transparent mb-4">
            AI & ML INTEGRATION
          </h1>
          <p className="text-xl text-white/60">
            Leveraging Artificial Intelligence in Modern Applications
          </p>

          {/* AI stats */}
          <motion.div
            className="flex justify-center gap-8 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {[
              { value: '97%', label: 'Enterprises using AI' },
              { value: '$15.7T', label: 'AI market by 2030' },
              { value: '40%', label: 'Dev productivity gain' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.2 }}
              >
                <div className="text-2xl font-bold text-matrix-400">{stat.value}</div>
                <div className="text-[10px] text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* AI indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <GlassCard className="px-6 py-3 flex items-center gap-3">
          <Cpu className="w-5 h-5 text-violet-400" />
          <span className="text-sm text-white/70">
            The future is <span className="text-violet-400 font-semibold">AI-augmented</span> development
          </span>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
