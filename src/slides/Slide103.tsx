import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitMerge, Play, Check, Clock, AlertCircle, Settings } from 'lucide-react';

const gitlabCICode = `# .gitlab-ci.yml
stages:
  - validate
  - test
  - build
  - deploy

variables:
  NODE_VERSION: "20"
  DOCKER_TLS_CERTDIR: "/certs"
  REGISTRY: registry.gitlab.com

default:
  image: node:\${NODE_VERSION}-alpine
  cache:
    key: \${CI_COMMIT_REF_SLUG}
    paths:
      - node_modules/
      - .pnpm-store

# Validate stage
lint:
  stage: validate
  script:
    - pnpm install --frozen-lockfile
    - pnpm lint
    - pnpm type-check
  rules:
    - if: \$CI_PIPELINE_SOURCE == "merge_request_event"
    - if: \$CI_COMMIT_BRANCH == "main"

# Test stage with parallel execution
test:
  stage: test
  parallel: 3
  script:
    - pnpm install --frozen-lockfile
    - pnpm test:ci --shard=\$CI_NODE_INDEX/\$CI_NODE_TOTAL
  coverage: '/Coverage: ([0-9.]+)%/'
  artifacts:
    reports:
      coverage_report:
        coverage_format: cobertura
        path: coverage/cobertura.xml
      junit: junit.xml`;

const gitlabBuildDeployCode = `# Build stage
build:
  stage: build
  image: docker:24-dind
  services:
    - docker:24-dind
  before_script:
    - docker login -u \$CI_REGISTRY_USER -p \$CI_REGISTRY_PASSWORD \$CI_REGISTRY
  script:
    - docker build --cache-from \$CI_REGISTRY_IMAGE:latest -t \$CI_REGISTRY_IMAGE:\$CI_COMMIT_SHA .
    - docker push \$CI_REGISTRY_IMAGE:\$CI_COMMIT_SHA
  rules:
    - if: \$CI_COMMIT_BRANCH == "main"

# Deploy with environments
deploy_staging:
  stage: deploy
  environment:
    name: staging
    url: https://staging.example.com
  script:
    - kubectl set image deployment/app app=\$CI_REGISTRY_IMAGE:\$CI_COMMIT_SHA
  rules:
    - if: \$CI_COMMIT_BRANCH == "main"
  when: manual

deploy_production:
  stage: deploy
  environment:
    name: production
    url: https://example.com
  script:
    - kubectl set image deployment/app app=\$CI_REGISTRY_IMAGE:\$CI_COMMIT_SHA
  rules:
    - if: \$CI_COMMIT_TAG
  needs:
    - deploy_staging
  when: manual

# Include templates
include:
  - template: Security/SAST.gitlab-ci.yml
  - template: Security/Dependency-Scanning.gitlab-ci.yml
  - local: .gitlab/ci/custom.yml`;

const gitlabAdvancedCode = `# Advanced GitLab CI Features

# Parent-child pipelines
trigger_downstream:
  stage: deploy
  trigger:
    include: child-pipeline.yml
    strategy: depend

# Dynamic child pipelines
generate_pipelines:
  stage: validate
  script:
    - python generate_matrix.py > child-jobs.yml
  artifacts:
    paths:
      - child-jobs.yml

run_dynamic:
  stage: test
  trigger:
    include:
      - artifact: child-jobs.yml
        job: generate_pipelines
    strategy: depend

# DAG (Directed Acyclic Graph)
# Specify explicit dependencies
build_frontend:
  stage: build
  needs: ["lint"]  # Start as soon as lint completes
  script:
    - pnpm build:frontend

build_backend:
  stage: build
  needs: ["lint"]  # Runs in parallel with frontend
  script:
    - pnpm build:backend

deploy:
  stage: deploy
  needs:
    - job: build_frontend
      artifacts: true
    - job: build_backend
      artifacts: true`;

