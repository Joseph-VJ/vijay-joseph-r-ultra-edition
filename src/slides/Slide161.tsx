import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Globe, Link2, AlertTriangle, CheckCircle, Lock, Key, RefreshCw } from 'lucide-react';

const csrfProtectionCode = `// CSRF (Cross-Site Request Forgery) Protection

// Express + csurf middleware
import csrf from 'csurf';
import cookieParser from 'cookie-parser';

app.use(cookieParser());
app.use(csrf({ cookie: true }));

// Provide token to client
app.get('/api/csrf-token', (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// All state-changing requests require valid token
app.post('/api/transfer', (req, res) => {
  // csurf middleware validates automatically
  // Token must be in header or body
  performTransfer(req.body);
});

// React - Include CSRF token in requests
async function transfer(amount: number, to: string) {
  const { csrfToken } = await fetch('/api/csrf-token').then(r => r.json());
  
  return fetch('/api/transfer', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRF-Token': csrfToken,  // Include in header
    },
    credentials: 'include',  // Send cookies
    body: JSON.stringify({ amount, to }),
  });
}

// SameSite cookies - Modern CSRF protection
res.cookie('session', sessionId, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict',  // Won't send cookie from other sites
});

// Double Submit Cookie Pattern
// 1. Send token in both cookie and header
// 2. Server compares them (attacker can't read cookie)`;

const corsSecurityCode = `// CORS (Cross-Origin Resource Sharing) Security

import cors from 'cors';

// ❌ DANGEROUS - Allow all origins
app.use(cors());  // Never in production!

// ✅ SECURE - Whitelist specific origins
const allowedOrigins = [
  'https://myapp.com',
  'https://admin.myapp.com',
  process.env.NODE_ENV === 'development' && 'http://localhost:3000',
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,  // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-CSRF-Token'],
  maxAge: 86400,  // Cache preflight for 24 hours
}));

// Security Headers with Helmet
import helmet from 'helmet';

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  noSniff: true,
  xssFilter: true,
}));`;

interface SecurityHeader {
  name: string;
  value: string;
  purpose: string;
  status: 'pending' | 'applied';
}

export default function Slide161({ isActive }: { isActive: boolean }) {
  const [headers, setHeaders] = useState<SecurityHeader[]>([
    { name: 'X-Frame-Options', value: 'DENY', purpose: 'Prevents clickjacking', status: 'pending' },
    { name: 'X-Content-Type-Options', value: 'nosniff', purpose: 'Prevents MIME sniffing', status: 'pending' },
    { name: 'Strict-Transport-Security', value: 'max-age=31536000', purpose: 'Enforces HTTPS', status: 'pending' },
    { name: 'Content-Security-Policy', value: "default-src 'self'", purpose: 'Restricts resources', status: 'pending' },
    { name: 'X-XSS-Protection', value: '1; mode=block', purpose: 'XSS filter', status: 'pending' },
  ]);

  useEffect(() => {
    if (!isActive) {
      setHeaders(h => h.map(header => ({ ...header, status: 'pending' as const })));
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < headers.length) {
        setHeaders(prev => {
          const updated = [...prev];
          updated[index].status = 'applied';
          return updated;
        });
        index++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isActive, headers.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Protecting Against Cross-Origin Attacks">
        CSRF & CORS Security
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* CSRF Protection */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-violet-400" />
            CSRF Protection
          </h4>
          <CodeBlock code={csrfProtectionCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* CORS */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-400" />
            CORS & Security Headers
          </h4>
          <CodeBlock code={corsSecurityCode} language="typescript" showLineNumbers={false} />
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
            {/* CSRF Attack Flow */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-400" />
                CSRF Attack Flow
              </h5>

              <div className="space-y-2">
                {[
                  { step: 1, text: 'User logged into bank.com', icon: '👤' },
                  { step: 2, text: 'Visits malicious evil.com', icon: '😈' },
                  { step: 3, text: 'evil.com submits form to bank.com', icon: '📤' },
                  { step: 4, text: 'Browser sends session cookie', icon: '🍪' },
                  { step: 5, text: 'Bank processes unauthorized transfer', icon: '💸' },
                ].map((item, i) => (
                  <motion.div
                    key={item.step}
                    className="p-2 rounded bg-red-500/10 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <span className="text-sm">{item.icon}</span>
                    <span className="text-[10px] text-white/70">{item.text}</span>
                  </motion.div>
                ))}
              </div>

              {/* Protection */}
              <motion.div
                className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="text-[10px] text-green-400 font-semibold mb-1 flex items-center gap-1">
                  <Shield className="w-3 h-3" />
                  Protection
                </div>
                <ul className="text-[9px] text-white/60 space-y-0.5">
                  <li>• CSRF tokens in forms/headers</li>
                  <li>• SameSite=Strict cookies</li>
                  <li>• Origin/Referer validation</li>
                </ul>
              </motion.div>
            </div>

            {/* Security Headers Dashboard */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-matrix-400" />
                Security Headers
              </h5>

              <div className="space-y-1.5">
                {headers.map((header, i) => (
                  <motion.div
                    key={header.name}
                    className={`p-2 rounded-lg flex items-center justify-between ${
                      header.status === 'applied'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div>
                      <div className="text-[9px] font-mono text-blue-400">{header.name}</div>
                      <div className="text-[8px] text-white/40">{header.purpose}</div>
                    </div>
                    {header.status === 'applied' ? (
                      <CheckCircle className="w-4 h-4 text-green-400" />
                    ) : (
                      <motion.div
                        className="w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                      />
                    )}
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 text-center text-[10px] text-matrix-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                {headers.filter(h => h.status === 'applied').length}/{headers.length} headers applied
              </motion.div>
            </div>

            {/* CORS Explained */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Link2 className="w-4 h-4 text-orange-400" />
                CORS Explained
              </h5>

              {/* CORS Flow */}
              <div className="space-y-2">
                <div className="p-2 rounded bg-white/5">
                  <div className="text-[10px] font-semibold text-blue-400 mb-1">Simple Request</div>
                  <div className="flex items-center gap-2 text-[9px]">
                    <span className="text-white/50">GET/POST</span>
                    <span className="text-matrix-400">→</span>
                    <span className="text-white/50">Server checks Origin</span>
                    <span className="text-matrix-400">→</span>
                    <span className="text-green-400">Allow/Deny</span>
                  </div>
                </div>

                <div className="p-2 rounded bg-white/5">
                  <div className="text-[10px] font-semibold text-violet-400 mb-1">Preflight Request</div>
                  <div className="text-[9px] text-white/50">
                    <div className="flex items-center gap-1">
                      <RefreshCw className="w-3 h-3" />
                      OPTIONS request first for complex requests
                    </div>
                  </div>
                </div>
              </div>

              {/* Best Practices */}
              <div className="mt-3 space-y-1.5">
                {[
                  { text: 'Never use * with credentials', bad: true },
                  { text: 'Whitelist specific origins', bad: false },
                  { text: 'Limit allowed methods', bad: false },
                  { text: 'Cache preflight responses', bad: false },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className={`p-1.5 rounded text-[9px] flex items-center gap-1 ${
                      practice.bad ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'
                    }`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    {practice.bad ? '❌' : '✓'} {practice.text}
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-blue-500/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-blue-400">
                  💡 Use <code className="bg-white/10 px-1 rounded">helmet</code> for easy security headers
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
