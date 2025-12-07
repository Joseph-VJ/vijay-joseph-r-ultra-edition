import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Lock, Key, AlertTriangle, CheckCircle, Eye } from 'lucide-react';

const securityScanningCode = `# Container & Code Security Scanning

# Trivy - Container vulnerability scanning
trivy image --severity HIGH,CRITICAL myapp:latest

# Output example:
# myapp:latest (alpine 3.18.4)
# Total: 2 (HIGH: 1, CRITICAL: 1)
# ┌──────────────┬──────────────────┬──────────┬───────────────────┐
# │   Library    │  Vulnerability   │ Severity │   Fixed Version   │
# ├──────────────┼──────────────────┼──────────┼───────────────────┤
# │ libcrypto3   │ CVE-2024-0727    │ HIGH     │ 3.1.4-r3          │
# │ libssl3      │ CVE-2024-0727    │ CRITICAL │ 3.1.4-r3          │
# └──────────────┴──────────────────┴──────────┴───────────────────┘

# Snyk - SAST + SCA
snyk test --severity-threshold=high
snyk container test myapp:latest
snyk code test ./src

# OWASP Dependency-Check
dependency-check --project MyApp --scan ./

# GitLeaks - Secret detection
gitleaks detect --source . --config .gitleaks.toml

# Semgrep - SAST rules
semgrep scan --config "p/security-audit" --config "p/owasp-top-ten"

# Checkov - IaC security
checkov -d ./terraform --framework terraform

# SBOM generation (CycloneDX)
syft myapp:latest -o cyclonedx-json > sbom.json`;

const supplyChainCode = `# Supply Chain Security

# 1. Sigstore - Container signing
cosign sign --key cosign.key ghcr.io/org/app:v1.2.3
cosign verify --key cosign.pub ghcr.io/org/app:v1.2.3

# 2. SLSA Provenance - Build attestation
# GitHub Actions with SLSA
- uses: slsa-framework/slsa-github-generator/.github/workflows/builder_container_slsa3.yml@v1.9.0
  with:
    image: ghcr.io/org/app
    digest: \${{ needs.build.outputs.digest }}

# 3. Verify provenance
slsa-verifier verify-image ghcr.io/org/app:v1.2.3 \\
  --source-uri github.com/org/app \\
  --source-tag v1.2.3

# 4. Dependency lockfiles
# package-lock.json, pnpm-lock.yaml, Gemfile.lock
pnpm install --frozen-lockfile

# 5. Renovate/Dependabot for updates
# renovate.json
{
  "extends": ["config:base"],
  "vulnerabilityAlerts": { "enabled": true },
  "schedule": ["before 3am on Monday"],
  "packageRules": [
    {
      "matchUpdateTypes": ["patch", "minor"],
      "automerge": true
    },
    {
      "matchPackagePatterns": ["*"],
      "matchUpdateTypes": ["major"],
      "dependencyDashboardApproval": true
    }
  ]
}`;

const complianceCode = `// Compliance & Governance

// SOC 2 / HIPAA / PCI-DSS Controls

// 1. Access Control (IAM)
const iamPolicy = {
  Version: '2012-10-17',
  Statement: [{
    Effect: 'Allow',
    Principal: { AWS: 'arn:aws:iam::123456789:role/developer' },
    Action: [
      's3:GetObject',
      's3:PutObject'
    ],
    Resource: 'arn:aws:s3:::bucket/*',
    Condition: {
      Bool: { 'aws:MultiFactorAuthPresent': 'true' },
      IpAddress: { 'aws:SourceIp': ['10.0.0.0/8'] }
    }
  }]
};

// 2. Encryption at rest & in transit
const dbConfig = {
  storageEncrypted: true,
  kmsKeyId: 'arn:aws:kms:...',
  enableSSL: true,
  sslMode: 'verify-full',
};

// 3. Audit logging
const auditConfig = {
  cloudTrail: {
    isMultiRegionTrail: true,
    enableLogFileValidation: true,
    s3BucketName: 'audit-logs-bucket',
  },
  s3ServerAccessLogging: true,
  rdsAuditLog: 'all',
};

// 4. Data retention policies
const retentionPolicy = {
  logs: '90 days',      // Minimum for compliance
  backups: '7 years',   // Financial data
  pii: '30 days',       // GDPR right to erasure
};

// 5. Compliance checks with AWS Config
// aws_config_conformance_pack.security`;