export default function Slide103({ isActive }: { isActive: boolean }) {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setStage(0);
      return;
    }

    const interval = setInterval(() => {
      setStage(prev => (prev + 1) % 5);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const stages = ['validate', 'test', 'build', 'deploy-staging', 'deploy-prod'];

  const dagNodes = [
    { id: 'lint', x: 100, y: 150, stage: 0 },
    { id: 'test', x: 250, y: 100, stage: 1 },
    { id: 'security', x: 250, y: 200, stage: 1 },
    { id: 'build-fe', x: 400, y: 80, stage: 2 },
    { id: 'build-be', x: 400, y: 160, stage: 2 },
    { id: 'build-api', x: 400, y: 240, stage: 2 },
    { id: 'deploy', x: 550, y: 150, stage: 3 },
  ];

  const dagEdges = [
    { from: 'lint', to: 'test' },
    { from: 'lint', to: 'security' },
    { from: 'test', to: 'build-fe' },
    { from: 'test', to: 'build-be' },
    { from: 'security', to: 'build-api' },
    { from: 'build-fe', to: 'deploy' },
    { from: 'build-be', to: 'deploy' },
    { from: 'build-api', to: 'deploy' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Enterprise-Grade CI/CD with Auto DevOps"
      >
        GitLab CI/CD Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Basic Pipeline */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-orange-400" />
            Pipeline Configuration
          </h4>
          <CodeBlock 
            code={gitlabCICode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Build & Deploy */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Play className="w-4 h-4 text-green-400" />
            Build & Deploy
          </h4>
          <CodeBlock 
            code={gitlabBuildDeployCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Advanced Features */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-purple-400" />
            Advanced Patterns
          </h4>
          <CodeBlock 
            code={gitlabAdvancedCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* DAG Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <GitMerge className="w-4 h-4 text-neon-pink-400" />
            DAG Pipeline Visualization
          </h4>

          <svg width="100%" height="280" viewBox="0 0 700 280">
            {/* Stage columns */}
            {['Validate', 'Test', 'Build', 'Deploy'].map((label, i) => (
              <g key={label}>
                <rect
                  x={50 + i * 160}
                  y={30}
                  width={140}
                  height={230}
                  rx={8}
                  fill="rgba(255,255,255,0.03)"
                  stroke="rgba(255,255,255,0.1)"
                />
                <text
                  x={120 + i * 160}
                  y={20}
                  textAnchor="middle"
                  className="fill-white/60 text-xs font-medium"
                >
                  {label}
                </text>
              </g>
            ))}

            {/* Edges */}
            {dagEdges.map((edge, i) => {
              const from = dagNodes.find(n => n.id === edge.from)!;
              const to = dagNodes.find(n => n.id === edge.to)!;
              const fromActive = from.stage <= stage;
              const toActive = to.stage <= stage;
              
              return (
                <motion.line
                  key={i}
                  x1={from.x + 45}
                  y1={from.y}
                  x2={to.x - 45}
                  y2={to.y}
                  stroke={fromActive && toActive ? '#10b981' : 'rgba(255,255,255,0.2)'}
                  strokeWidth={2}
                  strokeDasharray={fromActive && toActive ? '0' : '4 4'}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                />
              );
            })}

            {/* Nodes */}
            {dagNodes.map((node, i) => {
              const isComplete = node.stage < stage;
              const isCurrent = node.stage === stage;
              
              return (
                <motion.g
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <motion.rect
                    x={node.x - 40}
                    y={node.y - 20}
                    width={80}
                    height={40}
                    rx={8}
                    fill={
                      isComplete ? 'rgba(16, 185, 129, 0.3)' :
                      isCurrent ? 'rgba(139, 92, 246, 0.3)' :
                      'rgba(255, 255, 255, 0.1)'
                    }
                    stroke={
                      isComplete ? '#10b981' :
                      isCurrent ? '#8B5CF6' :
                      'rgba(255, 255, 255, 0.2)'
                    }
                    strokeWidth={2}
                    animate={isCurrent ? {
                      boxShadow: ['0 0 0 0 rgba(139, 92, 246, 0)', '0 0 0 10px rgba(139, 92, 246, 0)'],
                    } : {}}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    className={`text-xs font-semibold ${
                      isComplete ? 'fill-matrix-green-400' :
                      isCurrent ? 'fill-primary-400' :
                      'fill-white/60'
                    }`}
                  >
                    {node.id}
                  </text>
                  {isComplete && (
                    <circle cx={node.x + 30} cy={node.y - 10} r={8} fill="#10b981" />
                  )}
                  {isComplete && (
                    <text x={node.x + 30} y={node.y - 6} textAnchor="middle" className="fill-white text-[8px]">✓</text>
                  )}
                </motion.g>
              );
            })}
          </svg>

          {/* Features comparison */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Auto DevOps', desc: 'Zero-config CI' },
              { label: 'Environments', desc: 'Track deployments' },
              { label: 'Review Apps', desc: 'Preview PRs' },
              { label: 'SAST/DAST', desc: 'Security scans' },
              { label: 'Multi-project', desc: 'Pipeline triggers' },
            ].map((feat, i) => (
              <motion.div
                key={feat.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-orange-400">{feat.label}</div>
                <div className="text-[10px] text-white/50">{feat.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
