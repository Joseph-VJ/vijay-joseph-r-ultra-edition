import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Search, AlertTriangle, Bug, CheckCircle, FileWarning, Terminal, Scan } from 'lucide-react';

const dependencyAuditCode = `// Dependency Security Auditing

// npm audit - Built-in security scanner
$ npm audit
# found 5 vulnerabilities (2 moderate, 3 high)

$ npm audit fix      # Auto-fix compatible updates
$ npm audit fix --force  # Force major version updates

// package.json - Lock versions
{
  "dependencies": {
    "express": "^4.18.2",     // Caret: minor updates OK
    "lodash": "~4.17.21",      // Tilde: patch updates only
    "axios": "1.6.2"           // Exact version
  },
  "overrides": {
    // Force specific versions of transitive deps
    "lodash": "4.17.21"
  }
}

// Automated with Snyk
$ npx snyk test
$ npx snyk monitor  # Continuous monitoring

// GitHub Dependabot - .github/dependabot.yml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 10
    
// Renovate - Alternative to Dependabot
{
  "extends": ["config:base"],
  "automerge": true,
  "automergeType": "pr",
  "packageRules": [
    {
      "matchUpdateTypes": ["patch"],
      "automerge": true
    }
  ]
}`;

const sastScanningCode = `// Static Application Security Testing (SAST)

// ESLint Security Rules
// .eslintrc.js
module.exports = {
  plugins: ['security', 'no-secrets'],
  extends: ['plugin:security/recommended'],
  rules: {
    'security/detect-object-injection': 'error',
    'security/detect-non-literal-regexp': 'warn',
    'security/detect-unsafe-regex': 'error',
    'security/detect-buffer-noassert': 'error',
    'security/detect-child-process': 'warn',
    'security/detect-eval-with-expression': 'error',
    'no-secrets/no-secrets': 'error',  // Detect hardcoded secrets
  },
};

// SonarQube Integration - sonar-project.properties
sonar.projectKey=my-project
sonar.sources=src
sonar.tests=tests
sonar.javascript.lcov.reportPaths=coverage/lcov.info
sonar.exclusions=**/node_modules/**

// Semgrep - Custom security rules
# .semgrep/rules.yaml
rules:
  - id: hardcoded-jwt-secret
    patterns:
      - pattern: jwt.sign($PAYLOAD, "...")
    message: "Hardcoded JWT secret detected"
    severity: ERROR
    
  - id: sql-injection
    patterns:
      - pattern: db.query(\`...\${$VAR}...\`)
    message: "Potential SQL injection"
    severity: ERROR

// Run in CI
$ semgrep --config=auto --config=.semgrep/rules.yaml src/

// CodeQL (GitHub) - .github/workflows/codeql.yml
name: "CodeQL"
on: [push, pull_request]
jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: github/codeql-action/init@v2
        with:
          languages: javascript
      - uses: github/codeql-action/analyze@v2`;

interface Vulnerability {
  package: string;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  title: string;
  status: 'found' | 'fixed' | 'ignored';
}

