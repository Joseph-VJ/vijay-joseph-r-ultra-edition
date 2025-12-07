import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, ArrowRightLeft, Layers, RefreshCw, Zap, Shield } from 'lucide-react';

const blueGreenCode = `# Blue-Green Deployment
# Kubernetes implementation

# Blue deployment (current production)
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app-blue
  labels:
    version: blue
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
      version: blue
  template:
    metadata:
      labels:
        app: myapp
        version: blue
    spec:
      containers:
        - name: app
          image: myapp:v1.0.0

# Green deployment (new version)
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app-green
  labels:
    version: green
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
      version: green
  template:
    metadata:
      labels:
        app: myapp
        version: green
    spec:
      containers:
        - name: app
          image: myapp:v1.1.0

# Service switches between blue/green
---
apiVersion: v1
kind: Service
metadata:
  name: app-service
spec:
  selector:
    app: myapp
    version: green  # Switch here!
  ports:
    - port: 80
      targetPort: 3000`;

const canaryCode = `# Canary Deployment with Argo Rollouts
apiVersion: argoproj.io/v1alpha1
kind: Rollout
metadata:
  name: app-rollout
spec:
  replicas: 10
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
        - name: app
          image: myapp:v1.1.0
  
  strategy:
    canary:
      # Traffic steps
      steps:
        - setWeight: 5    # 5% traffic
        - pause: { duration: 5m }
        - setWeight: 20   # 20% traffic
        - pause: { duration: 10m }
        - setWeight: 50   # 50% traffic
        - pause: { duration: 15m }
        - setWeight: 80   # 80% traffic
        - pause: { duration: 5m }
      
      # Analysis - auto rollback on failure
      analysis:
        templates:
          - templateName: success-rate
        startingStep: 1
        args:
          - name: service-name
            value: app-service
      
      # Traffic routing
      trafficRouting:
        nginx:
          stableIngress: app-stable
          annotationPrefix: nginx.ingress.kubernetes.io
        
      # Rollback on failure
      abortScaleDownDelaySeconds: 30
---
apiVersion: argoproj.io/v1alpha1
kind: AnalysisTemplate
metadata:
  name: success-rate
spec:
  metrics:
    - name: success-rate
      successCondition: result[0] >= 0.95
      provider:
        prometheus:
          address: http://prometheus:9090
          query: |
            sum(rate(http_requests_total{status=~"2.."}[5m]))
            /
            sum(rate(http_requests_total[5m]))`;

const featureFlagsCode = `// Feature Flags with LaunchDarkly / Unleash
import { createClient } from '@vercel/edge-config';
import { useFlag, useFlagValue } from '@unleash/proxy-client-react';

// Edge Config (Vercel)
const config = createClient(process.env.EDGE_CONFIG);

export async function getFeatureFlag(key: string): Promise<boolean> {
  return await config.get(key) ?? false;
}

// React Component
export function NewFeature() {
  const { enabled, loading } = useFlag('new-checkout-flow');
  
  if (loading) return <Skeleton />;
  
  if (enabled) {
    return <NewCheckoutFlow />;
  }
  
  return <LegacyCheckoutFlow />;
}

// Gradual rollout
const variant = useFlagValue('checkout-experiment');
// Returns: 'control' | 'variant-a' | 'variant-b'

// Custom targeting
const flags = await unleash.getEnabledFlags({
  userId: user.id,
  properties: {
    plan: user.subscription,
    country: user.country,
    betaTester: user.isBetaTester,
  },
});

// Progressive delivery pipeline
// 1. Deploy code with flag OFF
// 2. Enable for internal users
// 3. Enable for 1% of users
// 4. Gradual rollout to 100%
// 5. Remove flag and old code`;

