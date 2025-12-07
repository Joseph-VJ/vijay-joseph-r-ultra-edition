import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Box, Server, Globe, Database, Shield, Settings } from 'lucide-react';

const k8sDeploymentCode = `# kubernetes/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: app
  labels:
    app: myapp
    version: v1
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
        version: v1
      annotations:
        prometheus.io/scrape: "true"
        prometheus.io/port: "3000"
    spec:
      serviceAccountName: app-sa
      containers:
        - name: app
          image: ghcr.io/myorg/app:v1.2.3
          ports:
            - containerPort: 3000
          env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: app-secrets
                  key: database-url
          resources:
            requests:
              memory: "256Mi"
              cpu: "250m"
            limits:
              memory: "512Mi"
              cpu: "500m"
          livenessProbe:
            httpGet:
              path: /health
              port: 3000
            initialDelaySeconds: 10
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /ready
              port: 3000
            initialDelaySeconds: 5
            periodSeconds: 5`;

const k8sServiceIngressCode = `# Service & Ingress
---
apiVersion: v1
kind: Service
metadata:
  name: app-service
spec:
  selector:
    app: myapp
  ports:
    - port: 80
      targetPort: 3000
  type: ClusterIP
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: app-ingress
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
    nginx.ingress.kubernetes.io/rate-limit: "100"
spec:
  tls:
    - hosts:
        - app.example.com
      secretName: app-tls
  rules:
    - host: app.example.com
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: app-service
                port:
                  number: 80
---
# Horizontal Pod Autoscaler
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: app-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: app
  minReplicas: 2
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
    - type: Resource
      resource:
        name: memory
        target:
          type: Utilization
          averageUtilization: 80`;

const k8sHelmCode = `# Helm Chart values.yaml
replicaCount: 3

image:
  repository: ghcr.io/myorg/app
  tag: "v1.2.3"
  pullPolicy: IfNotPresent

service:
  type: ClusterIP
  port: 80

ingress:
  enabled: true
  className: nginx
  annotations:
    cert-manager.io/cluster-issuer: letsencrypt
  hosts:
    - host: app.example.com
      paths:
        - path: /
          pathType: Prefix
  tls:
    - secretName: app-tls
      hosts:
        - app.example.com

resources:
  limits:
    cpu: 500m
    memory: 512Mi
  requests:
    cpu: 250m
    memory: 256Mi

autoscaling:
  enabled: true
  minReplicas: 2
  maxReplicas: 10
  targetCPUUtilization: 70

# Helm install command:
# helm upgrade --install app ./charts/app \\
#   -f values.yaml \\
#   -n production \\
#   --set image.tag=\$CI_COMMIT_SHA`;

