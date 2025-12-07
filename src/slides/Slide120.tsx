import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, AnimatedCodeComparison } from '@/components/ui';
import { Rocket, GitBranch, Container, Cloud, Shield, Zap, CheckCircle, Server, Database, Network } from 'lucide-react';

const cicdComparison = {
  left: {
    title: 'GitHub Actions',
    language: 'yaml' as const,
    code: `name: Deploy Pipeline
on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      
      - run: pnpm install --frozen-lockfile
      - run: pnpm test --coverage
      - run: pnpm build
      
      - uses: docker/build-push-action@v5
        with:
          push: true
          tags: ghcr.io/app:sha-\${{ github.sha }}
  
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: azure/k8s-deploy@v4
        with:
          manifests: k8s/
          images: ghcr.io/app:sha-\${{ github.sha }}`,
  },
  right: {
    title: 'GitLab CI',
    language: 'yaml' as const,
    code: `stages:
  - build
  - test
  - deploy

variables:
  IMAGE: \$CI_REGISTRY_IMAGE:\$CI_COMMIT_SHA

build:
  stage: build
  image: docker:24-dind
  script:
    - docker build -t \$IMAGE .
    - docker push \$IMAGE

test:
  stage: test
  image: node:20-alpine
  cache:
    paths:
      - node_modules/
  script:
    - pnpm install --frozen-lockfile
    - pnpm test --coverage
  coverage: '/All files.*?(\d+.\d+)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura.xml

deploy:
  stage: deploy
  image: bitnami/kubectl:latest
  environment:
    name: production
    url: https://app.example.com
  script:
    - kubectl set image deploy/app app=\$IMAGE
  only:
    - main`,
  },
};

const dockerVsK8sComparison = {
  left: {
    title: 'Docker Compose',
    language: 'yaml' as const,
    code: `version: '3.8'
services:
  api:
    build: ./api
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgres://db:5432
    depends_on:
      db:
        condition: service_healthy
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      retries: 3

  db:
    image: postgres:15-alpine
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]

volumes:
  pgdata:

# Best for: Local dev, single-host, small scale
# Scaling: docker compose up --scale api=3`,
  },
  right: {
    title: 'Kubernetes',
    language: 'yaml' as const,
    code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: api
  template:
    spec:
      containers:
        - name: api
          image: api:v1.2.3
          resources:
            limits:
              cpu: "500m"
              memory: "512Mi"
          livenessProbe:
            httpGet:
              path: /health
              port: 3000
            periodSeconds: 10
          readinessProbe:
            httpGet:
              path: /ready
              port: 3000
# Best for: Production, multi-host, large scale
# Scaling: kubectl scale deploy/api --replicas=10`,
  },
};

