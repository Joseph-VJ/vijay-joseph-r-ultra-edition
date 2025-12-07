import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Lock, Key, AlertTriangle, CheckCircle, Eye } from 'lucide-react';

const secretsManagementCode = `# GitHub Actions Secrets
# Settings > Secrets and variables > Actions

# Using secrets in workflows
steps:
  - name: Deploy
    env:
      DATABASE_URL: \${{ secrets.DATABASE_URL }}
      API_KEY: \${{ secrets.API_KEY }}
    run: |
      echo "Deploying with secure credentials"

# OIDC - Keyless authentication
jobs:
  deploy:
    permissions:
      id-token: write  # Required for OIDC
      contents: read
    
    steps:
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789:role/github-actions
          aws-region: us-east-1
      # No long-lived credentials needed!

# Vault integration
- name: Import Secrets
  uses: hashicorp/vault-action@v2
  with:
    url: https://vault.example.com
    method: jwt
    role: github-actions
    secrets: |
      secret/data/app/database url | DATABASE_URL ;
      secret/data/app/api key | API_KEY

# AWS Secrets Manager
- name: Get secrets
  uses: aws-actions/aws-secretsmanager-get-secrets@v2
  with:
    secret-ids: |
      PROD_DB, prod/database
      PROD_API, prod/api-keys`;

const securityScanningCode = `# Security scanning in CI/CD

# Dependency scanning
- name: Dependency Audit
  run: |
    pnpm audit --audit-level high
    npm-check-updates --target latest

# Snyk scanning
- name: Snyk Security Scan
  uses: snyk/actions/node@master
  env:
    SNYK_TOKEN: \${{ secrets.SNYK_TOKEN }}
  with:
    args: --severity-threshold=high

# Trivy container scanning
- name: Scan Docker Image
  uses: aquasecurity/trivy-action@master
  with:
    image-ref: 'myapp:latest'
    format: 'sarif'
    output: 'trivy-results.sarif'
    severity: 'CRITICAL,HIGH'

# SAST with Semgrep
- name: Semgrep Scan
  uses: returntocorp/semgrep-action@v1
  with:
    config: >-
      p/security-audit
      p/secrets
      p/owasp-top-ten

# GitLeaks - Secret detection
- name: Detect Secrets
  uses: gitleaks/gitleaks-action@v2
  env:
    GITHUB_TOKEN: \${{ secrets.GITHUB_TOKEN }}

# Upload to GitHub Security
- name: Upload SARIF
  uses: github/codeql-action/upload-sarif@v3
  with:
    sarif_file: 'results.sarif'`;

const rbacPoliciesCode = `# Kubernetes RBAC for CI/CD
---
apiVersion: v1
kind: ServiceAccount
metadata:
  name: github-actions
  namespace: production
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata:
  name: deployment-manager
  namespace: production
rules:
  - apiGroups: ["apps"]
    resources: ["deployments"]
    verbs: ["get", "list", "patch", "update"]
  - apiGroups: [""]
    resources: ["pods"]
    verbs: ["get", "list", "watch"]
  - apiGroups: [""]
    resources: ["configmaps", "secrets"]
    verbs: ["get"]  # Read-only for secrets
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata:
  name: github-actions-deployer
  namespace: production
subjects:
  - kind: ServiceAccount
    name: github-actions
    namespace: production
roleRef:
  kind: Role
  name: deployment-manager
  apiGroup: rbac.authorization.k8s.io

# AWS IAM Policy for OIDC
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ecs:UpdateService",
        "ecs:DescribeServices",
        "ecr:GetAuthorizationToken",
        "ecr:BatchCheckLayerAvailability",
        "ecr:PutImage"
      ],
      "Resource": "*",
      "Condition": {
        "StringEquals": {
          "aws:RequestTag/Environment": "production"
        }
      }
    }
  ]
}`;