export default function Slide117({ isActive }: { isActive: boolean }) {
  const [scanProgress, setScanProgress] = useState(0);
  const [vulnerabilities, setVulnerabilities] = useState({
    critical: 0,
    high: 2,
    medium: 5,
    low: 12,
  });

  useEffect(() => {
    if (!isActive) {
      setScanProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          setVulnerabilities({
            critical: Math.floor(Math.random() * 2),
            high: Math.floor(Math.random() * 4),
            medium: 3 + Math.floor(Math.random() * 5),
            low: 8 + Math.floor(Math.random() * 8),
          });
          return 0;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isActive]);

  const complianceChecks = [
    { name: 'Encryption at Rest', status: 'pass' },
    { name: 'MFA Enabled', status: 'pass' },
    { name: 'Audit Logging', status: 'pass' },
    { name: 'Network Isolation', status: 'warn' },
    { name: 'Secret Rotation', status: 'fail' },
    { name: 'Backup Policy', status: 'pass' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Scanning, Supply Chain & Compliance"
      >
        Infrastructure Security
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Security Scanning */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Eye className="w-4 h-4 text-red-400" />
            Security Scanning
          </h4>
          <CodeBlock 
            code={securityScanningCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Supply Chain */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-blue-400" />
            Supply Chain Security
          </h4>
          <CodeBlock 
            code={supplyChainCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Compliance */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            Compliance
          </h4>
          <CodeBlock 
            code={complianceCode} 
            language="typescript" 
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
            Security Posture Dashboard
          </h4>

          <div className="grid grid-cols-3 gap-6">
            {/* Vulnerability scan */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Vulnerability Scan</h5>
              
              {/* Progress */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-white/60">Scanning containers...</span>
                  <span className="text-primary-400">{scanProgress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary-500 to-matrix-green-500"
                    style={{ width: `${scanProgress}%` }}
                  />
                </div>
              </div>

              {/* Results */}
              <div className="grid grid-cols-2 gap-2">
                {[
                  { level: 'Critical', count: vulnerabilities.critical, color: '#ef4444' },
                  { level: 'High', count: vulnerabilities.high, color: '#f97316' },
                  { level: 'Medium', count: vulnerabilities.medium, color: '#eab308' },
                  { level: 'Low', count: vulnerabilities.low, color: '#22c55e' },
                ].map(item => (
                  <motion.div
                    key={item.level}
                    className="p-3 rounded-lg text-center"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <div className="text-2xl font-bold" style={{ color: item.color }}>
                      {item.count}
                    </div>
                    <div className="text-[10px] text-white/60">{item.level}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Compliance checks */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Compliance Checks</h5>
              <div className="space-y-2">
                {complianceChecks.map((check, i) => (
                  <motion.div
                    key={check.name}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    <span className="text-xs">{check.name}</span>
                    <div className="flex items-center gap-1">
                      {check.status === 'pass' && <CheckCircle className="w-4 h-4 text-matrix-green-400" />}
                      {check.status === 'warn' && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
                      {check.status === 'fail' && <AlertTriangle className="w-4 h-4 text-red-400" />}
                      <span className={`text-[10px] uppercase font-semibold ${
                        check.status === 'pass' ? 'text-matrix-green-400' :
                        check.status === 'warn' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {check.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Supply chain */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Supply Chain Security</h5>
              <div className="space-y-3">
                {[
                  { name: 'Container Signing', icon: Lock, status: true },
                  { name: 'SLSA Level 3', icon: Shield, status: true },
                  { name: 'SBOM Generated', icon: Eye, status: true },
                  { name: 'Deps Updated', icon: CheckCircle, status: false },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.name}
                      className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + i * 0.1 }}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        item.status ? 'bg-matrix-green-500/20' : 'bg-yellow-500/20'
                      }`}>
                        <Icon className={`w-4 h-4 ${item.status ? 'text-matrix-green-400' : 'text-yellow-400'}`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm">{item.name}</div>
                      </div>
                      <span className={`text-xs ${item.status ? 'text-matrix-green-400' : 'text-yellow-400'}`}>
                        {item.status ? '✓' : '!'}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Security frameworks */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { name: 'SOC 2', desc: 'Type II' },
              { name: 'HIPAA', desc: 'Compliant' },
              { name: 'PCI DSS', desc: 'Level 1' },
              { name: 'GDPR', desc: 'Ready' },
              { name: 'ISO 27001', desc: 'Certified' },
              { name: 'FedRAMP', desc: 'Moderate' },
            ].map((cert, i) => (
              <motion.div
                key={cert.name}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-green-500/10 to-blue-500/10 border border-green-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-xs font-bold text-green-400">{cert.name}</div>
                <div className="text-[9px] text-white/50">{cert.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
