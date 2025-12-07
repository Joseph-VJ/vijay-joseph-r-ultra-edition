import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Container, Layers, Network, Settings, RefreshCw, Activity } from 'lucide-react';

const dockerCode = `# Multi-stage Dockerfile for Node.js
FROM node:20-alpine AS builder
WORKDIR /app

# Copy dependency files first (cache optimization)
COPY package*.json ./
RUN npm ci --only=production

# Copy source and build
COPY . .
RUN npm run build

# Production image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

# Create non-root user
RUN addgroup -S nodejs && adduser -S nodejs -G nodejs

# Copy built assets
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./

USER nodejs
EXPOSE 3000

CMD ["node", "dist/main.js"]

# Health check
HEALTHCHECK --interval=30s --timeout=3s \\
  CMD wget --no-verbose --tries=1 --spider \\
  http://localhost:3000/health || exit 1`;

const composeCode = `# docker-compose.yml
version: '3.9'

services:
  api:
    build: ./api
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://db:5432/app
      - REDIS_URL=redis://redis:6379
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    deploy:
      replicas: 3
      resources:
        limits:
          cpus: '0.5'
          memory: 512M

  db:
    image: postgres:16-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: app
      POSTGRES_PASSWORD_FILE: /run/secrets/db_password
    healthcheck:
      test: ["CMD-SHELL", "pg_isready"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:`;

const k8sCode = `# Kubernetes Deployment
apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api
  template:
    metadata:
      labels:
        app: api
    spec:
      containers:
      - name: api
        image: myregistry/api:v1.2.0
        ports:
        - containerPort: 3000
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
          periodSeconds: 5
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 3
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: db-secrets
              key: url
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: api-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: api-deployment
  minReplicas: 3
  maxReplicas: 10
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70`;

const containers = [
  { name: 'api-1', status: 'running', cpu: 45, memory: 256 },
  { name: 'api-2', status: 'running', cpu: 62, memory: 312 },
  { name: 'api-3', status: 'running', cpu: 38, memory: 198 },
  { name: 'redis', status: 'running', cpu: 15, memory: 128 },
  { name: 'postgres', status: 'running', cpu: 28, memory: 384 },
];

export default function Slide69({ isActive }: { isActive: boolean }) {
  const [containerStats, setContainerStats] = useState(containers);

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setContainerStats(prev => prev.map(c => ({
        ...c,
        cpu: Math.max(10, Math.min(95, c.cpu + (Math.random() - 0.5) * 20)),
        memory: Math.max(100, Math.min(500, c.memory + (Math.random() - 0.5) * 50)),
      })));
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Docker, Compose & Kubernetes"
      >
        Container Orchestration
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Dockerfile */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Container className="w-4 h-4 text-cyber-violet-400" />
            Dockerfile
          </h4>
          <CodeBlock 
            code={dockerCode} 
            language="dockerfile" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Docker Compose */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-matrix-green-400" />
            Docker Compose
          </h4>
          <CodeBlock 
            code={composeCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Kubernetes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-amber-400" />
            Kubernetes
          </h4>
          <CodeBlock 
            code={k8sCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Container Dashboard */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-neon-pink-400" />
            Container Dashboard (Live)
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
            {containerStats.map((container, i) => (
              <motion.div
                key={container.name}
                className="p-3 rounded-lg bg-white/5 border border-white/10"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">{container.name}</span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-matrix-green-400 animate-pulse" />
                    <span className="text-[10px] text-matrix-green-400">running</span>
                  </span>
                </div>

                {/* CPU */}
                <div className="mb-2">
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/50">CPU</span>
                    <span className="text-cyan-400">{Math.round(container.cpu)}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        container.cpu > 80 ? 'bg-red-400' :
                        container.cpu > 60 ? 'bg-amber-400' : 'bg-cyan-400'
                      }`}
                      animate={{ width: `${container.cpu}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Memory */}
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/50">Memory</span>
                    <span className="text-purple-400">{Math.round(container.memory)}MB</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-purple-400 rounded-full"
                      animate={{ width: `${(container.memory / 512) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Orchestration concepts */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { icon: RefreshCw, label: 'Rolling Updates', desc: 'Zero-downtime deployments' },
              { icon: Settings, label: 'Service Discovery', desc: 'Automatic DNS & load balancing' },
              { icon: Activity, label: 'Auto Scaling', desc: 'Scale based on metrics' },
              { icon: Container, label: 'Self Healing', desc: 'Restart failed containers' },
            ].map((concept, i) => {
              const Icon = concept.icon;
              return (
                <motion.div
                  key={concept.label}
                  className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <Icon className="w-5 h-5 text-cyber-violet-400" />
                  <div>
                    <div className="text-xs font-semibold">{concept.label}</div>
                    <div className="text-[10px] text-white/50">{concept.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
