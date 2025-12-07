import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { User, Trophy, Star, Sparkles, Crown, Zap, Heart, Award, Medal, Rocket, Code, Brain, Shield, Globe, Target, ChevronRight } from 'lucide-react';

export default function Slide179({ isActive }: { isActive: boolean }) {
  const [showName, setShowName] = useState(false);
  const [showTitle, setShowTitle] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; delay: number }[]>([]);

  useEffect(() => {
    if (!isActive) {
      setShowName(false);
      setShowTitle(false);
      setShowStats(false);
      setShowMessage(false);
      setParticles([]);
      return;
    }

    const nameTimeout = setTimeout(() => setShowName(true), 500);
    const titleTimeout = setTimeout(() => setShowTitle(true), 1200);
    const statsTimeout = setTimeout(() => setShowStats(true), 2000);
    const messageTimeout = setTimeout(() => setShowMessage(true), 3000);

    // Generate celebration particles
    const newParticles = Array.from({ length: 60 }).map((_, i) => ({
      id: i,
      x: 50 + (Math.random() - 0.5) * 80,
      y: 50 + (Math.random() - 0.5) * 80,
      delay: Math.random() * 2,
    }));
    setParticles(newParticles);

    return () => {
      clearTimeout(nameTimeout);
      clearTimeout(titleTimeout);
      clearTimeout(statsTimeout);
      clearTimeout(messageTimeout);
    };
  }, [isActive]);

  const colors = ['#8B5CF6', '#10b981', '#ec4899', '#f59e0b', '#3b82f6', '#ef4444'];

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Celebration particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: colors[particle.id % colors.length],
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            y: [0, -100],
            x: [(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 100],
          }}
          transition={{
            duration: 3,
            delay: particle.delay,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        />
      ))}

      {/* Radial gradient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)',
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Crown */}
        <motion.div
          initial={{ opacity: 0, y: -50, rotate: -20 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Crown className="w-20 h-20 text-yellow-400" />
          </motion.div>
        </motion.div>

        {/* Name */}
        <AnimatePresence>
          {showName && (
            <motion.div
              className="text-center mt-4"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <motion.h1
                className="text-6xl font-black bg-gradient-to-r from-violet-400 via-pink-400 to-yellow-400 text-transparent bg-clip-text"
                animate={{ 
                  backgroundPosition: ['0%', '100%', '0%'],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                style={{ backgroundSize: '200% 200%' }}
              >
                VIJAY JOSEPH R
              </motion.h1>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Title */}
        <AnimatePresence>
          {showTitle && (
            <motion.div
              className="mt-6 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Star className="w-6 h-6 text-yellow-400" />
              <span className="text-xl text-white/80">
                Ultra Edition Architect & Master Developer
              </span>
              <Star className="w-6 h-6 text-yellow-400" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats */}
        <AnimatePresence>
          {showStats && (
            <motion.div
              className="mt-10 grid grid-cols-5 gap-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {[
                { icon: <Code className="w-8 h-8" />, value: '180', label: 'Slides Created' },
                { icon: <Brain className="w-8 h-8" />, value: '12+', label: 'Topics Mastered' },
                { icon: <Sparkles className="w-8 h-8" />, value: '100+', label: 'Animations' },
                { icon: <Shield className="w-8 h-8" />, value: '50+', label: 'Code Examples' },
                { icon: <Trophy className="w-8 h-8" />, value: '∞', label: 'Knowledge Shared' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                >
                  <motion.div
                    className="flex justify-center mb-3 text-violet-400"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, delay: i * 0.2, repeat: Infinity, repeatDelay: 3 }}
                  >
                    {stat.icon}
                  </motion.div>
                  <div className="text-3xl font-black text-transparent bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-white/50 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              className="mt-12 max-w-2xl text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-8 bg-gradient-to-r from-violet-500/20 via-pink-500/20 to-yellow-500/20 border-2 border-yellow-500/30">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <Heart className="w-5 h-5 text-red-400" />
                  <span className="text-white/60 text-sm">A Personal Note</span>
                  <Heart className="w-5 h-5 text-red-400" />
                </div>
                <p className="text-lg text-white/90 italic">
                  "This presentation represents countless hours of learning, building, and pushing boundaries. 
                  May it serve as your comprehensive guide to becoming an exceptional developer. 
                  Remember: the code you write today shapes the technology of tomorrow."
                </p>
                <div className="mt-4 flex items-center justify-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <Rocket className="w-5 h-5 text-violet-400" />
                  </motion.div>
                  <span className="text-sm text-white/60">Keep Building. Keep Learning. Keep Growing.</span>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.5 }}
                  >
                    <Sparkles className="w-5 h-5 text-matrix-400" />
                  </motion.div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideLayout>
  );
}
