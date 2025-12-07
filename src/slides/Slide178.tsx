import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Rocket, Star, Sparkles, Zap, Brain, Globe, Users, Heart, Lightbulb, MessageSquare, Github, Twitter, Linkedin, Mail, ArrowRight, ExternalLink } from 'lucide-react';

interface Resource {
  name: string;
  url: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

const resources: Resource[] = [
  { name: 'React Docs', url: 'react.dev', description: 'Official React documentation', icon: <Globe className="w-4 h-4" />, category: 'Docs' },
  { name: 'TypeScript', url: 'typescriptlang.org', description: 'TypeScript handbook & reference', icon: <Globe className="w-4 h-4" />, category: 'Docs' },
  { name: 'MDN Web Docs', url: 'developer.mozilla.org', description: 'Web technologies reference', icon: <Globe className="w-4 h-4" />, category: 'Docs' },
  { name: 'Node.js', url: 'nodejs.org', description: 'Node.js documentation', icon: <Globe className="w-4 h-4" />, category: 'Docs' },
  { name: 'GitHub Copilot', url: 'github.com/features/copilot', description: 'AI pair programmer', icon: <Brain className="w-4 h-4" />, category: 'Tools' },
  { name: 'VS Code', url: 'code.visualstudio.com', description: 'Best code editor', icon: <Zap className="w-4 h-4" />, category: 'Tools' },
  { name: 'Vercel', url: 'vercel.com', description: 'Deploy instantly', icon: <Rocket className="w-4 h-4" />, category: 'Deploy' },
  { name: 'Railway', url: 'railway.app', description: 'Backend deployment', icon: <Rocket className="w-4 h-4" />, category: 'Deploy' },
];

const quotes = [
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
];

export default function Slide178({ isActive }: { isActive: boolean }) {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [showResources, setShowResources] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setCurrentQuote(0);
      setShowResources(false);
      return;
    }

    const quoteInterval = setInterval(() => {
      setCurrentQuote(prev => (prev + 1) % quotes.length);
    }, 4000);

    const timeout = setTimeout(() => setShowResources(true), 1000);

    return () => {
      clearInterval(quoteInterval);
      clearTimeout(timeout);
    };
  }, [isActive]);

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Animated background stars */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
          }}
        />
      ))}

      <SlideTitle subtitle="Continue Your Journey">
        <span className="flex items-center gap-3">
          <Rocket className="w-8 h-8 text-violet-400" />
          <span className="bg-gradient-to-r from-violet-400 to-pink-400 text-transparent bg-clip-text">
            What's Next?
          </span>
          <Sparkles className="w-8 h-8 text-matrix-400" />
        </span>
      </SlideTitle>

      <div className="flex-1 grid grid-cols-2 gap-8 px-8">
        {/* Wisdom Quote */}
        <div className="flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-8 bg-gradient-to-br from-violet-500/20 to-pink-500/20 border-2 border-violet-500/30">
                <div className="flex gap-4">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Lightbulb className="w-8 h-8 text-yellow-400" />
                  </motion.div>
                  <div>
                    <p className="text-xl text-white/90 italic mb-4">
                      "{quotes[currentQuote].text}"
                    </p>
                    <p className="text-sm text-white/60">
                      — {quotes[currentQuote].author}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Community Call */}
          <motion.div
            className="mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <GlassCard className="p-6 border border-matrix-500/30">
              <h4 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Users className="w-5 h-5 text-matrix-400" />
                Join the Community
              </h4>
              <p className="text-sm text-white/60 mb-4">
                The best developers are those who share knowledge and lift others up.
              </p>
              <div className="flex gap-4">
                {[
                  { icon: <Github className="w-5 h-5" />, label: 'GitHub' },
                  { icon: <Twitter className="w-5 h-5" />, label: 'Twitter' },
                  { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn' },
                  { icon: <MessageSquare className="w-5 h-5" />, label: 'Discord' },
                ].map((social, i) => (
                  <motion.div
                    key={social.label}
                    className="p-3 rounded-xl bg-white/10 text-white/60 hover:text-white hover:bg-white/20 transition-all cursor-pointer"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.7 + i * 0.1, type: 'spring' }}
                    whileHover={{ scale: 1.1, y: -3 }}
                  >
                    {social.icon}
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Resources */}
        <AnimatePresence>
          {showResources && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="p-6 h-full">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-400" />
                  Essential Resources
                </h4>
                
                <div className="grid grid-cols-2 gap-3">
                  {resources.map((resource, i) => (
                    <motion.div
                      key={resource.name}
                      className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all cursor-pointer group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.05 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="text-violet-400">{resource.icon}</div>
                          <span className="text-sm font-semibold text-white/80">{resource.name}</span>
                        </div>
                        <ExternalLink className="w-3 h-3 text-white/30 group-hover:text-white/60 transition-colors" />
                      </div>
                      <p className="text-[10px] text-white/40">{resource.description}</p>
                      <span className="inline-block mt-1 text-[8px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-400">
                        {resource.category}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Action button */}
                <motion.div
                  className="mt-6 p-4 rounded-xl bg-gradient-to-r from-violet-500/30 to-pink-500/30 border border-violet-500/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-bold text-white">Start Building Today</div>
                      <div className="text-[10px] text-white/60">The best time to start was yesterday. The next best time is now.</div>
                    </div>
                    <motion.div
                      className="p-2 rounded-lg bg-violet-500/50"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight className="w-5 h-5 text-white" />
                    </motion.div>
                  </div>
                </motion.div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideLayout>
  );
}
