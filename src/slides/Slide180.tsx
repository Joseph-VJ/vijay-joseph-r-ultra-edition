import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { SlideLayout } from '@/components/ui';
import { Trophy, Star, Sparkles, Crown, Zap, Heart, Rocket, Code, Brain, Shield, Globe, Target, Play, Music, Volume2 } from 'lucide-react';

export default function Slide180({ isActive }: { isActive: boolean }) {
  const [phase, setPhase] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);
  const [textIndex, setTextIndex] = useState(0);

  const finalTexts = [
    "THE",
    "ABSOLUTE",
    "TRUTH",
    "OF",
    "CODING",
  ];

  useEffect(() => {
    if (!isActive) {
      setPhase(0);
      setShowFireworks(false);
      setTextIndex(0);
      return;
    }

    // Animate through phases
    const phaseTimers = [
      setTimeout(() => setPhase(1), 500),
      setTimeout(() => setPhase(2), 1500),
      setTimeout(() => setPhase(3), 2500),
      setTimeout(() => setPhase(4), 3500),
      setTimeout(() => {
        setPhase(5);
        setShowFireworks(true);
      }, 4500),
    ];

    // Animate text
    const textTimer = setInterval(() => {
      setTextIndex(prev => {
        if (prev >= finalTexts.length - 1) {
          clearInterval(textTimer);
          return prev;
        }
        return prev + 1;
      });
    }, 300);

    return () => {
      phaseTimers.forEach(clearTimeout);
      clearInterval(textTimer);
    };
  }, [isActive, finalTexts.length]);

  // Fireworks generation
  const fireworks = showFireworks ? Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: ['#8B5CF6', '#10b981', '#ec4899', '#f59e0b', '#3b82f6', '#ef4444'][i % 6],
    delay: Math.random() * 2,
    size: 2 + Math.random() * 4,
  })) : [];

  return (
    <SlideLayout className="relative overflow-hidden bg-black">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.3) 0%, rgba(16, 185, 129, 0.1) 30%, transparent 70%)',
        }}
        animate={{
          opacity: [0.3, 0.7, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Fireworks */}
      {fireworks.map((fw) => (
        <motion.div
          key={fw.id}
          className="absolute rounded-full"
          style={{
            left: `${fw.x}%`,
            top: `${fw.y}%`,
            backgroundColor: fw.color,
            width: fw.size,
            height: fw.size,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
            y: [0, -100 - Math.random() * 100],
            x: [(Math.random() - 0.5) * 100, (Math.random() - 0.5) * 200],
          }}
          transition={{
            duration: 2 + Math.random(),
            delay: fw.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 2,
          }}
        />
      ))}

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10">
        {/* Crown with glow */}
        <motion.div
          initial={{ opacity: 0, y: -100, rotate: -30 }}
          animate={{ 
            opacity: phase >= 1 ? 1 : 0, 
            y: phase >= 1 ? 0 : -100, 
            rotate: 0 
          }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          <motion.div
            animate={phase >= 5 ? { 
              scale: [1, 1.2, 1], 
              rotate: [0, 10, -10, 0],
              filter: ['drop-shadow(0 0 20px #f59e0b)', 'drop-shadow(0 0 40px #f59e0b)', 'drop-shadow(0 0 20px #f59e0b)'],
            } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Crown className="w-32 h-32 text-yellow-400" />
          </motion.div>
        </motion.div>

        {/* Title reveal */}
        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: phase >= 2 ? 1 : 0 }}
        >
          {finalTexts.map((text, i) => (
            <motion.span
              key={text}
              className="text-7xl font-black"
              style={{
                background: 'linear-gradient(135deg, #8B5CF6, #ec4899, #f59e0b, #10b981)',
                backgroundSize: '300% 300%',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{
                opacity: textIndex >= i ? 1 : 0,
                y: textIndex >= i ? 0 : 50,
                rotateX: textIndex >= i ? 0 : -90,
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
              }}
              transition={{
                opacity: { duration: 0.3 },
                y: { duration: 0.3 },
                rotateX: { duration: 0.3 },
                backgroundPosition: { duration: 5, repeat: Infinity },
              }}
            >
              {text}
            </motion.span>
          ))}
        </motion.div>

        {/* Subtitle */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.div
              className="mt-8 text-2xl text-white/60"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <span className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-matrix-400" />
                Vijay Joseph R Ultra Edition
                <Sparkles className="w-6 h-6 text-matrix-400" />
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats line */}
        <AnimatePresence>
          {phase >= 4 && (
            <motion.div
              className="mt-10 flex items-center gap-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring' }}
            >
              {[
                { value: '180', label: 'SLIDES' },
                { value: '13', label: 'SECTIONS' },
                { value: '∞', label: 'KNOWLEDGE' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <motion.div
                    className="text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs text-white/40 tracking-widest">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final message */}
        <AnimatePresence>
          {phase >= 5 && (
            <motion.div
              className="mt-12 px-8 py-4 rounded-full bg-gradient-to-r from-violet-500/30 via-pink-500/30 to-yellow-500/30 border-2 border-yellow-500/50"
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200 }}
            >
              <motion.div
                className="flex items-center gap-4 text-xl"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Trophy className="w-8 h-8 text-yellow-400" />
                <span className="font-bold text-white">
                  THANK YOU FOR EXPERIENCING THE ULTIMATE CODING JOURNEY
                </span>
                <Trophy className="w-8 h-8 text-yellow-400" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating icons */}
        <AnimatePresence>
          {phase >= 5 && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {[
                { icon: <Code className="w-6 h-6" />, x: '10%', y: '20%', delay: 0 },
                { icon: <Brain className="w-6 h-6" />, x: '90%', y: '25%', delay: 0.2 },
                { icon: <Shield className="w-6 h-6" />, x: '15%', y: '75%', delay: 0.4 },
                { icon: <Globe className="w-6 h-6" />, x: '85%', y: '70%', delay: 0.6 },
                { icon: <Rocket className="w-6 h-6" />, x: '5%', y: '50%', delay: 0.8 },
                { icon: <Target className="w-6 h-6" />, x: '95%', y: '50%', delay: 1 },
                { icon: <Zap className="w-6 h-6" />, x: '20%', y: '90%', delay: 1.2 },
                { icon: <Heart className="w-6 h-6" />, x: '80%', y: '85%', delay: 1.4 },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  className="absolute text-white/30"
                  style={{ left: item.x, top: item.y }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: [0, -20, 0],
                  }}
                  transition={{
                    opacity: { delay: item.delay },
                    scale: { delay: item.delay, type: 'spring' },
                    y: { duration: 3, repeat: Infinity, delay: item.delay },
                  }}
                >
                  {item.icon}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom signature */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase >= 5 ? 1 : 0 }}
        transition={{ delay: 1 }}
      >
        <div className="flex items-center gap-2 text-sm text-white/40">
          <Star className="w-4 h-4 text-yellow-400" />
          <span>Built with React, TypeScript, Framer Motion, Three.js & Love</span>
          <Star className="w-4 h-4 text-yellow-400" />
        </div>
        <div className="text-xs text-white/20 mt-2">
          © 2024 Vijay Joseph R Ultra Edition • All Rights Reserved
        </div>
      </motion.div>
    </SlideLayout>
  );
}
