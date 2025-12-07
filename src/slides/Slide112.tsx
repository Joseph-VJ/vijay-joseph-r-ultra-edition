import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, RefreshCw, Check, AlertCircle, Rocket, Settings } from 'lucide-react';

const argocdAppCode = `# ArgoCD Application
apiVersion: argoproj.io/v1alpha1
kind: Application
metadata:
  name: my-app
  namespace: argocd
spec:
  project: default
  
  source:
    repoURL: https://github.com/org/app-manifests
    targetRevision: HEAD
    path: overlays/production
    
    # Kustomize
    kustomize:
      images:
        - myapp=ghcr.io/org/myapp:v1.2.3
    
    # Or Helm
    helm:
      valueFiles:
        - values-prod.yaml
      parameters:
        - name: image.tag
          value: v1.2.3
  
  destination:
    server: https://kubernetes.default.svc
    namespace: production
  
  syncPolicy:
    automated:
      prune: true        # Delete removed resources
      selfHeal: true     # Auto-sync drift
      allowEmpty: false
    
    syncOptions:
      - CreateNamespace=true
      - PrunePropagationPolicy=foreground
      - PruneLast=true
    
    retry:
      limit: 5
      backoff:
        duration: 5s
        factor: 2
        maxDuration: 3m`;

const fluxcdCode = `# FluxCD GitRepository + Kustomization
---
apiVersion: source.toolkit.fluxcd.io/v1
kind: GitRepository
metadata:
  name: app-source
  namespace: flux-system
spec:
  interval: 1m
  url: https://github.com/org/app-manifests
  ref:
    branch: main
  secretRef:
    name: github-token
---
apiVersion: kustomize.toolkit.fluxcd.io/v1
kind: Kustomization
metadata:
  name: app-production
  namespace: flux-system
spec:
  interval: 5m
  path: ./overlays/production
  prune: true
  sourceRef:
    kind: GitRepository
    name: app-source
  
  # Health checks
  healthChecks:
    - apiVersion: apps/v1
      kind: Deployment
      name: my-app
      namespace: production
  
  # Wait for dependencies
  dependsOn:
    - name: infrastructure
  
  # Post-build variable substitution
  postBuild:
    substitute:
      CLUSTER_NAME: prod-cluster
    substituteFrom:
      - kind: ConfigMap
        name: cluster-config
---
# Image automation
apiVersion: image.toolkit.fluxcd.io/v1beta2
kind: ImageRepository
metadata:
  name: app
  namespace: flux-system
spec:
  image: ghcr.io/org/myapp
  interval: 5m
---
apiVersion: image.toolkit.fluxcd.io/v1beta2
kind: ImagePolicy
metadata:
  name: app
  namespace: flux-system
spec:
  imageRepositoryRef:
    name: app
  policy:
    semver:
      range: ">=1.0.0"
---
apiVersion: image.toolkit.fluxcd.io/v1beta2
kind: ImageUpdateAutomation
metadata:
  name: app
  namespace: flux-system
spec:
  interval: 30m
  sourceRef:
    kind: GitRepository
    name: app-source
  git:
    checkout:
      ref:
        branch: main
    commit:
      author:
        email: fluxcdbot@example.com
        name: FluxCD Bot
      messageTemplate: 'chore: update {{.AutomationObject.Name}} to {{.NewTag}}'
    push:
      branch: main`;

