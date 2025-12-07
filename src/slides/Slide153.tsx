import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Flame, Zap, Server, AlertTriangle, CheckCircle, XCircle, Activity } from 'lucide-react';

const chaosMonkeyCode = `// Chaos Engineering with Chaos Monkey / Gremlin

// Netflix Simian Army - Chaos Monkey
// Randomly terminates instances in production

// Chaos Monkey Spring Boot Integration
@SpringBootApplication
@EnableChaosMonkey
public class Application {
  public static void main(String[] args) {
    SpringApplication.run(Application.class, args);
  }
}

// application.yml
chaos:
  monkey:
    enabled: true
    watcher:
      controller: true
      restController: true
      service: true
      repository: true
    assaults:
      level: 5                    # 1-10, attack frequency
      latencyActive: true
      latencyRangeStart: 1000
      latencyRangeEnd: 5000
      exceptionsActive: true
      exception:
        type: java.lang.RuntimeException
        message: "Chaos Monkey says hi!"
      killApplicationActive: false  # Dangerous!

// Gremlin API - Infrastructure attacks
const gremlin = require('gremlin-sdk');

await gremlin.attacks.create({
  command: {
    type: 'cpu',
    args: { cores: 2, percent: 80, length: 60 }
  },
  target: {
    type: 'Kubernetes',
    labels: { app: 'payment-service' }
  }
});`;

const litmusCode = `// LitmusChaos - Kubernetes-native Chaos Engineering

# chaos-experiment.yaml
apiVersion: litmuschaos.io/v1alpha1
kind: ChaosExperiment
metadata:
  name: pod-network-latency
spec:
  definition:
    scope: Namespaced
    permissions:
      - apiGroups: [""]
        resources: ["pods"]
        verbs: ["get", "list", "delete"]
    image: litmuschaos/go-runner:latest
    args:
      - -c
      - ./experiments/pod-network-latency
    env:
      - name: NETWORK_LATENCY
        value: '2000'    # 2 second latency
      - name: TOTAL_CHAOS_DURATION
        value: '60'      # 60 seconds
      - name: CONTAINER_RUNTIME
        value: containerd
        
---
# chaos-engine.yaml
apiVersion: litmuschaos.io/v1alpha1
kind: ChaosEngine
metadata:
  name: payment-chaos
spec:
  engineState: active
  appinfo:
    appns: production
    applabel: app=payment
    appkind: deployment
  chaosServiceAccount: chaos-admin
  experiments:
    - name: pod-network-latency
      spec:
        components:
          env:
            - name: TARGET_PODS
              value: 'payment-api-5f6d7c'
            - name: NETWORK_INTERFACE
              value: eth0
  annotationCheck: 'false'
  
# Run experiment
kubectl apply -f chaos-experiment.yaml
kubectl apply -f chaos-engine.yaml

# Monitor results
kubectl get chaosresult payment-chaos-pod-network-latency`;

interface ChaosEvent {
  type: 'latency' | 'failure' | 'cpu' | 'memory' | 'network';
  target: string;
  status: 'injecting' | 'active' | 'recovered' | 'pending';
  impact: 'low' | 'medium' | 'high';
}

