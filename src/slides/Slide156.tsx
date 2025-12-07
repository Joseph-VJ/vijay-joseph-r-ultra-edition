import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Shield, Lock, Key, Eye, AlertTriangle, Fingerprint, Server, ShieldCheck } from 'lucide-react';

export default function Slide156({ isActive }: { isActive: boolean }) {
  const [activeIcon, setActiveIcon] = useState(0);

  const securityIcons = [
    { icon: <Shield className="w-8 h-8" />, label: 'Defense', color: '#8B5CF6' },
    { icon: <Lock className="w-8 h-8" />, label: 'Encryption', color: '#3b82f6' },
    { icon: <Key className="w-8 h-8" />, label: 'Authentication', color: '#22c55e' },
    { icon: <Eye className="w-8 h-8" />, label: 'Monitoring', color: '#f59e0b' },
    { icon: <Fingerprint className="w-8 h-8" />, label: 'Identity', color: '#ec4899' },
    { icon: <ShieldCheck className="w-8 h-8" />, label: 'Compliance', color: '#10b981' },
  ];

  useEffect(() => {
    if (!isActive) {
      setActiveIcon(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveIcon(prev => (prev + 1) % securityIcons.length);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive, securityIcons.length]);

  return (
    <SlideLayout className="relative overflow-hidden">
      {/* Animated security grid background */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-violet-500/20 to-transparent"
            style={{ left: `${(i + 1) * 5}%`, height: '100%' }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
          />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-matrix-500/20 to-transparent"
            style={{ top: `${(i + 1) * 10}%`, width: '100%' }}
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 2, delay: i * 0.15, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Central shield animation */}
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
                borderColor: ring === 1 ? '#8B5CF6' : ring === 2 ? '#10b981' : '#3b82f6',
                opacity: 0.3,
              }}
              animate={{ rotate: ring % 2 === 0 ? 360 : -360 }}
              transition={{ duration: 20 + ring * 5, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Central shield */}
          <motion.div
            className="w-32 h-32 rounded-2xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-2xl relative"
            animate={{
              boxShadow: [
                '0 0 40px rgba(139, 92, 246, 0.4)',
                '0 0 80px rgba(139, 92, 246, 0.6)',
                '0 0 40px rgba(139, 92, 246, 0.4)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Shield className="w-16 h-16 text-white" />
            
            {/* Lock icon overlay */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              <Lock className="w-8 h-8 text-white/50" />
            </motion.div>
          </motion.div>

          {/* Orbiting security icons */}
          {securityIcons.map((item, i) => {
            const angle = (i / securityIcons.length) * Math.PI * 2;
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
                  scale: activeIcon === i ? 1.3 : 1,
                  opacity: activeIcon === i ? 1 : 0.5,
                }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    backgroundColor: `${item.color}20`,
                    border: `2px solid ${item.color}`,
                    color: item.color,
                  }}
                  animate={activeIcon === i ? {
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
            SECTION 11
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-400 via-blue-400 to-matrix-400 bg-clip-text text-transparent mb-4">
            APPLICATION SECURITY
          </h1>
          <p className="text-xl text-white/60">
            Building Secure, Resilient Applications
          </p>

          {/* Security stats */}
          <motion.div
            className="flex justify-center gap-8 mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            {[
              { value: '2,200+', label: 'Attacks/sec globally' },
              { value: '$4.45M', label: 'Avg breach cost' },
              { value: '277 days', label: 'Avg detection time' },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 + i * 0.2 }}
              >
                <div className="text-2xl font-bold text-red-400">{stat.value}</div>
                <div className="text-[10px] text-white/40">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Warning indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <GlassCard className="px-6 py-3 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-400" />
          <span className="text-sm text-white/70">
            Security is not optional — it's a <span className="text-yellow-400 font-semibold">requirement</span>
          </span>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
