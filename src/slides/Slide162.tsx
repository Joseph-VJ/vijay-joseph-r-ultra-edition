import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Key, Cloud, Shield, Lock, RefreshCw, Eye, EyeOff, AlertTriangle, CheckCircle } from 'lucide-react';

const envSecretsCode = `// Environment Variables & .env Files

// ❌ NEVER commit secrets to git
const API_KEY = 'sk-1234567890abcdef'; // Hardcoded!

// ✅ Use environment variables
const API_KEY = process.env.API_KEY;
const DATABASE_URL = process.env.DATABASE_URL;

// .env file (add to .gitignore!)
DATABASE_URL=postgresql://user:pass@localhost/db
API_KEY=sk-production-key
JWT_SECRET=super-secret-key-change-me

// .env.example (commit this - template for team)
DATABASE_URL=postgresql://user:pass@localhost/db
API_KEY=your-api-key-here
JWT_SECRET=generate-a-secure-random-key

// Validate env vars at startup
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']),
  DATABASE_URL: z.string().url(),
  API_KEY: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  PORT: z.string().transform(Number).default('3000'),
});

export const env = envSchema.parse(process.env);

// Fail fast if missing required env vars
if (!env.JWT_SECRET) {
  throw new Error('JWT_SECRET is required');
}`;

const secretsManagerCode = `// Cloud Secrets Management

// AWS Secrets Manager
import { SecretsManagerClient, GetSecretValueCommand } from '@aws-sdk/client-secrets-manager';

const client = new SecretsManagerClient({ region: 'us-east-1' });

async function getSecret(secretName: string): Promise<Record<string, string>> {
  const command = new GetSecretValueCommand({ SecretId: secretName });
  const response = await client.send(command);
  return JSON.parse(response.SecretString!);
}

// Usage
const dbSecrets = await getSecret('prod/database');
const connection = await db.connect({
  host: dbSecrets.host,
  password: dbSecrets.password,
});

// HashiCorp Vault
import Vault from 'node-vault';

const vault = Vault({
  apiVersion: 'v1',
  endpoint: process.env.VAULT_ADDR,
  token: process.env.VAULT_TOKEN,
});

async function getVaultSecret(path: string) {
  const { data } = await vault.read(path);
  return data.data;
}

// Kubernetes Secrets
# kubectl create secret generic db-credentials \\
#   --from-literal=username=admin \\
#   --from-literal=password=secretpass

// In deployment.yaml
envFrom:
  - secretRef:
      name: db-credentials

// Secret Rotation
async function rotateApiKey() {
  const newKey = generateSecureKey();
  await secretsManager.updateSecret('api-key', newKey);
  await invalidateOldKey();
  return newKey;
}`;

interface Secret {
  name: string;
  type: 'env' | 'vault' | 'aws';
  status: 'loading' | 'loaded' | 'error';
  masked: boolean;
}

