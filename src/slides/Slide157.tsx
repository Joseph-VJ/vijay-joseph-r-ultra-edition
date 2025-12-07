import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Key, Lock, ShieldCheck, UserCheck, Fingerprint, Smartphone, Clock, AlertTriangle } from 'lucide-react';

const jwtAuthCode = `// JWT Authentication Implementation

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

// Login endpoint
async function login(email: string, password: string) {
  const user = await db.users.findByEmail(email);
  
  if (!user || !await bcrypt.compare(password, user.passwordHash)) {
    throw new AuthError('Invalid credentials');
  }
  
  // Generate tokens
  const accessToken = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET!,
    { expiresIn: '15m' }  // Short-lived
  );
  
  const refreshToken = jwt.sign(
    { userId: user.id, tokenVersion: user.tokenVersion },
    process.env.REFRESH_SECRET!,
    { expiresIn: '7d' }   // Longer-lived
  );
  
  // Store refresh token in HTTP-only cookie
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  
  return { accessToken, user: sanitizeUser(user) };
}

// Middleware for protected routes
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = payload;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Token expired' });
    }
    return res.status(403).json({ error: 'Invalid token' });
  }
}`;

const oauth2Code = `// OAuth 2.0 / OpenID Connect Integration

import { OAuth2Client } from 'google-auth-library';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';

// Google OAuth Setup
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    callbackURL: '/auth/google/callback',
  },
  async (accessToken, refreshToken, profile, done) => {
    try {
      // Find or create user
      let user = await db.users.findByOAuthId('google', profile.id);
      
      if (!user) {
        user = await db.users.create({
          email: profile.emails?.[0]?.value,
          name: profile.displayName,
          oauthProvider: 'google',
          oauthId: profile.id,
          avatar: profile.photos?.[0]?.value,
        });
      }
      
      return done(null, user);
    } catch (error) {
      return done(error, null);
    }
  }
));

// PKCE Flow for SPAs (secure authorization code flow)
const codeVerifier = generateCodeVerifier();
const codeChallenge = await generateCodeChallenge(codeVerifier);

const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
authUrl.searchParams.set('client_id', CLIENT_ID);
authUrl.searchParams.set('redirect_uri', REDIRECT_URI);
authUrl.searchParams.set('response_type', 'code');
authUrl.searchParams.set('scope', 'openid profile email');
authUrl.searchParams.set('code_challenge', codeChallenge);
authUrl.searchParams.set('code_challenge_method', 'S256');

// Exchange code for tokens (server-side)
const tokens = await oauth2Client.getToken({
  code: authorizationCode,
  codeVerifier: codeVerifier,  // PKCE verification
});`;

interface AuthStep {
  step: string;
  status: 'pending' | 'active' | 'complete';
}

