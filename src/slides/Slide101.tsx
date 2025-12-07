import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Cloud, Server, GitBranch, Container, Rocket, Shield, Monitor, Zap } from 'lucide-react';

export default function Slide101({ isActive }: { isActive: boolean }) {
  const [activeIcon, setActiveIcon] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveIcon(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveIcon(prev => (prev + 1) % 8);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  const devopsIcons = [
    { Icon: GitBranch, label: 'Git', color: '#F05032' },
    { Icon: Container, label: 'Docker', color: '#2496ED' },
    { Icon: Server, label: 'K8s', color: '#326CE5' },
    { Icon: Cloud, label: 'Cloud', color: '#FF9900' },
    { Icon: Rocket, label: 'CI/CD', color: '#FC6D26' },
    { Icon: Shield, label: 'Security', color: '#00C853' },
    { Icon: Monitor, label: 'Monitor', color: '#E535AB' },
    { Icon: Zap, label: 'Deploy', color: '#7C3AED' },
  ];

  const topics = [
    { num: '101-105', title: 'CI/CD Pipelines', desc: 'GitHub Actions, GitLab CI, automation' },
    { num: '106-110', title: 'Containerization', desc: 'Docker, Docker Compose, registries' },
    { num: '111-115', title: 'Orchestration', desc: 'Kubernetes, Helm, service mesh' },
    { num: '116-120', title: 'Cloud & Monitoring', desc: 'AWS/GCP/Azure, Terraform, observability' },
  ];

  return (
    <SlideLayout>
      <div className="flex flex-col items-center justify-center h-full">
        {/* Animated DevOps Circle */}
        <div className="relative w-80 h-80 mb-8">
          {/* Central infinity loop */}
          <motion.div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            <svg width="120" height="60" viewBox="0 0 120 60">
              <motion.path
                d="M30 30 C30 10, 50 10, 60 30 C70 50, 90 50, 90 30 C90 10, 70 10, 60 30 C50 50, 30 50, 30 30"
                fill="none"
                stroke="url(#devopsGradient)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="devopsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="50%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Orbiting icons */}
          {devopsIcons.map((item, i) => {
            const angle = (i * 45 - 90) * (Math.PI / 180);
            const radius = 130;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            const isActive = i === activeIcon;

            return (
              <motion.div
                key={item.label}
                className="absolute top-1/2 left-1/2"
                style={{
                  x: x - 28,
                  y: y - 28,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: isActive ? 1.3 : 1,
                }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              >
                <div 
                  className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                    isActive ? 'shadow-lg' : ''
                  }`}
                  style={{ 
                    backgroundColor: isActive ? item.color : `${item.color}30`,
                    boxShadow: isActive ? `0 0 30px ${item.color}80` : 'none'
                  }}
                >
                  <item.Icon className={`w-7 h-7 ${isActive ? 'text-white' : ''}`} style={{ color: isActive ? 'white' : item.color }} />
                </div>
                <div className={`text-center text-xs mt-1 font-semibold transition-all ${
                  isActive ? 'text-white' : 'text-white/50'
                }`}>
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="text-sm text-violet-400 font-semibold mb-2">SECTION 8</div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 via-matrix-green-400 to-cyan-400 bg-clip-text text-transparent">
            DevOps & Deployment
          </h1>
          <p className="text-xl text-white/60">
            From Code to Production: The Complete Pipeline
          </p>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid grid-cols-4 gap-4 w-full max-w-4xl">
          {topics.map((topic, i) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1 }}
            >
              <GlassCard className="p-4 text-center h-full">
                <div className="text-lg font-bold text-violet-400 mb-1">{topic.num}</div>
                <div className="text-sm font-semibold text-white mb-1">{topic.title}</div>
                <div className="text-xs text-white/50">{topic.desc}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideLayout>
  );
}
