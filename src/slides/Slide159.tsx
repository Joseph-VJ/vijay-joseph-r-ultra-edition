import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Lock, Key, Shield, RefreshCw, Eye, EyeOff, Database, AlertTriangle } from 'lucide-react';

const hashingCode = `// Password Hashing with bcrypt & Argon2

import bcrypt from 'bcryptjs';
import argon2 from 'argon2';

// ❌ NEVER DO THIS - Plain text passwords
const badPassword = user.password; // Stored as-is

// ❌ NEVER DO THIS - Simple hashing
import crypto from 'crypto';
const weakHash = crypto.createHash('md5').update(password).digest('hex');

// ✅ bcrypt - Industry standard
const SALT_ROUNDS = 12; // Cost factor (higher = slower, more secure)

async function hashPasswordBcrypt(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(SALT_ROUNDS);
  return bcrypt.hash(password, salt);
}

async function verifyPasswordBcrypt(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ✅ Argon2 - Winner of Password Hashing Competition
async function hashPasswordArgon2(password: string): Promise<string> {
  return argon2.hash(password, {
    type: argon2.argon2id,    // Hybrid (side-channel + GPU resistant)
    memoryCost: 65536,         // 64 MB memory
    timeCost: 3,               // 3 iterations
    parallelism: 4,            // 4 threads
  });
}

async function verifyPasswordArgon2(password: string, hash: string): Promise<boolean> {
  return argon2.verify(hash, password);
}

// Usage in registration
async function registerUser(email: string, password: string) {
  const passwordHash = await hashPasswordArgon2(password);
  
  return db.users.create({
    email,
    passwordHash,  // Store only the hash, never the password
  });
}`;

const encryptionCode = `// Data Encryption - At Rest & In Transit

import crypto from 'crypto';

// AES-256-GCM Encryption (Symmetric)
const ALGORITHM = 'aes-256-gcm';
const KEY = crypto.randomBytes(32); // Store securely!

interface EncryptedData {
  ciphertext: string;
  iv: string;
  authTag: string;
}

function encrypt(plaintext: string): EncryptedData {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  
  let ciphertext = cipher.update(plaintext, 'utf8', 'hex');
  ciphertext += cipher.final('hex');
  
  return {
    ciphertext,
    iv: iv.toString('hex'),
    authTag: cipher.getAuthTag().toString('hex'),
  };
}

function decrypt(data: EncryptedData): string {
  const decipher = crypto.createDecipheriv(
    ALGORITHM,
    KEY,
    Buffer.from(data.iv, 'hex')
  );
  decipher.setAuthTag(Buffer.from(data.authTag, 'hex'));
  
  let plaintext = decipher.update(data.ciphertext, 'hex', 'utf8');
  plaintext += decipher.final('utf8');
  
  return plaintext;
}

// Field-level encryption for sensitive data
const encryptedSSN = encrypt(user.ssn);
await db.users.update({
  id: user.id,
  ssn_encrypted: encryptedSSN.ciphertext,
  ssn_iv: encryptedSSN.iv,
  ssn_tag: encryptedSSN.authTag,
});

// Database-level encryption (Prisma example)
// Uses encryption at rest with AES-256
// prisma/schema.prisma
// @@map("users") // Encrypted at database level`;

interface EncryptionStep {
  label: string;
  value: string;
  type: 'plain' | 'hash' | 'encrypted';
}

