import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Lock, AlertTriangle, Bug, Eye, CheckCircle, XCircle } from 'lucide-react';

const securityTestCode = `// Security Testing with OWASP ZAP & Custom Tests

// 1. SQL Injection Testing
describe('SQL Injection Prevention', () => {
  const injectionPayloads = [
    "' OR '1'='1",
    "'; DROP TABLE users;--",
    "1; SELECT * FROM passwords",
    "' UNION SELECT * FROM admin--",
  ];
  
  test.each(injectionPayloads)('blocks: %s', async (payload) => {
    const response = await request(app)
      .get(\`/api/users?search=\${encodeURIComponent(payload)}\`)
      .expect(400);
    
    expect(response.body.error).toContain('Invalid input');
  });
});

// 2. XSS Prevention Testing
describe('XSS Prevention', () => {
  const xssPayloads = [
    '<script>alert("xss")</script>',
    '<img src="x" onerror="alert(1)">',
    'javascript:alert(1)',
    '<svg onload="alert(1)">',
  ];
  
  test('sanitizes user input in responses', async () => {
    for (const payload of xssPayloads) {
      const response = await request(app)
        .post('/api/comments')
        .send({ content: payload });
      
      expect(response.body.content).not.toContain('<script');
      expect(response.body.content).not.toContain('onerror');
      expect(response.body.content).not.toContain('javascript:');
    }
  });
});

// 3. Authentication Security
describe('Authentication Security', () => {
  test('rate limits login attempts', async () => {
    for (let i = 0; i < 5; i++) {
      await request(app)
        .post('/api/login')
        .send({ email: 'user@test.com', password: 'wrong' });
    }
    
    // 6th attempt should be rate limited
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'user@test.com', password: 'wrong' })
      .expect(429);
    
    expect(response.body.error).toContain('Too many attempts');
  });
});`;

const dependencyAuditCode = `// Dependency Security Auditing

// npm audit in CI/CD pipeline
// .github/workflows/security.yml
name: Security Scan
on: [push, pull_request]

jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Install dependencies
        run: npm ci
        
      - name: Run npm audit
        run: npm audit --audit-level=moderate
        
      - name: Run Snyk vulnerability scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: \${{ secrets.SNYK_TOKEN }}
          
      - name: OWASP Dependency Check
        uses: dependency-check/Dependency-Check_Action@main
        with:
          project: 'my-app'
          path: '.'
          format: 'HTML'
          
// Automated security headers testing
describe('Security Headers', () => {
  test('sets required security headers', async () => {
    const response = await request(app).get('/');
    
    expect(response.headers['x-content-type-options'])
      .toBe('nosniff');
    expect(response.headers['x-frame-options'])
      .toBe('DENY');
    expect(response.headers['x-xss-protection'])
      .toBe('1; mode=block');
    expect(response.headers['strict-transport-security'])
      .toMatch(/max-age=\\d+/);
    expect(response.headers['content-security-policy'])
      .toBeDefined();
  });
});

// Secret scanning
// .pre-commit-config.yaml
repos:
  - repo: https://github.com/Yelp/detect-secrets
    hooks:
      - id: detect-secrets
        args: ['--baseline', '.secrets.baseline']`;

interface Vulnerability {
  severity: 'critical' | 'high' | 'medium' | 'low';
  type: string;
  location: string;
  status: 'open' | 'fixed' | 'scanning';
}