export default function Slide153({ isActive }: { isActive: boolean }) {
  const [chaosEvents, setChaosEvents] = useState<ChaosEvent[]>([
    { type: 'latency', target: 'payment-api', status: 'pending', impact: 'medium' },
    { type: 'failure', target: 'auth-service', status: 'pending', impact: 'high' },
    { type: 'cpu', target: 'order-processor', status: 'pending', impact: 'medium' },
    { type: 'network', target: 'inventory-db', status: 'pending', impact: 'high' },
  ]);
  const [systemHealth, setSystemHealth] = useState(100);
  const [hypothesis, setHypothesis] = useState<'testing' | 'passed' | 'failed'>('testing');

  useEffect(() => {
    if (!isActive) {
      setChaosEvents(e => e.map(ev => ({ ...ev, status: 'pending' as const })));
      setSystemHealth(100);
      setHypothesis('testing');
      return;
    }

    let step = 0;
    const interval = setInterval(() => {
      if (step < 8) {
        setChaosEvents(prev => {
          const updated = [...prev];
          const eventIndex = Math.floor(step / 2);
          
          if (eventIndex < updated.length) {
            if (step % 2 === 0) {
              updated[eventIndex].status = 'injecting';
              setSystemHealth(h => Math.max(h - 10, 60));
            } else {
              updated[eventIndex].status = 'active';
              setTimeout(() => {
                setChaosEvents(p => {
                  const u = [...p];
                  if (eventIndex < u.length) {
                    u[eventIndex].status = 'recovered';
                  }
                  return u;
                });
                setSystemHealth(h => Math.min(h + 8, 100));
              }, 800);
            }
          }
          
          return updated;
        });
        step++;
      } else if (step === 8) {
        setHypothesis('passed');
        step++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive]);

  const chaosTypeIcons = {
    latency: <Activity className="w-3 h-3 text-yellow-400" />,
    failure: <XCircle className="w-3 h-3 text-red-400" />,
    cpu: <Flame className="w-3 h-3 text-orange-400" />,
    memory: <Server className="w-3 h-3 text-purple-400" />,
    network: <Zap className="w-3 h-3 text-blue-400" />,
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Breaking Things on Purpose to Build Resilience">
        Chaos Engineering
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Chaos Monkey */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-400" />
            Chaos Monkey / Gremlin
          </h4>
          <CodeBlock code={chaosMonkeyCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Litmus Chaos */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-400" />
            LitmusChaos (Kubernetes)
          </h4>
          <CodeBlock code={litmusCode} language="yaml" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-6">
            {/* Chaos Experiment Dashboard */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                Active Chaos Experiments
              </h5>

              <div className="space-y-2">
                {chaosEvents.map((event, i) => (
                  <motion.div
                    key={event.target}
                    className={`p-2 rounded-lg flex items-center justify-between ${
                      event.status === 'active' || event.status === 'injecting'
                        ? 'bg-red-500/20 border border-red-500/30'
                        : event.status === 'recovered'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      {chaosTypeIcons[event.type]}
                      <div>
                        <div className="text-[10px] font-semibold text-white/80">
                          {event.type.toUpperCase()}
                        </div>
                        <div className="text-[9px] text-white/40">{event.target}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                        event.impact === 'high' ? 'bg-red-500/20 text-red-400' :
                        event.impact === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-blue-500/20 text-blue-400'
                      }`}>
                        {event.impact}
                      </span>
                      {event.status === 'injecting' && (
                        <motion.div
                          className="w-3 h-3 rounded-full bg-orange-500"
                          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                        />
                      )}
                      {event.status === 'active' && (
                        <motion.div
                          className="w-3 h-3 rounded-full bg-red-500"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 0.3, repeat: Infinity }}
                        />
                      )}
                      {event.status === 'recovered' && (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      )}
                      {event.status === 'pending' && (
                        <div className="w-3 h-3 rounded-full bg-white/20" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* System Health */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Server className="w-4 h-4 text-matrix-400" />
                System Health During Chaos
              </h5>

              {/* Health Gauge */}
              <div className="relative h-[100px] flex items-center justify-center">
                <svg width="120" height="100" viewBox="0 0 120 100">
                  {/* Background arc */}
                  <path
                    d="M 10 80 A 50 50 0 0 1 110 80"
                    fill="none"
                    stroke="#ffffff10"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  {/* Health arc */}
                  <motion.path
                    d="M 10 80 A 50 50 0 0 1 110 80"
                    fill="none"
                    stroke={systemHealth > 80 ? '#22c55e' : systemHealth > 60 ? '#eab308' : '#ef4444'}
                    strokeWidth="10"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: systemHealth / 100 }}
                    transition={{ duration: 0.5 }}
                  />
                </svg>
                <div className="absolute text-center">
                  <motion.div
                    className={`text-2xl font-bold ${
                      systemHealth > 80 ? 'text-green-400' :
                      systemHealth > 60 ? 'text-yellow-400' : 'text-red-400'
                    }`}
                    key={systemHealth}
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                  >
                    {systemHealth}%
                  </motion.div>
                  <div className="text-[9px] text-white/40">System Health</div>
                </div>
              </div>

              {/* Hypothesis Status */}
              <motion.div
                className={`mt-4 p-3 rounded-lg text-center ${
                  hypothesis === 'passed'
                    ? 'bg-green-500/20 border border-green-500/30'
                    : hypothesis === 'failed'
                    ? 'bg-red-500/20 border border-red-500/30'
                    : 'bg-violet-500/10 border border-violet-500/30'
                }`}
                animate={hypothesis === 'testing' ? { opacity: [0.5, 1, 0.5] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <div className={`text-sm font-semibold ${
                  hypothesis === 'passed' ? 'text-green-400' :
                  hypothesis === 'failed' ? 'text-red-400' : 'text-violet-400'
                }`}>
                  {hypothesis === 'testing' && '🔬 Testing Hypothesis...'}
                  {hypothesis === 'passed' && '✅ Hypothesis Validated!'}
                  {hypothesis === 'failed' && '❌ Hypothesis Failed'}
                </div>
                <div className="text-[10px] text-white/50 mt-1">
                  "System remains available under 2s latency injection"
                </div>
              </motion.div>
            </div>

            {/* Chaos Engineering Principles */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-400" />
                Chaos Principles
              </h5>

              <div className="space-y-2">
                {[
                  { title: 'Build Hypothesis', desc: 'Define steady state behavior' },
                  { title: 'Vary Real-world Events', desc: 'Inject realistic failures' },
                  { title: 'Run in Production', desc: 'Test real infrastructure' },
                  { title: 'Automate Continuously', desc: 'Run experiments regularly' },
                  { title: 'Minimize Blast Radius', desc: 'Start small, scale up' },
                ].map((principle, i) => (
                  <motion.div
                    key={principle.title}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-[10px] font-semibold text-orange-400">
                      {i + 1}. {principle.title}
                    </div>
                    <div className="text-[9px] text-white/50">{principle.desc}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-orange-400 text-center font-semibold">
                  🔥 "Embrace Failure as a Feature"
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