export default function Slide159({ isActive }: { isActive: boolean }) {
  const [encryptionDemo, setEncryptionDemo] = useState<EncryptionStep[]>([]);
  const [showPlaintext, setShowPlaintext] = useState(true);

  useEffect(() => {
    if (!isActive) {
      setEncryptionDemo([]);
      setShowPlaintext(true);
      return;
    }

    const steps: EncryptionStep[] = [
      { label: 'User Password', value: 'MyP@ssw0rd123', type: 'plain' },
      { label: 'Salt', value: '$2b$12$LQv3c1yqBWV', type: 'plain' },
      { label: 'bcrypt Hash', value: '$2b$12$LQv3c...9Kq8O', type: 'hash' },
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < steps.length) {
        setEncryptionDemo(prev => [...prev, steps[step]]);
        step++;
      } else {
        setShowPlaintext(false);
        clearInterval(interval);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [isActive]);

  const hashingComparison = [
    { algo: 'MD5', security: 'Broken', speed: 'Very Fast', use: '❌ Never' },
    { algo: 'SHA-256', security: 'Secure', speed: 'Very Fast', use: '❌ No salt' },
    { algo: 'bcrypt', security: 'Strong', speed: 'Slow', use: '✅ Passwords' },
    { algo: 'Argon2id', security: 'Strongest', speed: 'Configurable', use: '✅ Recommended' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Hashing Passwords & Encrypting Sensitive Data">
        Data Encryption & Hashing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Hashing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-violet-400" />
            Password Hashing
          </h4>
          <CodeBlock code={hashingCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Encryption */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-blue-400" />
            Data Encryption
          </h4>
          <CodeBlock code={encryptionCode} language="typescript" showLineNumbers={false} />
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
            {/* Hashing Demo */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-matrix-400" />
                Password Hashing Demo
              </h5>

              <div className="space-y-2">
                {encryptionDemo.map((step, i) => (
                  <motion.div
                    key={step.label}
                    className={`p-2 rounded-lg ${
                      step.type === 'hash' ? 'bg-green-500/10 border border-green-500/30' :
                      step.type === 'encrypted' ? 'bg-blue-500/10 border border-blue-500/30' :
                      'bg-white/5'
                    }`}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="text-[10px] text-white/40 mb-1">{step.label}</div>
                    <div className="flex items-center gap-2">
                      {step.type === 'plain' && i === 0 ? (
                        <button
                          onClick={() => setShowPlaintext(!showPlaintext)}
                          className="text-white/40 hover:text-white/60"
                        >
                          {showPlaintext ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        </button>
                      ) : null}
                      <code className={`text-[10px] font-mono ${
                        step.type === 'hash' ? 'text-green-400' :
                        step.type === 'encrypted' ? 'text-blue-400' : 'text-white/70'
                      }`}>
                        {step.type === 'plain' && i === 0 && !showPlaintext 
                          ? '••••••••••••' 
                          : step.value}
                      </code>
                    </div>
                  </motion.div>
                ))}

                {encryptionDemo.length > 0 && (
                  <motion.div
                    className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="text-[10px] text-violet-400 text-center">
                      ✓ One-way hash — cannot be reversed!
                    </div>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Hashing Algorithm Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-orange-400" />
                Hashing Algorithms
              </h5>

              <div className="overflow-auto">
                <table className="w-full text-[9px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-1.5">Algorithm</th>
                      <th className="p-1.5">Security</th>
                      <th className="p-1.5">Speed</th>
                      <th className="p-1.5">Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hashingComparison.map((algo, i) => (
                      <motion.tr
                        key={algo.algo}
                        className="border-b border-white/5"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <td className="p-1.5 font-semibold text-white/80">{algo.algo}</td>
                        <td className={`p-1.5 text-center ${
                          algo.security === 'Broken' ? 'text-red-400' :
                          algo.security === 'Strongest' ? 'text-green-400' :
                          algo.security === 'Strong' ? 'text-blue-400' : 'text-yellow-400'
                        }`}>{algo.security}</td>
                        <td className="p-1.5 text-center text-white/60">{algo.speed}</td>
                        <td className="p-1.5 text-center">{algo.use}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Hashing vs Encryption */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="p-2 rounded bg-violet-500/10">
                  <div className="text-[10px] font-semibold text-violet-400 mb-1">Hashing</div>
                  <ul className="text-[9px] text-white/50 space-y-0.5">
                    <li>• One-way function</li>
                    <li>• For passwords</li>
                    <li>• Cannot decrypt</li>
                  </ul>
                </div>
                <div className="p-2 rounded bg-blue-500/10">
                  <div className="text-[10px] font-semibold text-blue-400 mb-1">Encryption</div>
                  <ul className="text-[9px] text-white/50 space-y-0.5">
                    <li>• Two-way function</li>
                    <li>• For sensitive data</li>
                    <li>• Reversible with key</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Encryption Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-green-400" />
                Encryption Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Use AES-256-GCM', desc: 'Authenticated encryption' },
                  { text: 'Never hardcode keys', desc: 'Use secrets manager' },
                  { text: 'Rotate keys regularly', desc: 'Automated key rotation' },
                  { text: 'Encrypt at rest', desc: 'Database-level encryption' },
                  { text: 'TLS 1.3 in transit', desc: 'HTTPS everywhere' },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className="p-2 rounded bg-green-500/10"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-[10px] font-semibold text-green-400">{practice.text}</div>
                    <div className="text-[9px] text-white/50">{practice.desc}</div>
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
                  Never Store
                </div>
                <div className="text-[9px] text-white/50">
                  Plain text passwords, unencrypted PII, API keys in code
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
