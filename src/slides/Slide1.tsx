import { motion } from 'framer-motion';
import { SlideLayout } from '@/components/ui';
import { GlitchText } from '@/components/effects';
import { TypewriterText, CountUp } from '@/components/ui';

export default function Slide1({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout className="items-center justify-center text-center relative overflow-hidden">
      {/* Animated background rings */}
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-cyber-violet-500/20"
          style={{
            width: `${300 + i * 150}px`,
            height: `${300 + i * 150}px`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.3, 0.1],
            rotate: 360,
          }}
          transition={{
            duration: 10 + i * 5,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.3,
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        {/* Main title with glitch effect */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black mb-6">
          <GlitchText 
            text="THE ABSOLUTE TRUTH" 
            duration={2000}
            className="gradient-text"
          />
        </h1>
        
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white/80 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          OF <span className="text-matrix-green-400">CODING</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.div
          className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <TypewriterText 
            text="Animated Systems, Simulations & Comparisons"
            speed={40}
            delay={2000}
          />
        </motion.div>

        {/* Author section */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.5 }}
        >
          <div className="text-2xl md:text-3xl font-display font-bold">
            <span className="text-cyber-violet-400">VIJAY JOSEPH R</span>
          </div>
          <div className="text-sm md:text-base text-white/50 tracking-widest uppercase">
            Ultra Edition
          </div>
          
          {/* Credentials */}
          <motion.div 
            className="flex flex-wrap items-center justify-center gap-3 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3.5 }}
          >
            {['Full-Stack Developer', 'Digital Marketer', 'Prompt Engineer', 'MSc + BCA'].map((role, i) => (
              <motion.span
                key={role}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/70"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 3.5 + i * 0.1 }}
              >
                {role}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Slide count */}
        <motion.div
          className="mt-16 text-white/30 font-mono text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
        >
          <CountUp end={180} duration={2} delay={4} /> slides of pure mastery
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-cyber-violet-400"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </SlideLayout>
  );
}