export default function Slide120({ isActive }: { isActive: boolean }) {
  const [metrics, setMetrics] = useState({
    deployments: 0,
    uptime: 0,
    containers: 0,
    regions: 0,
  });

  const [toolScores, setToolScores] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!isActive) {
      setMetrics({ deployments: 0, uptime: 0, containers: 0, regions: 0 });
      setToolScores({});
      return;
    }

    // Animate metrics
    const targets = { deployments: 247, uptime: 99.97, containers: 1248, regions: 12 };
    const duration = 2000;
    const startTime = Date.now();

    const animateMetrics = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setMetrics({
        deployments: Math.round(targets.deployments * eased),
        uptime: Number((targets.uptime * eased).toFixed(2)),
        containers: Math.round(targets.containers * eased),
        regions: Math.round(targets.regions * eased),
      });

      if (progress < 1) {
        requestAnimationFrame(animateMetrics);
      }
    };

    animateMetrics();

    // Animate tool scores
    const tools = [
      { name: 'GitHub Actions', score: 92 },
      { name: 'GitLab CI', score: 90 },
      { name: 'Docker', score: 95 },
      { name: 'Kubernetes', score: 88 },
      { name: 'Terraform', score: 91 },
      { name: 'Prometheus', score: 94 },
    ];

    tools.forEach((tool, i) => {
      setTimeout(() => {
        setToolScores(prev => ({ ...prev, [tool.name]: tool.score }));
      }, 500 + i * 200);
    });
  }, [isActive]);

  const devOpsTools = [
    { name: 'GitHub Actions', category: 'CI/CD', icon: GitBranch, color: '#8B5CF6' },
    { name: 'Docker', category: 'Container', icon: Container, color: '#2496ED' },
    { name: 'Kubernetes', category: 'Orchestration', icon: Cloud, color: '#326CE5' },
    { name: 'Terraform', category: 'IaC', icon: Server, color: '#7B42BC' },
    { name: 'Prometheus', category: 'Monitoring', icon: Zap, color: '#E6522C' },
    { name: 'Istio', category: 'Service Mesh', icon: Network, color: '#466BB0' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="CI/CD, Containers, Orchestration & Monitoring"
      >
        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          DevOps Final Showdown
        </span>
      </SlideTitle>

      {/* Metrics Dashboard */}
      <motion.div
        className="grid grid-cols-4 gap-4 mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {[
          { label: 'Deployments/Week', value: metrics.deployments, icon: Rocket, color: '#8B5CF6', suffix: '' },
          { label: 'Uptime SLA', value: metrics.uptime, icon: Shield, color: '#10b981', suffix: '%' },
          { label: 'Active Containers', value: metrics.containers, icon: Container, color: '#3B82F6', suffix: '' },
          { label: 'Global Regions', value: metrics.regions, icon: Cloud, color: '#F59E0B', suffix: '' },
        ].map((metric, i) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1 }}
            >
              <GlassCard className="p-4 text-center relative overflow-hidden">
                <motion.div
                  className="absolute inset-0 opacity-10"
                  style={{ backgroundColor: metric.color }}
                  animate={{ opacity: [0.05, 0.15, 0.05] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: metric.color }} />
                <div className="text-2xl font-bold" style={{ color: metric.color }}>
                  {metric.value}{metric.suffix}
                </div>
                <div className="text-xs text-white/60">{metric.label}</div>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Code Comparisons */}
      <div className="grid grid-cols-2 gap-4 mb-4 flex-1">
        <GlassCard className="p-3">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-purple-400" />
            CI/CD Pipeline Comparison
          </h4>
          <AnimatedCodeComparison
            leftCode={cicdComparison.left}
            rightCode={cicdComparison.right}
          />
        </GlassCard>

        <GlassCard className="p-3">
          <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
            <Container className="w-4 h-4 text-blue-400" />
            Container Orchestration
          </h4>
          <AnimatedCodeComparison
            leftCode={dockerVsK8sComparison.left}
            rightCode={dockerVsK8sComparison.right}
          />
        </GlassCard>
      </div>

      {/* Tool Scores */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              DevOps Tool Proficiency Scores
            </h4>
            <div className="text-xs text-white/40">
              Based on adoption, ecosystem, and developer satisfaction
            </div>
          </div>

          <div className="grid grid-cols-6 gap-3">
            {devOpsTools.map((tool, i) => {
              const Icon = tool.icon;
              const score = toolScores[tool.name] || 0;
              
              return (
                <motion.div
                  key={tool.name}
                  className="relative"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="p-3 rounded-lg bg-white/5 text-center relative overflow-hidden">
                    {/* Progress ring background */}
                    <svg className="w-14 h-14 mx-auto mb-2" viewBox="0 0 56 56">
                      <circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="4"
                      />
                      <motion.circle
                        cx="28"
                        cy="28"
                        r="24"
                        fill="none"
                        stroke={tool.color}
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={`${score * 1.5} 150`}
                        transform="rotate(-90 28 28)"
                        initial={{ strokeDasharray: '0 150' }}
                        animate={{ strokeDasharray: `${score * 1.5} 150` }}
                        transition={{ duration: 1, delay: 0.7 + i * 0.1 }}
                      />
                      <text
                        x="28"
                        y="32"
                        textAnchor="middle"
                        className="text-sm font-bold"
                        fill={tool.color}
                      >
                        {score}
                      </text>
                    </svg>
                    
                    <Icon 
                      className="w-4 h-4 mx-auto mb-1" 
                      style={{ color: tool.color }} 
                    />
                    <div className="text-xs font-semibold">{tool.name}</div>
                    <div className="text-[9px] text-white/40">{tool.category}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Key Takeaways */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { title: 'Automate Everything', desc: 'CI/CD, IaC, GitOps' },
              { title: 'Containerize', desc: 'Docker + K8s for scale' },
              { title: 'Observe Always', desc: 'Metrics, logs, traces' },
              { title: 'Secure by Default', desc: 'Zero trust, mTLS' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                className="p-3 rounded-lg bg-gradient-to-br from-primary-500/10 to-matrix-500/10 border border-primary-500/20"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-primary-400">{item.title}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Section Complete Badge */}
      <motion.div
        className="absolute bottom-4 right-4"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, type: 'spring' }}
      >
        <div className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/40 flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-400" />
          <span className="text-xs font-semibold">Section 8 Complete: DevOps & Deployment</span>
        </div>
      </motion.div>
    </SlideLayout>
  );
}
