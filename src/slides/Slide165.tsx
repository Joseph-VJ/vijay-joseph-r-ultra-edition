import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard } from '@/components/ui';
import { Trophy, Shield, Lock, Key, Eye, Zap, CheckCircle, AlertTriangle, Scale } from 'lucide-react';

interface SecurityLayer {
  name: string;
  icon: React.ReactNode;
  color: string;
  protection: number;
  description: string;
  tools: string[];
}

const securityLayers: SecurityLayer[] = [
  {
    name: 'Authentication',
    icon: <Key className="w-6 h-6" />,
    color: '#8B5CF6',
    protection: 90,
    description: 'Verify user identity',
    tools: ['JWT', 'OAuth 2.0', 'MFA', 'Passkeys'],
  },
  {
    name: 'Authorization',
    icon: <Lock className="w-6 h-6" />,
    color: '#3b82f6',
    protection: 85,
    description: 'Control access to resources',
    tools: ['RBAC', 'ABAC', 'CASL', 'Permissions'],
  },
  {
    name: 'Encryption',
    icon: <Shield className="w-6 h-6" />,
    color: '#22c55e',
    protection: 95,
    description: 'Protect data at rest & transit',
    tools: ['AES-256', 'TLS 1.3', 'bcrypt', 'Argon2'],
  },
  {
    name: 'Input Validation',
    icon: <AlertTriangle className="w-6 h-6" />,
    color: '#f59e0b',
    protection: 80,
    description: 'Prevent injection attacks',
    tools: ['Zod', 'DOMPurify', 'Parameterized SQL', 'CSP'],
  },
  {
    name: 'Rate Limiting',
    icon: <Zap className="w-6 h-6" />,
    color: '#ec4899',
    protection: 75,
    description: 'Protect against abuse',
    tools: ['express-rate-limit', 'Redis', 'WAF', 'Cloudflare'],
  },
  {
    name: 'Monitoring',
    icon: <Eye className="w-6 h-6" />,
    color: '#06b6d4',
    protection: 70,
    description: 'Detect & respond to threats',
    tools: ['SIEM', 'Logging', 'Alerting', 'Audit trails'],
  },
];