export default function Slide164({ isActive }: { isActive: boolean }) {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([
    { package: 'lodash', severity: 'critical', title: 'Prototype Pollution', status: 'found' },
    { package: 'axios', severity: 'high', title: 'SSRF Vulnerability', status: 'found' },
    { package: 'jsonwebtoken', severity: 'moderate', title: 'Algorithm Confusion', status: 'found' },
    { package: 'express', severity: 'low', title: 'Open Redirect', status: 'found' },
  ]);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setVulnerabilities(v => v.map(vuln => ({ ...vuln, status: 'found' as const })));
      setScanning(false);
      setScanComplete(false);
      return;
    }

    // Start scanning animation
    setScanning(true);
    
    const fixInterval = setInterval(() => {
      setVulnerabilities(prev => {
        const foundIndex = prev.findIndex(v => v.status === 'found');
        if (foundIndex === -1) {
          clearInterval(fixInterval);
          setScanComplete(true);
          return prev;
        }
        
        const updated = [...prev];
        updated[foundIndex].status = 'fixed';
        return updated;
      });
    }, 800);

    return () => clearInterval(fixInterval);
  }, [isActive]);

  const severityColors = {
    critical: 'text-red-500 bg-red-500/20',
    high: 'text-orange-400 bg-orange-500/20',
    moderate: 'text-yellow-400 bg-yellow-500/20',
    low: 'text-blue-400 bg-blue-500/20',
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Automated Vulnerability Detection & SAST">
        Security Scanning
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Dependency Audit */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-orange-400" />
            Dependency Auditing
          </h4>
          <CodeBlock code={dependencyAuditCode} language="bash" showLineNumbers={false} />
        </GlassCard>

        {/* SAST */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Scan className="w-4 h-4 text-violet-400" />
            Static Analysis (SAST)
          </h4>
          <CodeBlock code={sastScanningCode} language="yaml" showLineNumbers={false} />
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
            {/* Vulnerability Scanner */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Bug className="w-4 h-4 text-red-400" />
                Vulnerability Scan Results
              </h5>

              {scanning && (
                <motion.div
                  className="mb-3 p-2 rounded bg-blue-500/10 border border-blue-500/30 flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <motion.div
                    className="w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                  />
                  <span className="text-[10px] text-blue-400">
                    {scanComplete ? 'Scan complete!' : 'Scanning dependencies...'}
                  </span>
                </motion.div>
              )}

              <div className="space-y-2">
                {vulnerabilities.map((vuln, i) => (
                  <motion.div
                    key={vuln.package}
                    className={`p-2 rounded-lg ${
                      vuln.status === 'fixed'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] px-1.5 py-0.5 rounded ${severityColors[vuln.severity]}`}>
                          {vuln.severity.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-mono text-white/80">{vuln.package}</span>
                      </div>
                      {vuln.status === 'fixed' ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <FileWarning className="w-4 h-4 text-yellow-400" />
                      )}
                    </div>
                    <div className="text-[9px] text-white/50">{vuln.title}</div>
                  </motion.div>
                ))}
              </div>

              {/* Summary */}
              <motion.div
                className="mt-3 grid grid-cols-2 gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="p-2 rounded bg-red-500/10 text-center">
                  <div className="text-lg font-bold text-red-400">
                    {vulnerabilities.filter(v => v.status === 'found').length}
                  </div>
                  <div className="text-[9px] text-white/40">Remaining</div>
                </div>
                <div className="p-2 rounded bg-green-500/10 text-center">
                  <div className="text-lg font-bold text-green-400">
                    {vulnerabilities.filter(v => v.status === 'fixed').length}
                  </div>
                  <div className="text-[9px] text-white/40">Fixed</div>
                </div>
              </motion.div>
            </div>

            {/* Security Tools */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-matrix-400" />
                Security Tools
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'npm audit', type: 'Built-in', desc: 'Dependency vulnerabilities', icon: '📦' },
                  { name: 'Snyk', type: 'SaaS', desc: 'Deep dependency scanning', icon: '🔍' },
                  { name: 'Dependabot', type: 'GitHub', desc: 'Auto security PRs', icon: '🤖' },
                  { name: 'SonarQube', type: 'SAST', desc: 'Code quality & security', icon: '📊' },
                  { name: 'Semgrep', type: 'SAST', desc: 'Custom security rules', icon: '🔧' },
                  { name: 'CodeQL', type: 'GitHub', desc: 'Semantic code analysis', icon: '🧬' },
                ].map((tool, i) => (
                  <motion.div
                    key={tool.name}
                    className="p-2 rounded bg-white/5 flex items-center gap-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-sm">{tool.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold text-white/80">{tool.name}</span>
                        <span className="text-[8px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-400">
                          {tool.type}
                        </span>
                      </div>
                      <div className="text-[9px] text-white/40">{tool.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CI/CD Integration */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                CI/CD Security Pipeline
              </h5>

              <div className="space-y-2">
                {[
                  { step: 'Pre-commit Hooks', desc: 'lint-staged + security checks', status: '✓' },
                  { step: 'Pull Request', desc: 'Automated security review', status: '✓' },
                  { step: 'Build', desc: 'SAST scan + npm audit', status: '✓' },
                  { step: 'Deploy', desc: 'Vulnerability gate', status: '✓' },
                  { step: 'Production', desc: 'Runtime monitoring', status: '✓' },
                ].map((stage, i) => (
                  <motion.div
                    key={stage.step}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 text-[10px]">
                      {stage.status}
                    </div>
                    <div className="flex-1 p-2 rounded bg-white/5">
                      <div className="text-[10px] font-semibold text-white/80">{stage.step}</div>
                      <div className="text-[9px] text-white/40">{stage.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-yellow-500/10 border border-yellow-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-yellow-400 font-semibold mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Block merges on critical vulns
                </div>
                <div className="text-[9px] text-white/50">
                  Configure CI to fail on high/critical severity findings
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