export default function Slide157({ isActive }: { isActive: boolean }) {
  const [authFlow, setAuthFlow] = useState<AuthStep[]>([
    { step: 'User enters credentials', status: 'pending' },
    { step: 'Server validates credentials', status: 'pending' },
    { step: 'Generate JWT tokens', status: 'pending' },
    { step: 'Send access token + refresh cookie', status: 'pending' },
    { step: 'Client stores access token', status: 'pending' },
  ]);
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    if (!isActive) {
      setAuthFlow(f => f.map(s => ({ ...s, status: 'pending' as const })));
      setCurrentStep(-1);
      return;
    }

    let step = 0;
    const interval = setInterval(() => {
      if (step < authFlow.length) {
        setAuthFlow(prev => {
          const updated = [...prev];
          if (step > 0) updated[step - 1].status = 'complete';
          updated[step].status = 'active';
          return updated;
        });
        setCurrentStep(step);
        step++;
      } else if (step === authFlow.length) {
        setAuthFlow(prev => {
          const updated = [...prev];
          updated[step - 1].status = 'complete';
          return updated;
        });
        step++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive, authFlow.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="JWT, OAuth 2.0, and Session Management">
        Authentication Strategies
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* JWT Auth */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-violet-400" />
            JWT Authentication
          </h4>
          <CodeBlock code={jwtAuthCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* OAuth 2.0 */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-400" />
            OAuth 2.0 / OIDC
          </h4>
          <CodeBlock code={oauth2Code} language="typescript" showLineNumbers={false} />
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
            {/* Auth Flow Visualization */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-matrix-400" />
                JWT Auth Flow
              </h5>

              <div className="space-y-2">
                {authFlow.map((step, i) => (
                  <motion.div
                    key={step.step}
                    className={`p-2 rounded-lg flex items-center gap-2 ${
                      step.status === 'active'
                        ? 'bg-blue-500/20 border border-blue-500/30'
                        : step.status === 'complete'
                        ? 'bg-green-500/10 border border-green-500/30'
                        : 'bg-white/5'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      step.status === 'complete'
                        ? 'bg-green-500 text-white'
                        : step.status === 'active'
                        ? 'bg-blue-500 text-white'
                        : 'bg-white/10 text-white/40'
                    }`}>
                      {step.status === 'complete' ? '✓' : i + 1}
                    </div>
                    <span className={`text-[10px] ${
                      step.status === 'active' ? 'text-blue-400' :
                      step.status === 'complete' ? 'text-green-400' : 'text-white/50'
                    }`}>
                      {step.step}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Token visualization */}
              {currentStep >= 2 && (
                <motion.div
                  className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="text-[9px] font-mono text-violet-400">
                    eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
                  </div>
                </motion.div>
              )}
            </div>

            {/* Token Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400" />
                Token Types Comparison
              </h5>

              <div className="space-y-3">
                <div className="p-2 rounded bg-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-blue-400">Access Token</span>
                    <span className="text-[9px] text-white/40">15-30 min</span>
                  </div>
                  <ul className="text-[9px] text-white/50 space-y-0.5">
                    <li>• Short-lived, in memory</li>
                    <li>• Contains user claims</li>
                    <li>• Sent with each request</li>
                  </ul>
                </div>

                <div className="p-2 rounded bg-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-green-400">Refresh Token</span>
                    <span className="text-[9px] text-white/40">7-30 days</span>
                  </div>
                  <ul className="text-[9px] text-white/50 space-y-0.5">
                    <li>• Long-lived, HTTP-only cookie</li>
                    <li>• Used to get new access token</li>
                    <li>• Revocable via token version</li>
                  </ul>
                </div>

                <div className="p-2 rounded bg-white/5">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-semibold text-violet-400">ID Token (OIDC)</span>
                    <span className="text-[9px] text-white/40">1 hour</span>
                  </div>
                  <ul className="text-[9px] text-white/50 space-y-0.5">
                    <li>• Contains identity claims</li>
                    <li>• Used for SSO</li>
                    <li>• Never sent to resource servers</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-400" />
                Security Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { icon: <Lock className="w-3 h-3" />, text: 'Use HTTPS everywhere', bgClass: 'bg-green-500/10', textClass: 'text-green-400' },
                  { icon: <Clock className="w-3 h-3" />, text: 'Short access token expiry', bgClass: 'bg-blue-500/10', textClass: 'text-blue-400' },
                  { icon: <Fingerprint className="w-3 h-3" />, text: 'HTTP-only secure cookies', bgClass: 'bg-violet-500/10', textClass: 'text-violet-400' },
                  { icon: <Smartphone className="w-3 h-3" />, text: 'Implement MFA', bgClass: 'bg-orange-500/10', textClass: 'text-orange-400' },
                  { icon: <Key className="w-3 h-3" />, text: 'Rotate secrets regularly', bgClass: 'bg-pink-500/10', textClass: 'text-pink-400' },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className={`flex items-center gap-2 p-2 rounded ${practice.bgClass}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className={practice.textClass}>{practice.icon}</span>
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
                  Common Mistakes
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Storing tokens in localStorage</li>
                  <li>• No token refresh strategy</li>
                  <li>• Weak JWT secrets</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