export default function Slide110({ isActive }: { isActive: boolean }) {
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setScanProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setScanProgress(prev => (prev + 1) % 101);
    }, 50);

    return () => clearInterval(interval);
  }, [isActive]);

  const vulnerabilities = [
    { severity: 'critical', count: 0, color: '#ef4444' },
    { severity: 'high', count: 2, color: '#f97316' },
    { severity: 'medium', count: 5, color: '#eab308' },
    { severity: 'low', count: 12, color: '#22c55e' },
  ];

  const securityChecks = [
    { name: 'Dependencies', status: 'pass', icon: CheckCircle },
    { name: 'Secrets Scan', status: 'pass', icon: Eye },
    { name: 'SAST', status: 'warn', icon: AlertTriangle },
    { name: 'Container', status: 'pass', icon: CheckCircle },
    { name: 'SBOM', status: 'pass', icon: CheckCircle },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Secrets, Scanning & RBAC"
      >
        DevSecOps Best Practices
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Secrets Management */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-yellow-400" />
            Secrets Management
          </h4>
          <CodeBlock 
            code={secretsManagementCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Security Scanning */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-red-400" />
            Security Scanning
          </h4>
          <CodeBlock 
            code={securityScanningCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* RBAC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            RBAC Policies
          </h4>
          <CodeBlock 
            code={rbacPoliciesCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Security Dashboard */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-neon-pink-400" />
            Security Pipeline Dashboard
          </h4>

          <div className="grid grid-cols-3 gap-6">
            {/* Vulnerability summary */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Vulnerability Summary</h5>
              <div className="space-y-2">
                {vulnerabilities.map((vuln, i) => (
                  <motion.div
                    key={vuln.severity}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: vuln.color }}
                      />
                      <span className="text-sm capitalize">{vuln.severity}</span>
                    </div>
                    <span 
                      className="text-lg font-bold"
                      style={{ color: vuln.color }}
                    >
                      {vuln.count}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 p-2 bg-matrix-green-500/10 rounded border border-matrix-green-500/30">
                <div className="text-xs text-matrix-green-400">✓ No critical vulnerabilities</div>
              </div>
            </div>

            {/* Scan progress */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Security Scan Progress</h5>
              <div className="relative h-32 flex items-center justify-center">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="none"
                    stroke={scanProgress === 100 ? '#10b981' : '#8B5CF6'}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={314}
                    strokeDashoffset={314 - (314 * scanProgress) / 100}
                    transform="rotate(-90 60 60)"
                  />
                  <text
                    x="60"
                    y="55"
                    textAnchor="middle"
                    className="fill-white text-2xl font-bold"
                  >
                    {scanProgress}%
                  </text>
                  <text
                    x="60"
                    y="72"
                    textAnchor="middle"
                    className="fill-white/50 text-xs"
                  >
                    {scanProgress === 100 ? 'Complete' : 'Scanning...'}
                  </text>
                </svg>
              </div>
            </div>

            {/* Security checks */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Security Gate Status</h5>
              <div className="space-y-2">
                {securityChecks.map((check, i) => {
                  const Icon = check.icon;
                  const color = check.status === 'pass' ? '#10b981' : 
                               check.status === 'warn' ? '#f59e0b' : '#ef4444';
                  
                  return (
                    <motion.div
                      key={check.name}
                      className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <span className="text-sm">{check.name}</span>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" style={{ color }} />
                        <span 
                          className="text-xs uppercase font-semibold"
                          style={{ color }}
                        >
                          {check.status}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Best practices */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'OIDC Auth', desc: 'No static creds', icon: '🔐' },
              { label: 'Signed Commits', desc: 'GPG verification', icon: '✍️' },
              { label: 'SBOM', desc: 'Track components', icon: '📋' },
              { label: 'Policy as Code', desc: 'OPA/Gatekeeper', icon: '📜' },
              { label: 'Audit Logs', desc: 'Full traceability', icon: '📊' },
            ].map((practice, i) => (
              <motion.div
                key={practice.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-lg mb-1">{practice.icon}</div>
                <div className="text-xs font-semibold text-red-400">{practice.label}</div>
                <div className="text-[10px] text-white/50">{practice.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
