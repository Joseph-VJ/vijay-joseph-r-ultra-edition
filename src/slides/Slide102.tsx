import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, Rocket, Check, Clock, AlertCircle, Play } from 'lucide-react';

const githubActionsCode = `# .github/workflows/ci.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

env:
  NODE_VERSION: '20'
  REGISTRY: ghcr.io
  IMAGE_NAME: \${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: \${{ env.NODE_VERSION }}
          cache: 'pnpm'
      
      - name: Install dependencies
        run: pnpm install --frozen-lockfile
      
      - name: Run linting
        run: pnpm lint
      
      - name: Run type check
        run: pnpm type-check
      
      - name: Run tests
        run: pnpm test:coverage
      
      - name: Upload coverage
        uses: codecov/codecov-action@v4
        with:
          token: \${{ secrets.CODECOV_TOKEN }}

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      
      - name: Build application
        run: pnpm build
      
      - name: Upload build artifact
        uses: actions/upload-artifact@v4
        with:
          name: build
          path: dist/`;

const githubActionsDeployCode = `# Continued: Deploy job
  deploy:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    environment: production
    
    permissions:
      contents: read
      packages: write
      id-token: write  # For OIDC
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Download build artifact
        uses: actions/download-artifact@v4
        with:
          name: build
          path: dist/
      
      # Docker build & push
      - name: Log in to Container Registry
        uses: docker/login-action@v3
        with:
          registry: \${{ env.REGISTRY }}
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      
      - name: Build and push Docker image
        uses: docker/build-push-action@v5
        with:
          context: .
          push: true
          tags: |
            \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:latest
            \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}
      
      # Deploy to Kubernetes
      - name: Deploy to K8s
        uses: azure/k8s-deploy@v4
        with:
          manifests: k8s/production/
          images: \${{ env.REGISTRY }}/\${{ env.IMAGE_NAME }}:\${{ github.sha }}`;

const matrixBuildsCode = `# Matrix builds for cross-platform testing
jobs:
  test-matrix:
    strategy:
      fail-fast: false
      matrix:
        os: [ubuntu-latest, windows-latest, macos-latest]
        node: [18, 20, 22]
        exclude:
          - os: macos-latest
            node: 18
    
    runs-on: \${{ matrix.os }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node }}
      - run: npm test

# Reusable workflows
# .github/workflows/reusable-deploy.yml
name: Reusable Deploy

on:
  workflow_call:
    inputs:
      environment:
        required: true
        type: string
    secrets:
      deploy-key:
        required: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: \${{ inputs.environment }}
    steps:
      - run: echo "Deploying to \${{ inputs.environment }}"

# Call from another workflow
jobs:
  call-deploy:
    uses: ./.github/workflows/reusable-deploy.yml
    with:
      environment: staging
    secrets:
      deploy-key: \${{ secrets.DEPLOY_KEY }}`;

export default function Slide102({ isActive }: { isActive: boolean }) {
  const [pipelineStep, setPipelineStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setPipelineStep(0);
      return;
    }

    const interval = setInterval(() => {
      setPipelineStep(prev => (prev + 1) % 6);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const pipelineSteps = [
    { name: 'Checkout', icon: GitBranch, status: 'complete' },
    { name: 'Install', icon: Play, status: 'complete' },
    { name: 'Lint', icon: Check, status: 'complete' },
    { name: 'Test', icon: Check, status: 'running' },
    { name: 'Build', icon: Clock, status: 'pending' },
    { name: 'Deploy', icon: Rocket, status: 'pending' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Automate Everything with GitHub Actions"
      >
        CI/CD: GitHub Actions Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basic Pipeline */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-blue-400" />
            CI Pipeline
          </h4>
          <CodeBlock 
            code={githubActionsCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Deploy Pipeline */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-green-400" />
            CD Pipeline
          </h4>
          <CodeBlock 
            code={githubActionsDeployCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Matrix & Reusable */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Play className="w-4 h-4 text-purple-400" />
            Matrix & Reusable
          </h4>
          <CodeBlock 
            code={matrixBuildsCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Pipeline Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Play className="w-4 h-4 text-neon-pink-400" />
            Live Pipeline Execution
          </h4>

          <div className="flex items-center justify-between">
            {pipelineSteps.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === pipelineStep;
              const isComplete = i < pipelineStep;
              const isPending = i > pipelineStep;

              return (
                <div key={step.name} className="flex-1 relative">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center transition-all ${
                        isComplete ? 'bg-matrix-green-500/30 border-2 border-matrix-green-400' :
                        isActive ? 'bg-blue-500/30 border-2 border-blue-400 shadow-lg shadow-blue-500/30' :
                        'bg-white/5 border-2 border-white/20'
                      }`}
                      animate={{
                        scale: isActive ? [1, 1.1, 1] : 1,
                      }}
                      transition={{ duration: 0.5, repeat: isActive ? Infinity : 0 }}
                    >
                      {isComplete ? (
                        <Check className="w-6 h-6 text-matrix-green-400" />
                      ) : isActive ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        >
                          <Icon className="w-6 h-6 text-blue-400" />
                        </motion.div>
                      ) : (
                        <Icon className="w-6 h-6 text-white/40" />
                      )}
                    </motion.div>
                    <span className={`mt-2 text-xs font-semibold ${
                      isComplete ? 'text-matrix-green-400' :
                      isActive ? 'text-blue-400' :
                      'text-white/40'
                    }`}>
                      {step.name}
                    </span>
                  </div>

                  {i < pipelineSteps.length - 1 && (
                    <div className="absolute top-7 left-1/2 w-full h-0.5 bg-white/10">
                      <motion.div
                        className="h-full bg-matrix-green-400"
                        initial={{ width: 0 }}
                        animate={{ width: isComplete ? '100%' : '0%' }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key features */}
          <div className="grid grid-cols-5 gap-2 mt-6 pt-4 border-t border-white/10">
            {[
              { label: 'Parallel Jobs', icon: '⚡' },
              { label: 'Matrix Builds', icon: '🔢' },
              { label: 'Caching', icon: '💾' },
              { label: 'Artifacts', icon: '📦' },
              { label: 'Secrets', icon: '🔐' },
            ].map((feat, i) => (
              <motion.div
                key={feat.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="text-xl mb-1">{feat.icon}</div>
                <div className="text-xs text-white/60">{feat.label}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