export default function Slide162({ isActive }: { isActive: boolean }) {
  const [secrets, setSecrets] = useState<Secret[]>([
    { name: 'DATABASE_URL', type: 'env', status: 'loading', masked: true },
    { name: 'API_KEY', type: 'aws', status: 'loading', masked: true },
    { name: 'JWT_SECRET', type: 'vault', status: 'loading', masked: true },
    { name: 'STRIPE_KEY', type: 'aws', status: 'loading', masked: true },
  ]);
  const [showSecrets, setShowSecrets] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setSecrets(s => s.map(sec => ({ ...sec, status: 'loading' as const })));
      setShowSecrets(false);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < secrets.length) {
        setSecrets(prev => {
          const updated = [...prev];
          updated[index].status = 'loaded';
          return updated;
        });
        index++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isActive, secrets.length]);

  const secretValues: Record<string, string> = {
    DATABASE_URL: 'postgresql://user:***@db.example.com/prod',
    API_KEY: 'sk-prod-****************abcd',
    JWT_SECRET: '************************************',
    STRIPE_KEY: 'sk_live_****************9xyz',
  };

  return (
    <SlideLayout>
      <SlideTitle subtitle="Environment Variables, Vaults & Secret Rotation">
        Secrets Management
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Environment Variables */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-yellow-400" />
            Environment Variables
          </h4>
          <CodeBlock code={envSecretsCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Cloud Secrets */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-blue-400" />
            Cloud Secrets Management
          </h4>
          <CodeBlock code={secretsManagerCode} language="typescript" showLineNumbers={false} />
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
            {/* Secrets Dashboard */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h5 className="text-xs font-semibold flex items-center gap-2">
                  <Lock className="w-4 h-4 text-matrix-400" />
                  Loaded Secrets
                </h5>
                <button
                  onClick={() => setShowSecrets(!showSecrets)}
                  className="text-white/40 hover:text-white/60 p-1"
                >
                  {showSecrets ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <div className="space-y-2">
                {secrets.map((secret, i) => (
                  <motion.div
                    key={secret.name}
                    className={`p-2 rounded-lg ${
                      secret.status === 'loaded'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : secret.status === 'error'
                        ? 'bg-red-500/10 border border-red-500/30'
                        : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[8px] px-1.5 py-0.5 rounded ${
                          secret.type === 'env' ? 'bg-yellow-500/20 text-yellow-400' :
                          secret.type === 'aws' ? 'bg-orange-500/20 text-orange-400' :
                          'bg-violet-500/20 text-violet-400'
                        }`}>
                          {secret.type.toUpperCase()}
                        </span>
                        <span className="text-[10px] font-mono text-white/80">{secret.name}</span>
                      </div>
                      {secret.status === 'loaded' && (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      )}
                      {secret.status === 'loading' && (
                        <motion.div
                          className="w-3 h-3 rounded-full border-2 border-blue-400 border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                    </div>
                    <code className="text-[9px] text-white/40 font-mono">
                      {showSecrets ? secretValues[secret.name] : '••••••••••••••••••••'}
                    </code>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-yellow-500/10 border border-yellow-500/30 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="text-[10px] text-yellow-400">
                  🔐 Secrets loaded securely at runtime
                </div>
              </motion.div>
            </div>

            {/* Secrets Hierarchy */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-400" />
                Secrets Solutions
              </h5>

              <div className="space-y-2">
                {[
                  { name: '.env files', level: 'Development', security: 'Low', icon: '📄' },
                  { name: 'CI/CD Secrets', level: 'Build Time', security: 'Medium', icon: '🔧' },
                  { name: 'AWS Secrets Manager', level: 'Production', security: 'High', icon: '☁️' },
                  { name: 'HashiCorp Vault', level: 'Enterprise', security: 'Very High', icon: '🏛️' },
                  { name: 'Hardware HSM', level: 'Critical', security: 'Maximum', icon: '🔒' },
                ].map((solution, i) => (
                  <motion.div
                    key={solution.name}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm">{solution.icon}</span>
                      <div>
                        <div className="text-[10px] font-semibold text-white/80">{solution.name}</div>
                        <div className="text-[9px] text-white/40">{solution.level}</div>
                      </div>
                    </div>
                    <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                      solution.security === 'Maximum' || solution.security === 'Very High'
                        ? 'bg-green-500/20 text-green-400'
                        : solution.security === 'High'
                        ? 'bg-blue-500/20 text-blue-400'
                        : solution.security === 'Medium'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {solution.security}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-green-400" />
                Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Never commit secrets to git', icon: '🚫' },
                  { text: 'Use .gitignore for .env files', icon: '📝' },
                  { text: 'Validate env vars at startup', icon: '✅' },
                  { text: 'Rotate secrets regularly', icon: '🔄' },
                  { text: 'Use least-privilege access', icon: '🔐' },
                  { text: 'Audit secret access logs', icon: '📊' },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className="p-2 rounded bg-green-500/10 flex items-center gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-sm">{practice.icon}</span>
                    <span className="text-[10px] text-white/70">{practice.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-red-500/10 border border-red-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-red-400 font-semibold mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Leaked Secret?
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>1. Revoke immediately</li>
                  <li>2. Rotate to new secret</li>
                  <li>3. Audit access logs</li>
                  <li>4. Scan git history</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
