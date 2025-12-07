import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Brain, Trophy, Star, Sparkles, Zap, CheckCircle, ArrowRight, Crown, Target, Rocket, Code, MessageSquare, Database, Eye, Shield, Bot } from 'lucide-react';

interface Champion {
  category: string;
  winner: string;
  icon: React.ReactNode;
  score: number;
  runner: string;
}

export default function Slide175({ isActive }: { isActive: boolean }) {
  const [currentChampion, setCurrentChampion] = useState(-1);
  const [showGrandWinner, setShowGrandWinner] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const champions: Champion[] = [
    { category: 'LLM Integration', winner: 'Claude + GPT Hybrid', icon: <MessageSquare className="w-4 h-4" />, score: 98, runner: 'Single provider' },
    { category: 'Knowledge Systems', winner: 'RAG + Embeddings', icon: <Database className="w-4 h-4" />, score: 96, runner: 'Fine-tuning only' },
    { category: 'Model Training', winner: 'LoRA + QLoRA', icon: <Brain className="w-4 h-4" />, score: 94, runner: 'Full fine-tune' },
    { category: 'Vision', winner: 'SAM + CLIP', icon: <Eye className="w-4 h-4" />, score: 95, runner: 'Single model' },
    { category: 'Agents', winner: 'Tool-Use Agents', icon: <Bot className="w-4 h-4" />, score: 97, runner: 'Static prompts' },
    { category: 'Ethics', winner: 'Human-in-Loop', icon: <Shield className="w-4 h-4" />, score: 92, runner: 'Auto-only' },
  ];

  useEffect(() => {
    if (!isActive) {
      setCurrentChampion(-1);
      setShowGrandWinner(false);
      setParticles([]);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < champions.length) {
        setCurrentChampion(index);
        index++;
      } else {
        setShowGrandWinner(true);
        // Generate celebration particles
        const newParticles = Array.from({ length: 30 }).map((_, i) => ({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
        }));
        setParticles(newParticles);
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isActive, champions.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Section 12 Complete - AI/ML Integration Champions">
        <span className="flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-400" />
          AI/ML Final Showdown
        </span>
      </SlideTitle>

      {/* Champions Grid */}
      <div className="grid grid-cols-3 gap-4 flex-1">
        {champions.map((champion, i) => (
          <motion.div
            key={champion.category}
            initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
            animate={{
              opacity: currentChampion >= i ? 1 : 0.3,
              scale: currentChampion === i ? 1.05 : 1,
              rotateY: currentChampion >= i ? 0 : -90,
            }}
            transition={{ type: 'spring', stiffness: 200, delay: i * 0.05 }}
          >
            <GlassCard className={`p-4 h-full transition-all duration-300 ${
              currentChampion >= i 
                ? 'border-2 border-yellow-500/50 bg-gradient-to-br from-yellow-500/10 to-orange-500/10' 
                : ''
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-violet-500/20 text-violet-400">
                    {champion.icon}
                  </div>
                  <span className="text-[10px] font-semibold text-white/60">{champion.category}</span>
                </div>
                {currentChampion >= i && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <Crown className="w-4 h-4 text-yellow-400" />
                  </motion.div>
                )}
              </div>

              <div className="text-center mb-3">
                <motion.div
                  className="text-sm font-bold bg-gradient-to-r from-yellow-400 to-orange-400 text-transparent bg-clip-text"
                  animate={currentChampion === i ? { scale: [1, 1.1, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  {champion.winner}
                </motion.div>
                <div className="text-[9px] text-white/40 mt-1">
                  beats <span className="text-red-400/60 line-through">{champion.runner}</span>
                </div>
              </div>

              {/* Score */}
              <div className="mt-2">
                <div className="flex items-center justify-between text-[9px] mb-1">
                  <span className="text-white/40">Victory Score</span>
                  <span className="font-bold text-yellow-400">{champion.score}/100</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: currentChampion >= i ? `${champion.score}%` : '0%' }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Grand Winner Section */}
      <AnimatePresence>
        {showGrandWinner && (
          <motion.div
            className="mt-4 relative overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {/* Celebration particles */}
            {particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  backgroundColor: ['#8B5CF6', '#10b981', '#ec4899', '#f59e0b'][particle.id % 4],
                }}
                initial={{ scale: 0, opacity: 1 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [0, 1, 0],
                  y: [0, -50],
                }}
                transition={{
                  duration: 2,
                  delay: particle.id * 0.05,
                  repeat: Infinity,
                  repeatDelay: 1,
                }}
              />
            ))}

            <GlassCard className="p-6 bg-gradient-to-r from-violet-500/20 via-pink-500/20 to-matrix-500/20 border-2 border-yellow-500/50">
              <div className="flex items-center justify-center gap-4 mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Trophy className="w-10 h-10 text-yellow-400" />
                </motion.div>
                <div className="text-center">
                  <div className="text-xl font-black bg-gradient-to-r from-yellow-400 via-pink-400 to-violet-400 text-transparent bg-clip-text">
                    AI/ML MASTERY ACHIEVED!
                  </div>
                  <div className="text-sm text-white/60">Section 12 Complete</div>
                </div>
                <motion.div
                  animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Trophy className="w-10 h-10 text-yellow-400" />
                </motion.div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: 'LLM APIs', icon: <MessageSquare className="w-5 h-5" />, desc: 'ChatGPT, Claude, Gemini' },
                  { label: 'RAG Systems', icon: <Database className="w-5 h-5" />, desc: 'Embeddings + Vector DBs' },
                  { label: 'Fine-Tuning', icon: <Brain className="w-5 h-5" />, desc: 'LoRA, QLoRA, RLHF' },
                  { label: 'AI Agents', icon: <Bot className="w-5 h-5" />, desc: 'Tool use & Reasoning' },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    className="text-center p-3 rounded-lg bg-white/5"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <motion.div
                      className="flex justify-center mb-2 text-matrix-400"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, delay: i * 0.2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      {item.icon}
                    </motion.div>
                    <div className="text-sm font-bold text-white/80">{item.label}</div>
                    <div className="text-[9px] text-white/50">{item.desc}</div>
                  </motion.div>
                ))}
              </div>

              {/* Final Stats */}
              <div className="mt-4 flex items-center justify-center gap-8">
                {[
                  { value: '10', label: 'Slides' },
                  { value: '6', label: 'Categories' },
                  { value: '100%', label: 'Coverage' },
                  { value: '∞', label: 'Possibilities' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="text-center"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                  >
                    <div className="text-2xl font-black text-transparent bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-white/40">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Next Section Teaser */}
              <motion.div
                className="mt-4 flex items-center justify-center gap-2 text-sm text-white/60"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <Rocket className="w-4 h-4 text-violet-400" />
                <span>Next: Grand Finale - The Ultimate Synthesis</span>
                <ArrowRight className="w-4 h-4" />
              </motion.div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </SlideLayout>
  );
}
