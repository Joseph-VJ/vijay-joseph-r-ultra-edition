import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Trophy, Star, Sparkles, Crown, Zap, CheckCircle, ArrowRight, Code, Brain, Shield, Rocket, Target, Award, Medal, TrendingUp } from 'lucide-react';

interface Principle {
  title: string;
  description: string;
  icon: React.ReactNode;
  gradientBg: string;
  borderActive: string;
  bgGlow: string;
  iconBgActive: string;
  textActive: string;
  underlineGradient: string;
}

const principles: Principle[] = [
  {
    title: 'Write Clean Code',
    description: 'Readable, maintainable, self-documenting code that others can understand',
    icon: <Code className="w-6 h-6" />,
    gradientBg: 'from-violet-500/20 to-violet-500/5',
    borderActive: 'border-violet-500/50',
    bgGlow: 'bg-violet-500/10',
    iconBgActive: 'bg-violet-500/30',
    textActive: 'text-violet-400',
    underlineGradient: 'from-violet-500 to-transparent',
  },
  {
    title: 'Embrace Types',
    description: 'TypeScript catches bugs before runtime and enables better tooling',
    icon: <Shield className="w-6 h-6" />,
    gradientBg: 'from-blue-500/20 to-blue-500/5',
    borderActive: 'border-blue-500/50',
    bgGlow: 'bg-blue-500/10',
    iconBgActive: 'bg-blue-500/30',
    textActive: 'text-blue-400',
    underlineGradient: 'from-blue-500 to-transparent',
  },
  {
    title: 'Test Everything',
    description: 'Unit, integration, e2e - confidence through comprehensive testing',
    icon: <Target className="w-6 h-6" />,
    gradientBg: 'from-green-500/20 to-green-500/5',
    borderActive: 'border-green-500/50',
    bgGlow: 'bg-green-500/10',
    iconBgActive: 'bg-green-500/30',
    textActive: 'text-green-400',
    underlineGradient: 'from-green-500 to-transparent',
  },
  {
    title: 'Optimize Wisely',
    description: 'Measure first, optimize second. Premature optimization is the root of evil',
    icon: <Zap className="w-6 h-6" />,
    gradientBg: 'from-yellow-500/20 to-yellow-500/5',
    borderActive: 'border-yellow-500/50',
    bgGlow: 'bg-yellow-500/10',
    iconBgActive: 'bg-yellow-500/30',
    textActive: 'text-yellow-400',
    underlineGradient: 'from-yellow-500 to-transparent',
  },
  {
    title: 'Secure By Default',
    description: 'Security is not an afterthought. Build it into every layer',
    icon: <Shield className="w-6 h-6" />,
    gradientBg: 'from-red-500/20 to-red-500/5',
    borderActive: 'border-red-500/50',
    bgGlow: 'bg-red-500/10',
    iconBgActive: 'bg-red-500/30',
    textActive: 'text-red-400',
    underlineGradient: 'from-red-500 to-transparent',
  },
  {
    title: 'Learn Forever',
    description: 'Technology evolves. Stay curious, keep learning, embrace change',
    icon: <Brain className="w-6 h-6" />,
    gradientBg: 'from-pink-500/20 to-pink-500/5',
    borderActive: 'border-pink-500/50',
    bgGlow: 'bg-pink-500/10',
    iconBgActive: 'bg-pink-500/30',
    textActive: 'text-pink-400',
    underlineGradient: 'from-pink-500 to-transparent',
  },
];

export default function Slide177({ isActive }: { isActive: boolean }) {
  const [currentPrinciple, setCurrentPrinciple] = useState(-1);
  const [showMastery, setShowMastery] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setCurrentPrinciple(-1);
      setShowMastery(false);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < principles.length) {
        setCurrentPrinciple(index);
        index++;
      } else {
        setShowMastery(true);
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Background gradient orbs */}
      <motion.div
        className="absolute top-20 left-20 w-96 h-96 rounded-full bg-violet-500/10 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-pink-500/10 blur-[100px]"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <SlideTitle subtitle="The Principles That Define Excellence">
        <span className="flex items-center gap-3">
          <Crown className="w-8 h-8 text-yellow-400" />
          <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-violet-400 text-transparent bg-clip-text">
            The Absolute Truth of Coding
          </span>
          <Crown className="w-8 h-8 text-yellow-400" />
        </span>
      </SlideTitle>

      {/* Principles Grid */}
      <div className="flex-1 grid grid-cols-3 gap-6 px-8">
        {principles.map((principle, i) => (
          <motion.div
            key={principle.title}
            className={`relative rounded-2xl p-6 transition-all duration-500 ${
              currentPrinciple >= i
                ? `bg-gradient-to-br ${principle.gradientBg} border-2 ${principle.borderActive}`
                : 'bg-white/5 border border-white/10'
            }`}
            initial={{ opacity: 0, y: 50, rotateX: -30 }}
            animate={{
              opacity: currentPrinciple >= i ? 1 : 0.3,
              y: 0,
              rotateX: 0,
              scale: currentPrinciple === i ? 1.05 : 1,
            }}
            transition={{ type: 'spring', stiffness: 200, delay: i * 0.05 }}
          >
            {/* Glow effect */}
            {currentPrinciple >= i && (
              <motion.div
                className={`absolute inset-0 rounded-2xl ${principle.bgGlow}`}
                animate={{ opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-4">
                <motion.div
                  className={`p-3 rounded-xl ${
                    currentPrinciple >= i ? principle.iconBgActive : 'bg-white/10'
                  }`}
                  animate={currentPrinciple === i ? { rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  <div className={currentPrinciple >= i ? principle.textActive : 'text-white/40'}>
                    {principle.icon}
                  </div>
                </motion.div>
                
                {currentPrinciple >= i && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <CheckCircle className={`w-6 h-6 ${principle.textActive}`} />
                  </motion.div>
                )}
              </div>

              <h4 className={`text-lg font-bold mb-2 ${
                currentPrinciple >= i ? 'text-white' : 'text-white/40'
              }`}>
                {principle.title}
              </h4>
              
              <p className={`text-sm ${
                currentPrinciple >= i ? 'text-white/70' : 'text-white/30'
              }`}>
                {principle.description}
              </p>

              {/* Animated underline */}
              {currentPrinciple >= i && (
                <motion.div
                  className={`mt-4 h-1 rounded-full bg-gradient-to-r ${principle.underlineGradient}`}
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mastery Badge */}
      <AnimatePresence>
        {showMastery && (
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <GlassCard className="px-8 py-4 bg-gradient-to-r from-violet-500/30 via-pink-500/30 to-yellow-500/30 border-2 border-yellow-500/50">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Award className="w-8 h-8 text-yellow-400" />
                </motion.div>
                <div className="text-center">
                  <div className="text-lg font-bold text-white">These are the truths that endure</div>
                  <div className="text-sm text-white/60">Master them, and you master the craft</div>
                </div>
                <motion.div
                  animate={{ rotate: [0, -360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <Medal className="w-8 h-8 text-yellow-400" />
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideLayout>
  );
}