export default function Slide111({ isActive }: { isActive: boolean }) {
  const [trafficSplit, setTrafficSplit] = useState(0);
  const [strategy, setStrategy] = useState<'blue-green' | 'canary'>('canary');

  useEffect(() => {
    if (!isActive) {
      setTrafficSplit(0);
      return;
    }

    const interval = setInterval(() => {
      setTrafficSplit(prev => {
        if (prev >= 100) {
          setStrategy(s => s === 'canary' ? 'blue-green' : 'canary');
          return 0;
        }
        return prev + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Blue-Green, Canary & Feature Flags"
      >
        Progressive Delivery Strategies
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Blue-Green */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-blue-400" />
            Blue-Green Deployment
          </h4>
          <CodeBlock 
            code={blueGreenCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Canary */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-yellow-400" />
            Canary with Argo Rollouts
          </h4>
          <CodeBlock 
            code={canaryCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Feature Flags */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-green-400" />
            Feature Flags
          </h4>
          <CodeBlock 
            code={featureFlagsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Deployment Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-neon-pink-400" />
            Live Deployment: {strategy === 'canary' ? 'Canary Rollout' : 'Blue-Green Switch'}
          </h4>

          <div className="grid grid-cols-2 gap-6">
            {/* Traffic visualization */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Traffic Distribution</span>
                <span className="text-xs font-mono text-primary-400">
                  {strategy === 'canary' ? `v1: ${100 - trafficSplit}% | v2: ${trafficSplit}%` : 
                   trafficSplit >= 50 ? 'Green Active' : 'Blue Active'}
                </span>
              </div>

              <div className="h-20 relative rounded-lg overflow-hidden bg-white/5">
                {strategy === 'canary' ? (
                  <>
                    <motion.div
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-blue-600"
                      style={{ width: `${100 - trafficSplit}%` }}
                    />
                    <motion.div
                      className="absolute inset-y-0 right-0 bg-gradient-to-r from-green-500 to-green-600"
                      style={{ width: `${trafficSplit}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-4">
                      <span className="px-3 py-1 bg-blue-500 rounded text-sm font-bold">v1.0</span>
                      <span className="px-3 py-1 bg-green-500 rounded text-sm font-bold">v1.1</span>
                    </div>
                  </>
                ) : (
                  <>
                    <motion.div
                      className={`absolute inset-y-0 transition-all duration-500 ${
                        trafficSplit >= 50 ? 'left-0 w-0' : 'left-0 w-full'
                      } bg-gradient-to-r from-blue-500 to-blue-600`}
                    />
                    <motion.div
                      className={`absolute inset-y-0 transition-all duration-500 ${
                        trafficSplit >= 50 ? 'right-0 w-full' : 'right-0 w-0'
                      } bg-gradient-to-r from-green-500 to-green-600`}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span 
                        className={`px-4 py-2 rounded text-lg font-bold ${
                          trafficSplit >= 50 ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 0.5 }}
                      >
                        {trafficSplit >= 50 ? 'GREEN' : 'BLUE'}
                      </motion.span>
                    </div>
                  </>
                )}
              </div>

              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-white/60">Rollout Progress</span>
                  <span className="text-xs text-white/60">{trafficSplit}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary-500 to-matrix-green-500"
                    style={{ width: `${trafficSplit}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Strategy comparison */}
            <div>
              <div className="space-y-3">
                {[
                  {
                    name: 'Blue-Green',
                    pros: ['Instant rollback', 'Zero downtime', 'Full testing'],
                    cons: ['2x resources'],
                    icon: ArrowRightLeft,
                    color: '#3b82f6'
                  },
                  {
                    name: 'Canary',
                    pros: ['Gradual rollout', 'Real user testing', 'Auto rollback'],
                    cons: ['Complex routing'],
                    icon: Layers,
                    color: '#eab308'
                  },
                  {
                    name: 'Feature Flags',
                    pros: ['Decouple deploy/release', 'A/B testing', 'Kill switch'],
                    cons: ['Code complexity'],
                    icon: GitBranch,
                    color: '#22c55e'
                  },
                ].map((strat, i) => {
                  const Icon = strat.icon;
                  return (
                    <motion.div
                      key={strat.name}
                      className="p-3 rounded-lg bg-white/5 flex items-start gap-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <div 
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${strat.color}20` }}
                      >
                        <Icon className="w-4 h-4" style={{ color: strat.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold">{strat.name}</div>
                        <div className="flex gap-1 mt-1 flex-wrap">
                          {strat.pros.map(pro => (
                            <span key={pro} className="text-[9px] px-1.5 py-0.5 bg-matrix-green-500/20 text-matrix-green-400 rounded">
                              ✓ {pro}
                            </span>
                          ))}
                          {strat.cons.map(con => (
                            <span key={con} className="text-[9px] px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded">
                              ! {con}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Key takeaways */}
          <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Zero Downtime', icon: Zap, desc: 'Always available' },
              { label: 'Fast Rollback', icon: RefreshCw, desc: '<1 minute' },
              { label: 'Risk Reduction', icon: Shield, desc: 'Limited blast radius' },
              { label: 'Data-Driven', icon: Layers, desc: 'Metrics-based decisions' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="text-center p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <Icon className="w-5 h-5 mx-auto mb-1 text-primary-400" />
                  <div className="text-xs font-semibold">{item.label}</div>
                  <div className="text-[10px] text-white/50">{item.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