export default function Slide105({ isActive }: { isActive: boolean }) {
  const [podCount, setPodCount] = useState(3);
  const [scalingUp, setScalingUp] = useState(true);

  useEffect(() => {
    if (!isActive) {
      setPodCount(3);
      return;
    }

    const interval = setInterval(() => {
      setPodCount(prev => {
        if (prev >= 6) {
          setScalingUp(false);
          return prev - 1;
        }
        if (prev <= 2) {
          setScalingUp(true);
          return prev + 1;
        }
        return scalingUp ? prev + 1 : prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, scalingUp]);

  const pods = Array.from({ length: podCount }, (_, i) => ({
    id: i,
    status: i < podCount - 1 ? 'running' : 'scaling',
  }));

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Container Orchestration at Scale"
      >
        Kubernetes Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Deployment */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-blue-400" />
            Deployment Config
          </h4>
          <CodeBlock 
            code={k8sDeploymentCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Service & Ingress */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-green-400" />
            Service & HPA
          </h4>
          <CodeBlock 
            code={k8sServiceIngressCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Helm */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-purple-400" />
            Helm Values
          </h4>
          <CodeBlock 
            code={k8sHelmCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Kubernetes Architecture Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Server className="w-4 h-4 text-neon-pink-400" />
            Live Cluster Visualization
          </h4>

          <svg width="100%" height="220" viewBox="0 0 800 220">
            {/* Control Plane */}
            <rect x="20" y="20" width="180" height="180" rx="8" fill="rgba(139, 92, 246, 0.1)" stroke="rgba(139, 92, 246, 0.4)" strokeWidth="2" />
            <text x="110" y="45" textAnchor="middle" className="fill-primary-400 text-xs font-bold">Control Plane</text>
            
            {/* Control Plane components */}
            {[
              { name: 'API Server', y: 70 },
              { name: 'etcd', y: 100 },
              { name: 'Scheduler', y: 130 },
              { name: 'Controller', y: 160 },
            ].map((comp, i) => (
              <g key={comp.name}>
                <rect x="35" y={comp.y - 12} width="150" height="24" rx="4" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.4)" />
                <text x="110" y={comp.y + 4} textAnchor="middle" className="fill-white text-[10px]">{comp.name}</text>
              </g>
            ))}

            {/* Arrow to nodes */}
            <motion.path
              d="M 200 110 L 260 110"
              stroke="rgba(255,255,255,0.3)"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
            />
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255,255,255,0.5)" />
              </marker>
            </defs>

            {/* Worker Nodes */}
            <rect x="280" y="20" width="500" height="180" rx="8" fill="rgba(16, 185, 129, 0.1)" stroke="rgba(16, 185, 129, 0.4)" strokeWidth="2" />
            <text x="530" y="45" textAnchor="middle" className="fill-matrix-green-400 text-xs font-bold">Worker Nodes</text>

            {/* Pods */}
            <g>
              <text x="310" y="70" className="fill-white/60 text-[10px]">Pods ({podCount} replicas)</text>
              <motion.g>
                {pods.map((pod, i) => {
                  const x = 300 + (i % 4) * 110;
                  const y = 85 + Math.floor(i / 4) * 60;
                  const isNew = pod.status === 'scaling';
                  
                  return (
                    <motion.g
                      key={`pod-${i}`}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: 1, 
                        scale: 1,
                        boxShadow: isNew ? '0 0 20px rgba(16, 185, 129, 0.5)' : 'none'
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <rect
                        x={x}
                        y={y}
                        width="100"
                        height="45"
                        rx="6"
                        fill={isNew ? 'rgba(16, 185, 129, 0.3)' : 'rgba(16, 185, 129, 0.15)'}
                        stroke={isNew ? '#10b981' : 'rgba(16, 185, 129, 0.4)'}
                        strokeWidth={isNew ? 2 : 1}
                      />
                      <text x={x + 50} y={y + 18} textAnchor="middle" className="fill-white text-[10px] font-medium">
                        Pod {i + 1}
                      </text>
                      <text x={x + 50} y={y + 32} textAnchor="middle" className="fill-matrix-green-400 text-[9px]">
                        {isNew ? '● Starting' : '● Running'}
                      </text>
                    </motion.g>
                  );
                })}
              </motion.g>
            </g>

            {/* Service */}
            <rect x="600" y="80" width="80" height="60" rx="6" fill="rgba(236, 72, 153, 0.2)" stroke="rgba(236, 72, 153, 0.6)" strokeWidth="2" />
            <text x="640" y="105" textAnchor="middle" className="fill-neon-pink-400 text-[10px] font-medium">Service</text>
            <text x="640" y="120" textAnchor="middle" className="fill-white/60 text-[9px]">:80 → :3000</text>

            {/* Load indicator */}
            <rect x="700" y="80" width="70" height="60" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="2" />
            <text x="735" y="100" textAnchor="middle" className="fill-yellow-400 text-[9px] font-medium">HPA</text>
            <text x="735" y="115" textAnchor="middle" className="fill-white text-[12px] font-bold">{Math.round(30 + podCount * 8)}%</text>
            <text x="735" y="128" textAnchor="middle" className="fill-white/50 text-[8px]">CPU Usage</text>
          </svg>

          {/* Key concepts */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Pods', icon: Box, desc: 'Smallest unit' },
              { label: 'Service', icon: Globe, desc: 'Load balancing' },
              { label: 'Ingress', icon: Shield, desc: 'External access' },
              { label: 'ConfigMap', icon: Settings, desc: 'Configuration' },
              { label: 'Secret', icon: Shield, desc: 'Sensitive data' },
              { label: 'PV/PVC', icon: Database, desc: 'Persistent storage' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="text-center p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <Icon className="w-4 h-4 mx-auto mb-1 text-primary-400" />
                  <div className="text-xs font-medium">{item.label}</div>
                  <div className="text-[9px] text-white/50">{item.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