export default function Slide149({ isActive }: { isActive: boolean }) {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);

  const initialVulns: Vulnerability[] = [
    { severity: 'critical', type: 'SQL Injection', location: '/api/users', status: 'open' },
    { severity: 'high', type: 'XSS', location: '/comments', status: 'open' },
    { severity: 'medium', type: 'CSRF Token Missing', location: '/api/orders', status: 'open' },
    { severity: 'low', type: 'Info Disclosure', location: '/api/debug', status: 'open' },
    { severity: 'high', type: 'Dep: lodash 4.17.20', location: 'package.json', status: 'open' },
  ];

  useEffect(() => {
    if (!isActive) {
      setVulnerabilities([]);
      setScanProgress(0);
      setIsScanning(false);
      return;
    }

    setIsScanning(true);
    setVulnerabilities([]);

    // Simulate scanning
    let progress = 0;
    const scanInterval = setInterval(() => {
      progress += 5;
      setScanProgress(progress);

      if (progress >= 100) {
        clearInterval(scanInterval);
        setVulnerabilities(initialVulns);
        setIsScanning(false);

        // Simulate fixing
        let fixIndex = 0;
        const fixInterval = setInterval(() => {
          if (fixIndex < initialVulns.length) {
            setVulnerabilities(prev => {
              const updated = [...prev];
              updated[fixIndex].status = 'fixed';
              return updated;
            });
            fixIndex++;
          } else {
            clearInterval(fixInterval);
          }
        }, 800);
      }
    }, 100);

    return () => clearInterval(scanInterval);
  }, [isActive]);

  const severityColors = {
    critical: '#EF4444',
    high: '#F59E0B',
    medium: '#3B82F6',
    low: '#10b981',
  };

  const openCount = vulnerabilities.filter(v => v.status === 'open').length;
  const fixedCount = vulnerabilities.filter(v => v.status === 'fixed').length;

  return (
    <SlideLayout>
      <SlideTitle subtitle="Identifying and Preventing Security Vulnerabilities">
        Security Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Security Test Code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-red-400" />
            Security Test Suite
          </h4>
          <CodeBlock code={securityTestCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Dependency Audit */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-green-400" />
            Dependency & CI Security
          </h4>
          <CodeBlock code={dependencyAuditCode} language="yaml" showLineNumbers={false} />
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
            {/* Scan Progress & Results */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Eye className="w-4 h-4 text-matrix-400" />
                Security Scan Results
              </h5>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between text-[10px] text-white/50 mb-1">
                  <span>{isScanning ? 'Scanning...' : 'Scan Complete'}</span>
                  <span>{scanProgress}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-violet-500 to-matrix-500 rounded-full"
                    animate={{ width: `${scanProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </div>

              {/* Vulnerability list */}
              <div className="space-y-2 max-h-[150px] overflow-y-auto pr-2">
                {vulnerabilities.map((vuln, i) => (
                  <motion.div
                    key={i}
                    className={`p-2 rounded-lg flex items-center justify-between ${
                      vuln.status === 'fixed' ? 'bg-green-500/10' : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-2 h-8 rounded-full"
                        style={{ backgroundColor: severityColors[vuln.severity] }}
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: `${severityColors[vuln.severity]}20`,
                              color: severityColors[vuln.severity],
                            }}
                          >
                            {vuln.severity}
                          </span>
                          <span className="text-[11px] font-semibold text-white/80">
                            {vuln.type}
                          </span>
                        </div>
                        <div className="text-[9px] text-white/40 font-mono">
                          {vuln.location}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {vuln.status === 'open' && (
                        <span className="flex items-center gap-1 text-[10px] text-red-400">
                          <XCircle className="w-3 h-3" /> Open
                        </span>
                      )}
                      {vuln.status === 'fixed' && (
                        <motion.span
                          className="flex items-center gap-1 text-[10px] text-green-400"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          <CheckCircle className="w-3 h-3" /> Fixed
                        </motion.span>
                      )}
                    </div>
                  </motion.div>
                ))}

                {vulnerabilities.length === 0 && scanProgress < 100 && (
                  <div className="text-center py-4 text-white/30 text-[11px]">
                    <Bug className="w-6 h-6 mx-auto mb-2 animate-pulse" />
                    Scanning for vulnerabilities...
                  </div>
                )}
              </div>

              {/* Summary stats */}
              {vulnerabilities.length > 0 && (
                <div className="mt-3 flex gap-4 justify-center">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-red-400" />
                    <span className="text-[11px] text-white/60">
                      <span className="font-bold text-red-400">{openCount}</span> Open
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                    <span className="text-[11px] text-white/60">
                      <span className="font-bold text-green-400">{fixedCount}</span> Fixed
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* OWASP Top 10 */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-yellow-400" />
                OWASP Top 10 (2021)
              </h5>

              <div className="space-y-1">
                {[
                  { name: 'Broken Access Control', rank: 'A01' },
                  { name: 'Cryptographic Failures', rank: 'A02' },
                  { name: 'Injection', rank: 'A03' },
                  { name: 'Insecure Design', rank: 'A04' },
                  { name: 'Security Misconfiguration', rank: 'A05' },
                  { name: 'Vulnerable Components', rank: 'A06' },
                  { name: 'Auth Failures', rank: 'A07' },
                  { name: 'Integrity Failures', rank: 'A08' },
                  { name: 'Logging Failures', rank: 'A09' },
                  { name: 'SSRF', rank: 'A10' },
                ].map((item, i) => (
                  <motion.div
                    key={item.rank}
                    className="flex items-center gap-2 p-1.5 rounded bg-white/5 text-[9px]"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                  >
                    <span className="text-red-400 font-mono font-bold w-8">
                      {item.rank}
                    </span>
                    <span className="text-white/60">{item.name}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-red-500/10 border border-red-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-[10px] text-red-400 font-semibold">
                  🔒 Security is everyone's responsibility
                </div>
                <div className="text-[9px] text-white/50 mt-1">
                  Test early, test often, automate everything
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
