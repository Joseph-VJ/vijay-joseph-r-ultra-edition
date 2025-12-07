import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Container, Layers, Lock, Zap, Settings, Database } from 'lucide-react';

const dockerfileCode = `# Multi-stage Dockerfile for Production
# Stage 1: Dependencies
FROM node:20-alpine AS deps
WORKDIR /app

# Install dependencies based on lockfile
COPY package.json pnpm-lock.yaml ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile

# Stage 2: Builder
FROM node:20-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build-time environment variables
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=\${NEXT_PUBLIC_API_URL}

RUN npm run build

# Stage 3: Production runner
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Security: Non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy only necessary files
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]`;

const dockerComposeCode = `# docker-compose.yml
version: '3.9'

services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
      args:
        NEXT_PUBLIC_API_URL: \${API_URL}
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/app
      - REDIS_URL=redis://redis:6379
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_started
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]
      interval: 30s
      timeout: 10s
      retries: 3
    networks:
      - app-network
    deploy:
      resources:
        limits:
          cpus: '2'
          memory: 2G
        reservations:
          cpus: '0.5'
          memory: 512M

  db:
    image: postgres:16-alpine
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-network

  redis:
    image: redis:7-alpine
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data
    networks:
      - app-network

volumes:
  postgres_data:
  redis_data:

networks:
  app-network:
    driver: bridge`;

const dockerSecurityCode = `# Security Best Practices

# 1. Use specific version tags
FROM node:20.10.0-alpine3.18

# 2. Scan for vulnerabilities
# docker scout cves myimage:latest

# 3. Use .dockerignore
# .git
# node_modules
# .env*
# *.log

# 4. Minimal base image with distroless
FROM gcr.io/distroless/nodejs20-debian12
COPY --from=builder /app/dist /app
CMD ["/app/server.js"]

# 5. Read-only filesystem
# docker run --read-only --tmpfs /tmp myimage

# 6. Resource limits in compose
deploy:
  resources:
    limits:
      cpus: '2'
      memory: 2G
      pids: 100  # Process limit
    reservations:
      memory: 512M

# 7. Security options
security_opt:
  - no-new-privileges:true
cap_drop:
  - ALL
cap_add:
  - NET_BIND_SERVICE`;

export default function Slide104({ isActive }: { isActive: boolean }) {
  const [buildStep, setBuildStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setBuildStep(0);
      return;
    }

    const interval = setInterval(() => {
      setBuildStep(prev => (prev + 1) % 4);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const layers = [
    { name: 'Base Image', size: '~50MB', color: '#8B5CF6' },
    { name: 'Dependencies', size: '~150MB', color: '#ec4899' },
    { name: 'Build Output', size: '~30MB', color: '#10b981' },
    { name: 'Runtime Only', size: '~80MB', color: '#f59e0b' },
  ];

  const buildStages = ['deps', 'builder', 'runner', 'final'];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Multi-Stage Builds & Container Best Practices"
      >
        Docker Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Multi-stage Dockerfile */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Multi-Stage Build
          </h4>
          <CodeBlock 
            code={dockerfileCode} 
            language="dockerfile" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Docker Compose */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Container className="w-4 h-4 text-green-400" />
            Docker Compose
          </h4>
          <CodeBlock 
            code={dockerComposeCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Security */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-red-400" />
            Security Best Practices
          </h4>
          <CodeBlock 
            code={dockerSecurityCode} 
            language="dockerfile" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Build Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Layer visualization */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-neon-pink-400" />
                Image Layer Stack
              </h4>
              <div className="space-y-1">
                {layers.map((layer, i) => (
                  <motion.div
                    key={layer.name}
                    className="relative"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div
                      className="h-12 rounded flex items-center justify-between px-4"
                      style={{ 
                        backgroundColor: `${layer.color}20`,
                        borderLeft: `4px solid ${layer.color}` 
                      }}
                    >
                      <span className="text-sm font-medium">{layer.name}</span>
                      <span className="text-xs text-white/60">{layer.size}</span>
                    </div>
                    {i < layers.length - 1 && (
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-white/30">
                        ↓
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-matrix-green-500/10 rounded-lg border border-matrix-green-500/30">
                <div className="text-xs text-matrix-green-400">💡 Final image: ~80MB (vs ~230MB traditional)</div>
                <div className="text-xs text-white/50 mt-1">Multi-stage discards intermediate layers</div>
              </div>
            </div>

            {/* Build process */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Build Process
              </h4>
              <div className="space-y-3">
                {[
                  { stage: 'deps', label: 'Install Dependencies', desc: 'pnpm install --frozen-lockfile' },
                  { stage: 'builder', label: 'Build Application', desc: 'npm run build' },
                  { stage: 'runner', label: 'Create Runtime', desc: 'Copy only production files' },
                  { stage: 'final', label: 'Ready to Deploy', desc: 'Minimal, secure image' },
                ].map((step, i) => {
                  const isActive = i === buildStep;
                  const isComplete = i < buildStep;
                  
                  return (
                    <motion.div
                      key={step.stage}
                      className={`p-3 rounded-lg border-2 transition-all ${
                        isComplete ? 'border-matrix-green-400 bg-matrix-green-500/10' :
                        isActive ? 'border-primary-400 bg-primary-500/10' :
                        'border-white/10 bg-white/5'
                      }`}
                      animate={isActive ? { scale: [1, 1.02, 1] } : {}}
                      transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className={`text-sm font-semibold ${
                            isComplete ? 'text-matrix-green-400' :
                            isActive ? 'text-primary-400' :
                            'text-white/60'
                          }`}>
                            {step.label}
                          </div>
                          <div className="text-xs text-white/40">{step.desc}</div>
                        </div>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          isComplete ? 'bg-matrix-green-500' :
                          isActive ? 'bg-primary-500' :
                          'bg-white/10'
                        }`}>
                          {isComplete ? '✓' : isActive ? '●' : i + 1}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Key commands */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { cmd: 'docker build', desc: 'Build image' },
              { cmd: 'docker compose up', desc: 'Start stack' },
              { cmd: 'docker scout', desc: 'Security scan' },
              { cmd: 'docker exec', desc: 'Run command' },
              { cmd: 'docker logs', desc: 'View output' },
            ].map((item, i) => (
              <motion.div
                key={item.cmd}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="text-xs font-mono text-primary-400">{item.cmd}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
