import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Rocket, Star, Sparkles, Zap, Crown, Target, Code, Terminal, Brain, Shield, Database, Globe, Cpu, MessageSquare, GitBranch, Layers, Box, Server, Eye, Bot } from 'lucide-react';

const sections = [
  { name: 'Foundations', slides: '1-15', icon: <Code className="w-4 h-4" /> },
  { name: 'React Patterns', slides: '16-30', icon: <Layers className="w-4 h-4" /> },
  { name: 'State Management', slides: '31-45', icon: <Database className="w-4 h-4" /> },
  { name: 'TypeScript', slides: '46-60', icon: <Terminal className="w-4 h-4" /> },
  { name: 'APIs & Data', slides: '61-75', icon: <Globe className="w-4 h-4" /> },
  { name: 'Performance', slides: '76-90', icon: <Zap className="w-4 h-4" /> },
  { name: 'Architecture', slides: '91-105', icon: <Box className="w-4 h-4" /> },
  { name: 'DevOps', slides: '106-120', icon: <GitBranch className="w-4 h-4" /> },
  { name: 'Cloud & Infra', slides: '121-140', icon: <Server className="w-4 h-4" /> },
  { name: 'Testing & QA', slides: '141-155', icon: <Target className="w-4 h-4" /> },
  { name: 'Security', slides: '156-165', icon: <Shield className="w-4 h-4" /> },
  { name: 'AI/ML', slides: '166-175', icon: <Brain className="w-4 h-4" /> },
];

export default function Slide176({ isActive }: { isActive: boolean }) {
  const [currentSection, setCurrentSection] = useState(-1);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  useEffect(() => {
    if (!isActive) {
      setCurrentSection(-1);
      setParticles([]);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < sections.length) {
        setCurrentSection(index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 200);

    // Generate particles
    const colors = ['#8B5CF6', '#10b981', '#ec4899', '#f59e0b', '#3b82f6'];
    const newParticles = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[i % colors.length],
    }));
    setParticles(newParticles);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Floating particles background */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: particle.id * 0.05,
            repeat: Infinity,
          }}
        />
      ))}

      <SlideTitle subtitle="The Grand Finale Begins">
        <motion.span
          className="flex items-center gap-3"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Rocket className="w-10 h-10 text-violet-400" />
          <span className="bg-gradient-to-r from-violet-400 via-pink-400 to-matrix-400 text-transparent bg-clip-text">
            SECTION 13: THE FINALE
          </span>
          <Star className="w-10 h-10 text-yellow-400" />
        </motion.span>
      </SlideTitle>

      {/* Journey Recap */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.h3
          className="text-2xl font-bold mb-6 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-white/80">175 Slides. 12 Sections. </span>
          <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-transparent bg-clip-text">One Epic Journey.</span>
        </motion.h3>

        {/* Sections Grid */}
        <div className="grid grid-cols-6 gap-3 w-full max-w-5xl">
          {sections.map((section, i) => (
            <motion.div
              key={section.name}
              className={`relative overflow-hidden rounded-xl p-3 transition-all duration-300 ${
                currentSection >= i
                  ? 'bg-gradient-to-br from-violet-500/30 to-pink-500/30 border border-violet-500/50'
                  : 'bg-white/5 border border-white/10'
              }`}
              initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
              animate={{
                opacity: currentSection >= i ? 1 : 0.4,
                scale: currentSection === i ? 1.1 : 1,
                rotateY: currentSection >= i ? 0 : -90,
              }}
              transition={{ type: 'spring', stiffness: 200, delay: i * 0.03 }}
            >
              {currentSection >= i && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-transparent"
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                />
              )}
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <motion.div
                  className={`p-2 rounded-lg mb-2 ${
                    currentSection >= i ? 'bg-violet-500/30 text-violet-300' : 'bg-white/10 text-white/40'
                  }`}
                  animate={currentSection === i ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {section.icon}
                </motion.div>
                <div className={`text-[10px] font-bold ${currentSection >= i ? 'text-white' : 'text-white/40'}`}>
                  {section.name}
                </div>
                <div className={`text-[8px] ${currentSection >= i ? 'text-white/60' : 'text-white/20'}`}>
                  {section.slides}
                </div>
              </div>

              {currentSection >= i && (
                <motion.div
                  className="absolute top-1 right-1"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Sparkles className="w-3 h-3 text-yellow-400" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="mt-8 flex items-center gap-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
        >
          {[
            { value: '180', label: 'Total Slides', icon: <Layers className="w-5 h-5" /> },
            { value: '50+', label: 'Code Examples', icon: <Code className="w-5 h-5" /> },
            { value: '100+', label: 'Animations', icon: <Sparkles className="w-5 h-5" /> },
            { value: '∞', label: 'Knowledge', icon: <Brain className="w-5 h-5" /> },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 2.7 + i * 0.1, type: 'spring' }}
            >
              <div className="flex justify-center mb-2 text-violet-400">
                {stat.icon}
              </div>
              <div className="text-3xl font-black bg-gradient-to-r from-violet-400 to-pink-400 text-transparent bg-clip-text">
                {stat.value}
              </div>
              <div className="text-[10px] text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Entry animation */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-sm text-white/40 flex items-center gap-2">
          <span>The culmination awaits</span>
          <Rocket className="w-4 h-4 text-violet-400" />
        </div>
      </motion.div>
    </SlideLayout>
  );
}