const gitopsWorkflowCode = `# GitOps Workflow

# 1. Developer pushes code
git push origin feature/new-feature

# 2. CI builds and tests
# - Run tests
# - Build Docker image
# - Push to registry
# - Tag: ghcr.io/org/app:sha-abc123

# 3. Update manifests (separate repo)
git clone git@github.com:org/app-manifests.git
cd app-manifests

# Update image tag
kustomize edit set image myapp=ghcr.io/org/app:sha-abc123
# Or with yq
yq -i '.spec.template.spec.containers[0].image = "ghcr.io/org/app:sha-abc123"' deployment.yaml

git add -A
git commit -m "chore: deploy sha-abc123 to production"
git push

# 4. ArgoCD/Flux detects change
# - Syncs manifests to cluster
# - Monitors health
# - Auto-rollback on failure

# Benefits of GitOps:
# ✓ Git as single source of truth
# ✓ Pull-based deployments (more secure)
# ✓ Audit trail in git history
# ✓ Easy rollback (git revert)
# ✓ Declarative infrastructure
# ✓ Self-healing clusters`;

export default function Slide112({ isActive }: { isActive: boolean }) {
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'out-of-sync'>('synced');
  const [syncStep, setSyncStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setSyncStep(0);
      setSyncStatus('synced');
      return;
    }

    const interval = setInterval(() => {
      setSyncStep(prev => {
        const next = (prev + 1) % 6;
        if (next === 1) setSyncStatus('out-of-sync');
        if (next === 2) setSyncStatus('syncing');
        if (next === 4) setSyncStatus('synced');
        return next;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const syncSteps = [
    { name: 'Git Push', icon: GitBranch },
    { name: 'Detect Change', icon: AlertCircle },
    { name: 'Sync Start', icon: RefreshCw },
    { name: 'Apply Manifests', icon: Settings },
    { name: 'Health Check', icon: Check },
    { name: 'Synced', icon: Rocket },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="ArgoCD & FluxCD for Kubernetes"
      >
        GitOps Continuous Delivery
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* ArgoCD */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-orange-400" />
            ArgoCD Application
          </h4>
          <CodeBlock 
            code={argocdAppCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* FluxCD */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-blue-400" />
            FluxCD Configuration
          </h4>
          <CodeBlock 
            code={fluxcdCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Workflow */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Rocket className="w-4 h-4 text-green-400" />
            GitOps Workflow
          </h4>
          <CodeBlock 
            code={gitopsWorkflowCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* GitOps Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-neon-pink-400" />
              GitOps Sync Loop
            </h4>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
              syncStatus === 'synced' ? 'bg-matrix-green-500/20 text-matrix-green-400' :
              syncStatus === 'syncing' ? 'bg-yellow-500/20 text-yellow-400' :
              'bg-red-500/20 text-red-400'
            }`}>
              {syncStatus === 'synced' ? '✓ Synced' :
               syncStatus === 'syncing' ? '↻ Syncing...' :
               '! Out of Sync'}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Sync steps */}
            <div>
              <div className="flex items-center justify-between gap-2">
                {syncSteps.map((step, i) => {
                  const Icon = step.icon;
                  const isComplete = i < syncStep;
                  const isCurrent = i === syncStep;
                  
                  return (
                    <div key={step.name} className="flex-1 relative">
                      <div className="flex flex-col items-center">
                        <motion.div
                          className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                            isComplete ? 'bg-matrix-green-500/30 border-2 border-matrix-green-400' :
                            isCurrent ? 'bg-orange-500/30 border-2 border-orange-400' :
                            'bg-white/5 border-2 border-white/20'
                          }`}
                          animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 0.5, repeat: isCurrent ? Infinity : 0 }}
                        >
                          <Icon className={`w-4 h-4 ${
                            isComplete ? 'text-matrix-green-400' :
                            isCurrent ? 'text-orange-400' :
                            'text-white/40'
                          }`} />
                        </motion.div>
                        <span className={`mt-1 text-[10px] font-medium text-center ${
                          isComplete ? 'text-matrix-green-400' :
                          isCurrent ? 'text-orange-400' :
                          'text-white/40'
                        }`}>
                          {step.name}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* GitOps diagram */}
              <div className="mt-6 p-4 bg-white/5 rounded-xl">
                <svg width="100%" height="100" viewBox="0 0 400 100">
                  {/* Git repo */}
                  <rect x="10" y="30" width="80" height="50" rx="8" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.6)" strokeWidth="2" />
                  <text x="50" y="55" textAnchor="middle" className="fill-primary-400 text-[10px] font-medium">Git Repo</text>
                  <text x="50" y="68" textAnchor="middle" className="fill-white/40 text-[8px]">manifests</text>

                  {/* Arrow */}
                  <motion.path
                    d="M 100 55 L 150 55"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    markerEnd="url(#arrow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: syncStatus === 'syncing' ? [0, 1] : 1 }}
                    transition={{ duration: 1, repeat: syncStatus === 'syncing' ? Infinity : 0 }}
                  />

                  {/* Argo/Flux */}
                  <motion.rect 
                    x="160" 
                    y="30" 
                    width="80" 
                    height="50" 
                    rx="8" 
                    fill="rgba(249, 115, 22, 0.2)" 
                    stroke="rgba(249, 115, 22, 0.6)" 
                    strokeWidth="2"
                    animate={syncStatus === 'syncing' ? { opacity: [1, 0.5, 1] } : {}}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  />
                  <text x="200" y="55" textAnchor="middle" className="fill-orange-400 text-[10px] font-medium">ArgoCD</text>
                  <text x="200" y="68" textAnchor="middle" className="fill-white/40 text-[8px]">controller</text>

                  {/* Arrow */}
                  <motion.path
                    d="M 250 55 L 300 55"
                    stroke="rgba(255,255,255,0.3)"
                    strokeWidth="2"
                    markerEnd="url(#arrow)"
                  />

                  {/* Kubernetes */}
                  <rect x="310" y="30" width="80" height="50" rx="8" fill="rgba(16, 185, 129, 0.2)" stroke="rgba(16, 185, 129, 0.6)" strokeWidth="2" />
                  <text x="350" y="55" textAnchor="middle" className="fill-matrix-green-400 text-[10px] font-medium">Kubernetes</text>
                  <text x="350" y="68" textAnchor="middle" className="fill-white/40 text-[8px]">cluster</text>

                  {/* Feedback loop */}
                  <path
                    d="M 350 85 L 350 95 L 50 95 L 50 85"
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    markerEnd="url(#arrow)"
                  />
                  <text x="200" y="95" textAnchor="middle" className="fill-white/30 text-[8px]">drift detection</text>

                  <defs>
                    <marker id="arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                      <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255,255,255,0.5)" />
                    </marker>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Comparison table */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">ArgoCD vs FluxCD</h5>
              <div className="space-y-2">
                {[
                  { feature: 'UI Dashboard', argo: '✓ Built-in', flux: '✗ External' },
                  { feature: 'Image Automation', argo: '✓ Add-on', flux: '✓ Native' },
                  { feature: 'Multi-tenancy', argo: '✓ Projects', flux: '✓ Namespaced' },
                  { feature: 'Helm Support', argo: '✓ Native', flux: '✓ HelmRelease' },
                  { feature: 'Notifications', argo: '✓ Built-in', flux: '✓ Provider' },
                  { feature: 'Resource Hooks', argo: '✓ PreSync/PostSync', flux: '✓ Kustomize' },
                ].map((row, i) => (
                  <motion.div
                    key={row.feature}
                    className="grid grid-cols-3 gap-2 p-2 rounded-lg bg-white/5 text-xs"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    <span className="text-white/60">{row.feature}</span>
                    <span className="text-orange-400">{row.argo}</span>
                    <span className="text-blue-400">{row.flux}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* GitOps principles */}
          <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Declarative', desc: 'Desired state in Git' },
              { label: 'Versioned', desc: 'Full audit history' },
              { label: 'Automated', desc: 'Continuous reconciliation' },
              { label: 'Observable', desc: 'Drift detection' },
            ].map((principle, i) => (
              <motion.div
                key={principle.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-orange-400">{principle.label}</div>
                <div className="text-[10px] text-white/50">{principle.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
