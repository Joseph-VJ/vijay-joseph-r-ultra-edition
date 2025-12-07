import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { TestTube, CheckCircle, Bug, Zap, Shield, Gauge, Target, Award } from 'lucide-react';

export default function Slide141({ isActive }: { isActive: boolean }) {
  const [activeIcon, setActiveIcon] = useState(0);

  const icons = [
    { Icon: TestTube, label: 'Unit Testing', color: '#10b981' },
    { Icon: Bug, label: 'Debugging', color: '#EF4444' },
    { Icon: Zap, label: 'Performance', color: '#F59E0B' },
    { Icon: Shield, label: 'Security', color: '#8B5CF6' },
    { Icon: Gauge, label: 'Monitoring', color: '#3B82F6' },
    { Icon: Target, label: 'Coverage', color: '#EC4899' },
    { Icon: CheckCircle, label: 'CI/CD', color: '#14B8A6' },
    { Icon: Award, label: 'Quality', color: '#F97316' },
  ];

  useEffect(() => {
    if (!isActive) {
      setActiveIcon(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveIcon(prev => (prev + 1) % icons.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, icons.length]);

  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        {/* Section Number */}
        <motion.div
          className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-500 via-matrix-400 to-neon-500 mb-4"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          SECTION 10
        </motion.div>

        {/* Main Title */}
        <motion.h1
          className="text-5xl font-black text-center mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className="text-white">Testing & </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-400 to-violet-400">
            Quality Assurance
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-xl text-white/60 text-center max-w-2xl mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Building Bulletproof Software Through Comprehensive Testing Strategies
        </motion.p>

        {/* Animated Icons Circle */}
        <div className="relative w-80 h-80">
          {/* Center Logo */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-500/20 to-blue-500/20 border-2 border-green-500/50 flex items-center justify-center">
              <TestTube className="w-16 h-16 text-green-400" />
            </div>
          </motion.div>

          {/* Orbiting Icons */}
          {icons.map((item, i) => {
            const angle = (i * 360) / icons.length;
            const radius = 140;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;
            const Icon = item.Icon;

            return (
              <motion.div
                key={item.label}
                className="absolute"
                style={{
                  left: '50%',
                  top: '50%',
                  marginLeft: -24,
                  marginTop: -24,
                }}
                initial={{ x, y, scale: 0 }}
                animate={{
                  x,
                  y,
                  scale: activeIcon === i ? 1.3 : 1,
                  opacity: activeIcon === i ? 1 : 0.6,
                }}
                transition={{
                  x: { duration: 0.5 },
                  y: { duration: 0.5 },
                  scale: { duration: 0.3 },
                }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${item.color}20`,
                    border: `2px solid ${item.color}`,
                    boxShadow: activeIcon === i ? `0 0 20px ${item.color}` : 'none',
                  }}
                  animate={activeIcon === i ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.5, repeat: activeIcon === i ? Infinity : 0 }}
                >
                  <Icon className="w-6 h-6" style={{ color: item.color }} />
                </motion.div>
                
                {activeIcon === i && (
                  <motion.div
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="text-xs font-semibold" style={{ color: item.color }}>
                      {item.label}
                    </span>
                  </motion.div>
                )}
              </motion.div>
            );
          })}

          {/* Connecting Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {icons.map((_, i) => {
              const angle1 = (i * 360) / icons.length;
              const angle2 = ((i + 1) * 360) / icons.length;
              const radius = 140;
              const x1 = 160 + Math.cos((angle1 * Math.PI) / 180) * radius;
              const y1 = 160 + Math.sin((angle1 * Math.PI) / 180) * radius;
              const x2 = 160 + Math.cos((angle2 * Math.PI) / 180) * radius;
              const y2 = 160 + Math.sin((angle2 * Math.PI) / 180) * radius;

              return (
                <motion.line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.3 }}
                />
              );
            })}
          </svg>
        </div>

        {/* Topics Preview */}
        <motion.div
          className="mt-8 flex gap-4 flex-wrap justify-center max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          {[
            'Unit Testing',
            'Integration Testing',
            'E2E Testing',
            'TDD & BDD',
            'Mocking & Stubbing',
            'Test Coverage',
            'Performance Testing',
            'Security Testing',
          ].map((topic, i) => (
            <motion.span
              key={topic}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/60"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            >
              {topic}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SlideLayout>
  );
}
