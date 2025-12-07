import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Code, AlertTriangle, Database, XCircle, CheckCircle, Zap } from 'lucide-react';

const xssPreventionCode = `// XSS (Cross-Site Scripting) Prevention

// ❌ VULNERABLE - Direct HTML insertion
element.innerHTML = userInput;  // XSS risk!
document.write(userInput);      // XSS risk!

// ✅ SAFE - Use textContent for plain text
element.textContent = userInput;

// ✅ React - Auto-escapes by default
function Comment({ text }: { text: string }) {
  return <p>{text}</p>;  // Safe! React escapes
}

// ⚠️ DANGEROUS - dangerouslySetInnerHTML
// Only use with sanitized content!
import DOMPurify from 'dompurify';

function RichContent({ html }: { html: string }) {
  const sanitized = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['p', 'b', 'i', 'em', 'strong', 'a'],
    ALLOWED_ATTR: ['href'],
  });
  
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}

// Content Security Policy (CSP) Header
// Prevents inline scripts and restricts sources
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', [
    "default-src 'self'",
    "script-src 'self' 'nonce-RANDOM123'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "connect-src 'self' https://api.example.com",
  ].join('; '));
  next();
});

// Use nonce for inline scripts
<script nonce="RANDOM123">
  // Allowed because nonce matches CSP
</script>`;

const sqlInjectionCode = `// SQL Injection Prevention

// ❌ VULNERABLE - String concatenation
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;
// Attack: email = "'; DROP TABLE users; --"

// ❌ VULNERABLE - Template literal
db.query(\`SELECT * FROM products WHERE id = \${productId}\`);
// Attack: productId = "1 OR 1=1"

// ✅ SAFE - Parameterized queries (node-postgres)
const result = await db.query(
  'SELECT * FROM users WHERE email = $1 AND status = $2',
  [email, 'active']
);

// ✅ SAFE - Prisma ORM (auto-parameterized)
const user = await prisma.user.findFirst({
  where: {
    email: userInput,  // Safe! Prisma parameterizes
    status: 'active',
  },
});

// ✅ SAFE - Drizzle ORM
const users = await db
  .select()
  .from(usersTable)
  .where(eq(usersTable.email, email));

// ✅ Input validation with Zod
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email().max(255),
  name: z.string().min(1).max(100).regex(/^[a-zA-Z\\s]+$/),
  age: z.number().int().min(0).max(150),
});

function createUser(input: unknown) {
  const validated = userSchema.parse(input);
  // Now safe to use validated data
  return db.users.create(validated);
}`;

interface AttackDemo {
  type: 'xss' | 'sql';
  input: string;
  result: 'blocked' | 'exploited';
  description: string;
}

export default function Slide160({ isActive }: { isActive: boolean }) {
  const [attacks, setAttacks] = useState<AttackDemo[]>([]);
  const [currentAttack, setCurrentAttack] = useState(0);

  const attackDemos: AttackDemo[] = [
    { type: 'xss', input: '<script>alert("XSS")</script>', result: 'blocked', description: 'Script injection blocked by CSP' },
    { type: 'sql', input: "'; DROP TABLE users; --", result: 'blocked', description: 'SQL injection blocked by parameterization' },
    { type: 'xss', input: '<img onerror="steal()" src="x">', result: 'blocked', description: 'Event handler sanitized by DOMPurify' },
    { type: 'sql', input: '1 OR 1=1', result: 'blocked', description: 'Boolean injection prevented by ORM' },
  ];

  useEffect(() => {
    if (!isActive) {
      setAttacks([]);
      setCurrentAttack(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentAttack(prev => {
        if (prev < attackDemos.length) {
          setAttacks(a => [...a, attackDemos[prev]]);
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Preventing Cross-Site Scripting & SQL Injection">
        XSS & SQL Injection
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* XSS Prevention */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Code className="w-4 h-4 text-orange-400" />
            XSS Prevention
          </h4>
          <CodeBlock code={xssPreventionCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* SQL Injection */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-red-400" />
            SQL Injection Prevention
          </h4>
          <CodeBlock code={sqlInjectionCode} language="typescript" showLineNumbers={false} />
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
            {/* Attack Demo */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Attack Simulation
              </h5>

              <div className="space-y-2">
                {attacks.map((attack, i) => (
                  <motion.div
                    key={i}
                    className={`p-2 rounded-lg ${
                      attack.result === 'blocked'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-red-500/10 border border-red-500/30'
                    }`}
                    initial={{ opacity: 0, x: -20, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ type: 'spring' }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                        attack.type === 'xss' ? 'bg-orange-500/20 text-orange-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {attack.type.toUpperCase()}
                      </span>
                      {attack.result === 'blocked' ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                    <code className="text-[9px] text-white/60 font-mono block truncate">
                      {attack.input}
                    </code>
                    <div className="text-[9px] text-green-400 mt-1">
                      ✓ {attack.description}
                    </div>
                  </motion.div>
                ))}

                {attacks.length === 0 && (
                  <div className="text-center py-8 text-white/30 text-sm">
                    Waiting for attacks...
                  </div>
                )}
              </div>
            </div>

            {/* XSS Types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Code className="w-4 h-4 text-orange-400" />
                XSS Attack Types
              </h5>

              <div className="space-y-2">
                {[
                  { type: 'Reflected XSS', desc: 'Malicious script in URL/request', severity: 'high' },
                  { type: 'Stored XSS', desc: 'Script stored in database', severity: 'critical' },
                  { type: 'DOM-based XSS', desc: 'Client-side script manipulation', severity: 'high' },
                ].map((xss, i) => (
                  <motion.div
                    key={xss.type}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-orange-400">{xss.type}</span>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded ${
                        xss.severity === 'critical' ? 'bg-red-500/20 text-red-400' : 'bg-orange-500/20 text-orange-400'
                      }`}>
                        {xss.severity}
                      </span>
                    </div>
                    <div className="text-[9px] text-white/50">{xss.desc}</div>
                  </motion.div>
                ))}
              </div>

              {/* Defense Summary */}
              <div className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/30">
                <div className="text-[10px] text-green-400 font-semibold mb-1">XSS Defenses</div>
                <ul className="text-[9px] text-white/60 space-y-0.5">
                  <li>• Content Security Policy (CSP)</li>
                  <li>• Output encoding/escaping</li>
                  <li>• DOMPurify for HTML sanitization</li>
                  <li>• HttpOnly cookies</li>
                </ul>
              </div>
            </div>

            {/* SQL Injection Prevention */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                Injection Prevention
              </h5>

              <div className="space-y-2">
                {[
                  { defense: 'Parameterized Queries', desc: 'Separate code from data', icon: '🛡️' },
                  { defense: 'ORM Usage', desc: 'Auto-escapes user input', icon: '🔧' },
                  { defense: 'Input Validation', desc: 'Whitelist allowed patterns', icon: '✅' },
                  { defense: 'Least Privilege', desc: 'Limit DB user permissions', icon: '🔐' },
                  { defense: 'WAF', desc: 'Web Application Firewall', icon: '🧱' },
                ].map((item, i) => (
                  <motion.div
                    key={item.defense}
                    className="p-2 rounded bg-white/5 flex items-start gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <div>
                      <div className="text-[10px] font-semibold text-green-400">{item.defense}</div>
                      <div className="text-[9px] text-white/50">{item.desc}</div>
                    </div>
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
                  OWASP Top 10: Injection is #3
                </div>
                <div className="text-[9px] text-white/50">
                  Injection attacks remain one of the most common vulnerabilities
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
