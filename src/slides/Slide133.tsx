import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Lock, Key, AlertTriangle, Eye, CheckCircle } from 'lucide-react';

const authenticationCode = `// Authentication Patterns

// JWT Authentication
import jwt from 'jsonwebtoken';

interface TokenPayload {
  userId: string;
  email: string;
  roles: string[];
  iat: number;
  exp: number;
}

class JWTAuthService {
  private readonly accessSecret = process.env.JWT_ACCESS_SECRET!;
  private readonly refreshSecret = process.env.JWT_REFRESH_SECRET!;
  
  generateTokens(user: User): TokenPair {
    const payload: Omit<TokenPayload, 'iat' | 'exp'> = {
      userId: user.id,
      email: user.email,
      roles: user.roles,
    };
    
    const accessToken = jwt.sign(payload, this.accessSecret, {
      expiresIn: '15m',
      algorithm: 'RS256',
    });
    
    const refreshToken = jwt.sign(
      { userId: user.id },
      this.refreshSecret,
      { expiresIn: '7d' }
    );
    
    return { accessToken, refreshToken };
  }
  
  verifyAccessToken(token: string): TokenPayload {
    return jwt.verify(token, this.accessSecret) as TokenPayload;
  }
  
  async refreshTokens(refreshToken: string): Promise<TokenPair> {
    const payload = jwt.verify(refreshToken, this.refreshSecret);
    
    // Check if token is revoked
    const isRevoked = await this.tokenStore.isRevoked(refreshToken);
    if (isRevoked) throw new UnauthorizedError('Token revoked');
    
    const user = await this.userRepo.findById(payload.userId);
    return this.generateTokens(user);
  }
}

// OAuth 2.0 / OIDC Flow
async function handleOAuthCallback(code: string): Promise<User> {
  // Exchange code for tokens
  const tokens = await oauth.exchangeCode(code, {
    client_id: process.env.OAUTH_CLIENT_ID,
    client_secret: process.env.OAUTH_CLIENT_SECRET,
    redirect_uri: process.env.OAUTH_REDIRECT_URI,
  });
  
  // Verify ID token
  const idToken = await oauth.verifyIdToken(tokens.id_token);
  
  // Create or update user
  return userService.upsertFromOAuth(idToken);
}`;

const authorizationCode = `// Authorization Patterns

// Role-Based Access Control (RBAC)
const permissions = {
  admin: ['read', 'write', 'delete', 'manage_users'],
  editor: ['read', 'write'],
  viewer: ['read'],
};

function hasPermission(user: User, action: string): boolean {
  return user.roles.some(role => 
    permissions[role]?.includes(action)
  );
}

// Attribute-Based Access Control (ABAC)
interface Policy {
  effect: 'allow' | 'deny';
  actions: string[];
  resources: string[];
  conditions?: Condition[];
}

class ABACAuthorizer {
  async authorize(request: AuthzRequest): Promise<boolean> {
    const policies = await this.getPolicies(request.principal);
    
    for (const policy of policies) {
      if (this.matchesPolicy(policy, request)) {
        if (policy.effect === 'deny') return false;
        if (this.evaluateConditions(policy.conditions, request)) {
          return policy.effect === 'allow';
        }
      }
    }
    
    return false; // Deny by default
  }
}

// Row-Level Security (RLS)
-- PostgreSQL RLS Policies
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY orders_tenant_isolation ON orders
  USING (tenant_id = current_setting('app.tenant_id')::uuid);

CREATE POLICY orders_owner_access ON orders
  FOR ALL
  USING (user_id = current_setting('app.user_id')::uuid);

-- Usage: set context before queries
SET app.tenant_id = 'tenant-123';
SET app.user_id = 'user-456';
SELECT * FROM orders; -- Only sees own orders

// Middleware Authorization
const authorize = (...requiredRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRoles = req.user.roles;
    
    const hasRole = requiredRoles.some(role => 
      userRoles.includes(role)
    );
    
    if (!hasRole) {
      throw new ForbiddenError('Insufficient permissions');
    }
    
    next();
  };
};

// Usage
app.delete('/users/:id', 
  authenticate,
  authorize('admin'),
  deleteUserHandler
);`;