export default function Slide165({ isActive }: { isActive: boolean }) {
  const [selectedLayer, setSelectedLayer] = useState(0);
  const [overallScore, setOverallScore] = useState(0);
  const [showVictory, setShowVictory] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setSelectedLayer(0);
      setOverallScore(0);
      setShowVictory(false);
      return;
    }

    // Cycle through layers
    let layer = 0;
    const layerInterval = setInterval(() => {
      if (layer < securityLayers.length) {
        setSelectedLayer(layer);
        setOverallScore(prev => prev + Math.floor(securityLayers[layer].protection / 6));
        layer++;
      } else {
        clearInterval(layerInterval);
        setShowVictory(true);
      }
    }, 1200);

    return () => clearInterval(layerInterval);
  }, [isActive]);

  const currentLayer = securityLayers[selectedLayer];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Comprehensive Security Strategy & Best Practices">
        Security Final Showdown
      </SlideTitle>

      <div className="flex-1 flex gap-4">
        {/* Security Layers */}
        <div className="w-48">
          <GlassCard className="p-3 h-full">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <Shield className="w-4 h-4 text-violet-400" />
              Security Layers
            </h4>
            
            <div className="space-y-2">
              {securityLayers.map((layer, i) => (
                <motion.button
                  key={layer.name}
                  className={`w-full p-2 rounded-lg flex items-center gap-2 transition-all ${
                    selectedLayer === i
                      ? 'bg-white/20 border border-white/30'
                      : i <= selectedLayer
                      ? 'bg-green-500/10 border border-green-500/20'
                      : 'bg-white/5 hover:bg-white/10'
                  }`}
                  onClick={() => setSelectedLayer(i)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${layer.color}20` }}
                  >
                    <div style={{ color: layer.color }}>{layer.icon}</div>
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-semibold text-white/90">{layer.name}</div>
                    <div className="text-[9px] text-white/40">{layer.protection}% protection</div>
                  </div>
                  {i <= selectedLayer && (
                    <CheckCircle className="w-3 h-3 text-green-400 ml-auto" />
                  )}
                </motion.button>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {!showVictory ? (
              <motion.div
                key={selectedLayer}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="h-full"
              >
                <GlassCard className="p-4 h-full">
                  {/* Layer Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div
                      className="w-20 h-20 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${currentLayer.color}20` }}
                      animate={{ 
                        boxShadow: [
                          `0 0 20px ${currentLayer.color}40`,
                          `0 0 40px ${currentLayer.color}60`,
                          `0 0 20px ${currentLayer.color}40`
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div style={{ color: currentLayer.color }}>{currentLayer.icon}</div>
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold" style={{ color: currentLayer.color }}>
                        {currentLayer.name}
                      </h3>
                      <div className="text-sm text-white/50">{currentLayer.description}</div>
                    </div>
                    <div className="ml-auto text-right">
                      <div className="text-3xl font-bold" style={{ color: currentLayer.color }}>
                        {currentLayer.protection}%
                      </div>
                      <div className="text-[10px] text-white/40">Protection Level</div>
                    </div>
                  </div>

                  {/* Protection Meter */}
                  <div className="mb-6">
                    <div className="h-4 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: currentLayer.color }}
                        initial={{ width: '0%' }}
                        animate={{ width: `${currentLayer.protection}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Tools Grid */}
                  <div className="mb-6">
                    <h5 className="text-xs font-semibold mb-3">Key Tools & Techniques</h5>
                    <div className="grid grid-cols-4 gap-3">
                      {currentLayer.tools.map((tool, i) => (
                        <motion.div
                          key={tool}
                          className="p-3 rounded-lg bg-white/5 text-center"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="text-sm font-semibold" style={{ color: currentLayer.color }}>
                            {tool}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Overall Score */}
                  <div className="p-4 rounded-lg bg-gradient-to-r from-violet-500/10 to-matrix-500/10 border border-violet-500/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm text-white/60">Overall Security Score</div>
                        <div className="text-4xl font-bold bg-gradient-to-r from-violet-400 to-matrix-400 bg-clip-text text-transparent">
                          {overallScore}%
                        </div>
                      </div>
                      <div className="w-24 h-24 relative">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="10"
                          />
                          <motion.circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="10"
                            strokeLinecap="round"
                            strokeDasharray={251.2}
                            initial={{ strokeDashoffset: 251.2 }}
                            animate={{ strokeDashoffset: 251.2 - (overallScore / 100) * 251.2 }}
                            transition={{ duration: 0.5 }}
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#8B5CF6" />
                              <stop offset="100%" stopColor="#10b981" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div
                key="victory"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full"
              >
                <GlassCard className="p-6 h-full flex flex-col items-center justify-center">
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 0.5, repeat: 3 }}
                  >
                    🏆
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent mb-2">
                    Security Champion!
                  </h2>
                  
                  <div className="text-5xl font-bold text-matrix-400 mb-4">
                    {overallScore}% Protected
                  </div>
                  
                  <p className="text-white/60 text-center max-w-md mb-6">
                    You've mastered all security layers! Remember: security is a continuous journey, not a destination.
                  </p>

                  {/* Security Checklist */}
                  <div className="grid grid-cols-3 gap-4 w-full max-w-2xl">
                    {securityLayers.map((layer) => (
                      <motion.div
                        key={layer.name}
                        className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center gap-2"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                      >
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-white/80">{layer.name}</span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.div
                    className="mt-6 p-4 rounded-lg bg-gradient-to-r from-violet-500/20 to-matrix-500/20 border border-violet-500/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="text-center">
                      <Scale className="w-6 h-6 text-violet-400 mx-auto mb-2" />
                      <div className="text-sm text-white/80">
                        "Security is about defense in depth — no single layer is enough"
                      </div>
                    </div>
                  </motion.div>
                </GlassCard>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quick Reference */}
        <div className="w-56">
          <GlassCard className="p-3 h-full">
            <h4 className="text-xs font-semibold mb-3 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-yellow-400" />
              Security Principles
            </h4>

            <div className="space-y-2">
              {[
                { emoji: '🛡️', text: 'Defense in Depth' },
                { emoji: '🔒', text: 'Least Privilege' },
                { emoji: '🚫', text: 'Deny by Default' },
                { emoji: '✅', text: 'Validate Everything' },
                { emoji: '🔐', text: 'Encrypt Sensitive Data' },
                { emoji: '📝', text: 'Log & Monitor' },
                { emoji: '🔄', text: 'Regular Updates' },
                { emoji: '🧪', text: 'Security Testing' },
              ].map((principle, i) => (
                <motion.div
                  key={principle.text}
                  className="p-2 rounded bg-white/5 text-[10px]"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="mr-1">{principle.emoji}</span>
                  <span className="text-white/70">{principle.text}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="mt-4 p-3 rounded-lg bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="text-[10px] text-center text-red-400 font-semibold mb-1">
                ⚠️ Remember
              </div>
              <div className="text-[9px] text-white/60 text-center">
                Security breaches cost an average of $4.45M. Invest in security now!
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </div>
    </SlideLayout>
  );
}
