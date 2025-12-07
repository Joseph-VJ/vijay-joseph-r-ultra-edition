import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Layers, Database, Cloud, Zap, Network, Server, GitBranch, Shield } from 'lucide-react';

export default function Slide121({ isActive }: { isActive: boolean }) {
  const [activeIcon, setActiveIcon] = useState(0);

  const sectionTopics = [
    { icon: Layers, label: 'Architecture Patterns', color: '#8B5CF6' },
    { icon: Network, label: 'Microservices', color: '#3B82F6' },
    { icon: Zap, label: 'Event-Driven', color: '#F59E0B' },
    { icon: Database, label: 'Data Patterns', color: '#10b981' },
    { icon: Cloud, label: 'Distributed Systems', color: '#EC4899' },
    { icon: Server, label: 'Scalability', color: '#06B6D4' },
    { icon: GitBranch, label: 'API Design', color: '#8B5CF6' },
    { icon: Shield, label: 'Reliability', color: '#EF4444' },
  ];

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setActiveIcon(prev => (prev + 1) % sectionTopics.length);
    }, 800);
    return () => clearInterval(interval);
  }, [isActive, sectionTopics.length]);

  return (
    <SlideLayout className="flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="w-full h-full opacity-10">
          <defs>
            <pattern id="archGrid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="url(#archGradient)" strokeWidth="0.5" />
            </pattern>
            <linearGradient id="archGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#archGrid)" />
        </svg>
      </div>

      {/* Floating architecture icons */}
      {sectionTopics.map((topic, i) => {
        const Icon = topic.icon;
        const angle = (i / sectionTopics.length) * Math.PI * 2;
        const radius = 280;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        return (
          <motion.div
            key={topic.label}
            className="absolute"
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: activeIcon === i ? 1 : 0.4,
              scale: activeIcon === i ? 1.3 : 1,
            }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="p-4 rounded-xl"
              style={{
                backgroundColor: `${topic.color}20`,
                border: `2px solid ${topic.color}`,
                boxShadow: activeIcon === i ? `0 0 30px ${topic.color}60` : 'none',
              }}
              animate={activeIcon === i ? { y: [0, -10, 0] } : {}}
              transition={{ duration: 1, repeat: activeIcon === i ? Infinity : 0 }}
            >
              <Icon className="w-8 h-8" style={{ color: topic.color }} />
            </motion.div>
            <motion.div
              className="text-xs text-center mt-2 font-medium"
              style={{ color: topic.color }}
              animate={{ opacity: activeIcon === i ? 1 : 0.5 }}
            >
              {topic.label}
            </motion.div>
          </motion.div>
        );
      })}

      {/* Center content */}
      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="text-8xl font-black mb-6"
          style={{
            background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #10b981 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          animate={{
            textShadow: [
              '0 0 20px rgba(139, 92, 246, 0.5)',
              '0 0 40px rgba(59, 130, 246, 0.5)',
              '0 0 20px rgba(16, 185, 129, 0.5)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          SECTION 9
        </motion.div>

        <motion.h1
          className="text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            System Design & Architecture
          </span>
        </motion.h1>

        <motion.p
          className="text-xl text-white/60 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Building Scalable, Resilient, and Maintainable Systems
        </motion.p>

        <motion.div
          className="flex items-center justify-center gap-3 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <GlassCard className="px-4 py-2">
            <span className="text-sm text-white/60">Slides</span>
            <span className="text-lg font-bold text-primary-400 ml-2">121-140</span>
          </GlassCard>
          <GlassCard className="px-4 py-2">
            <span className="text-sm text-white/60">Topics</span>
            <span className="text-lg font-bold text-matrix-400 ml-2">20 Deep Dives</span>
          </GlassCard>
        </motion.div>
      </motion.div>

      {/* Connecting lines animation */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        {sectionTopics.map((_, i) => {
          const angle1 = (i / sectionTopics.length) * Math.PI * 2;
          const angle2 = ((i + 1) / sectionTopics.length) * Math.PI * 2;
          const radius = 280;
          const x1 = 50 + (Math.cos(angle1) * radius) / 10;
          const y1 = 50 + (Math.sin(angle1) * radius) / 6;
          const x2 = 50 + (Math.cos(angle2) * radius) / 10;
          const y2 = 50 + (Math.sin(angle2) * radius) / 6;

          return (
            <motion.line
              key={i}
              x1={`${x1}%`}
              y1={`${y1}%`}
              x2={`${x2}%`}
              y2={`${y2}%`}
              stroke="url(#archGradient)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.3 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
            />
          );
        })}
      </svg>
    </SlideLayout>
  );
}