export default function Slide133({ isActive }: { isActive: boolean }) {
  const [authFlow, setAuthFlow] = useState(0);
  const [accessLevel, setAccessLevel] = useState<'admin' | 'editor' | 'viewer'>('viewer');

  const authSteps = [
    { step: 'Login Request', icon: Key },
    { step: 'Validate Credentials', icon: Lock },
    { step: 'Generate JWT', icon: Shield },
    { step: 'Return Token', icon: CheckCircle },
  ];

  const permissions = {
    admin: { read: true, write: true, delete: true, manage: true },
    editor: { read: true, write: true, delete: false, manage: false },
    viewer: { read: true, write: false, delete: false, manage: false },
  };

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setAuthFlow(prev => (prev + 1) % (authSteps.length + 1));
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive, authSteps.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="JWT, OAuth, RBAC & Row-Level Security">
        Authentication & Authorization
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Authentication */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Key className="w-4 h-4 text-yellow-400" />
            Authentication (Who are you?)
          </h4>
          <CodeBlock code={authenticationCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Authorization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            Authorization (What can you do?)
          </h4>
          <CodeBlock code={authorizationCode} language="typescript" showLineNumbers={false} />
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
          <div className="grid grid-cols-2 gap-8">
            {/* Auth Flow */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-yellow-400" />
                JWT Authentication Flow
              </h5>

              <div className="flex items-center justify-between">
                {authSteps.map((step, i) => {
                  const Icon = step.icon;
                  const isActive = authFlow > i;
                  const isCurrent = authFlow === i;

                  return (
                    <div key={step.step} className="flex items-center">
                      <motion.div
                        className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                          isActive
                            ? 'bg-green-500/20 border-green-500'
                            : isCurrent
                            ? 'bg-yellow-500/20 border-yellow-500'
                            : 'bg-white/5 border-white/20'
                        }`}
                        animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 0.5, repeat: isCurrent ? Infinity : 0 }}
                      >
                        <Icon className={`w-5 h-5 ${
                          isActive ? 'text-green-400' : isCurrent ? 'text-yellow-400' : 'text-white/40'
                        }`} />
                      </motion.div>
                      {i < authSteps.length - 1 && (
                        <motion.div
                          className="w-8 h-0.5 mx-1"
                          style={{
                            backgroundColor: isActive ? '#10b981' : 'rgba(255,255,255,0.1)',
                          }}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: isActive ? 1 : 0.3 }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-4 mt-3">
                {authSteps.map((step, i) => (
                  <div
                    key={step.step}
                    className={`text-[9px] text-center ${
                      authFlow > i ? 'text-green-400' : authFlow === i ? 'text-yellow-400' : 'text-white/40'
                    }`}
                  >
                    {step.step}
                  </div>
                ))}
              </div>

              {/* JWT Structure */}
              <div className="mt-4 p-3 rounded-lg bg-black/30 font-mono text-[10px]">
                <div className="text-red-400">eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9</div>
                <div className="text-purple-400">.eyJ1c2VySWQiOiIxMjMiLCJyb2xlcyI6WyJhZG1pbiJdfQ</div>
                <div className="text-blue-400">.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c</div>
                <div className="flex gap-4 mt-2 text-[8px] text-white/50">
                  <span className="text-red-400">Header</span>
                  <span className="text-purple-400">Payload</span>
                  <span className="text-blue-400">Signature</span>
                </div>
              </div>
            </div>

            {/* RBAC Demo */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-400" />
                Role-Based Access Control
              </h5>

              {/* Role selector */}
              <div className="flex gap-2 mb-4">
                {(['viewer', 'editor', 'admin'] as const).map(role => (
                  <button
                    key={role}
                    onClick={() => setAccessLevel(role)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                      accessLevel === role
                        ? 'bg-primary-500 text-white'
                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                ))}
              </div>

              {/* Permissions grid */}
              <div className="grid grid-cols-4 gap-2">
                {Object.entries(permissions[accessLevel]).map(([perm, allowed]) => (
                  <motion.div
                    key={`${perm}-${allowed}`}
                    className={`p-3 rounded-lg text-center border ${
                      allowed
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                    }`}
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                  >
                    {allowed ? (
                      <CheckCircle className="w-5 h-5 mx-auto text-green-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 mx-auto text-red-400" />
                    )}
                    <div className="text-[10px] mt-1 capitalize">{perm}</div>
                  </motion.div>
                ))}
              </div>

              {/* Security tips */}
              <div className="mt-4 space-y-1">
                {[
                  'Use short-lived access tokens (15min)',
                  'Store refresh tokens securely (httpOnly cookie)',
                  'Implement token revocation',
                  'Apply principle of least privilege',
                ].map((tip, i) => (
                  <motion.div
                    key={tip}
                    className="flex items-center gap-2 text-[10px] text-white/60"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <Eye className="w-3 h-3 text-yellow-400 flex-shrink-0" />
                    {tip}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
