import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Lock, Key, Shield, Eye, Fingerprint, AlertTriangle } from 'lucide-react';

const jwtCode = `// JWT Authentication
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

// Login endpoint
app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  
  // Generate tokens
  const accessToken = jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: '15m' }
  );
  
  const refreshToken = jwt.sign(
    { sub: user.id },
    process.env.REFRESH_SECRET!,
    { expiresIn: '7d' }
  );
  
  // Set refresh token as HTTP-only cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
  
  res.json({ accessToken });
});`;

const middlewareCode = `// Auth Middleware
import { Request, Response, NextFunction } from 'express';

interface AuthRequest extends Request {
  user?: { id: string; email: string };
}

export const authMiddleware = (
  req: AuthRequest, 
  res: Response, 
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  const token = authHeader.slice(7);
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded as { id: string; email: string };
    next();
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Protected route
app.get('/api/profile', authMiddleware, (req: AuthRequest, res) => {
  res.json({ user: req.user });
});`;

const oauth2Code = `// OAuth2 with Passport.js
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    callbackURL: '/auth/google/callback'
  },
  async (accessToken, refreshToken, profile, done) => {
    // Find or create user
    let user = await db.user.findUnique({
      where: { googleId: profile.id }
    });
    
    if (!user) {
      user = await db.user.create({
        data: {
          googleId: profile.id,
          email: profile.emails![0].value,
          name: profile.displayName
        }
      });
    }
    
    done(null, user);
  }
));

// Routes
app.get('/auth/google', 
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (req, res) => res.redirect('/dashboard')
);`;

const authMethods = [
  { method: 'JWT', pros: 'Stateless, scalable', cons: 'Can\'t revoke', icon: Key },
  { method: 'Session', pros: 'Revocable', cons: 'Server state', icon: Lock },
  { method: 'OAuth2', pros: 'Social login', cons: 'Complex flow', icon: Fingerprint },
  { method: 'API Keys', pros: 'Simple', cons: 'No user context', icon: Shield },
];

export default function Slide65({ isActive }: { isActive: boolean }) {
  const [tokenParts, setTokenParts] = useState<string[]>([]);

  useEffect(() => {
    if (!isActive) return;

    const parts = ['header', 'payload', 'signature'];
    setTokenParts([]);

    let index = 0;
    const interval = setInterval(() => {
      if (index < parts.length) {
        setTokenParts(prev => [...prev, parts[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="JWT, OAuth2 & Session Management"
      >
        Authentication Patterns
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* JWT */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-cyber-violet-400" />
            JWT Authentication
          </h4>
          <CodeBlock 
            code={jwtCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Middleware */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-matrix-green-400" />
            Auth Middleware
          </h4>
          <CodeBlock 
            code={middlewareCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* OAuth2 */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Fingerprint className="w-4 h-4 text-amber-400" />
            OAuth2 (Passport.js)
          </h4>
          <CodeBlock 
            code={oauth2Code} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* JWT visualization & comparison */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 text-neon-pink-400" />
            JWT Token Structure
          </h4>

          <div className="flex gap-1 items-center font-mono text-xs">
            {tokenParts.map((part, i) => (
              <motion.span
                key={part}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`px-3 py-2 rounded ${
                  part === 'header' ? 'bg-red-500/30 text-red-400' :
                  part === 'payload' ? 'bg-purple-500/30 text-purple-400' :
                  'bg-cyan-500/30 text-cyan-400'
                }`}
              >
                {part}
              </motion.span>
            ))}
            {tokenParts.length > 0 && tokenParts.length < 3 && (
              <span className="text-white/30">.</span>
            )}
          </div>

          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-start gap-2">
              <span className="w-16 text-red-400">Header:</span>
              <code className="flex-1 bg-black/30 p-1 rounded text-white/60">
                {`{ "alg": "HS256", "typ": "JWT" }`}
              </code>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-16 text-purple-400">Payload:</span>
              <code className="flex-1 bg-black/30 p-1 rounded text-white/60">
                {`{ "sub": "123", "email": "...", "exp": 1234 }`}
              </code>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-16 text-cyan-400">Signature:</span>
              <code className="flex-1 bg-black/30 p-1 rounded text-white/60">
                HMAC(header.payload, secret)
              </code>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-matrix-green-400" />
            Auth Methods Comparison
          </h4>

          <div className="space-y-2">
            {authMethods.map((auth, i) => {
              const Icon = auth.icon;
              return (
                <motion.div
                  key={auth.method}
                  className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/10"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <Icon className="w-5 h-5 text-cyber-violet-400" />
                  <div className="w-16 font-semibold">{auth.method}</div>
                  <div className="flex-1 text-xs text-matrix-green-400">✓ {auth.pros}</div>
                  <div className="text-xs text-red-400">✗ {auth.cons}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
