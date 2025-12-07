import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Shield, Users, Lock, Key, CheckCircle, XCircle, Database, FileCode } from 'lucide-react';

const rbacCode = `// Role-Based Access Control (RBAC)

interface User {
  id: string;
  email: string;
  roles: Role[];
}

type Role = 'admin' | 'editor' | 'viewer' | 'guest';

type Permission = 
  | 'users:read' | 'users:write' | 'users:delete'
  | 'posts:read' | 'posts:write' | 'posts:delete'
  | 'settings:read' | 'settings:write';

// Role to permissions mapping
const rolePermissions: Record<Role, Permission[]> = {
  admin: [
    'users:read', 'users:write', 'users:delete',
    'posts:read', 'posts:write', 'posts:delete',
    'settings:read', 'settings:write',
  ],
  editor: [
    'users:read',
    'posts:read', 'posts:write',
    'settings:read',
  ],
  viewer: ['users:read', 'posts:read'],
  guest: ['posts:read'],
};

// Check permission helper
function hasPermission(user: User, permission: Permission): boolean {
  return user.roles.some(role => 
    rolePermissions[role]?.includes(permission)
  );
}

// Express middleware
function requirePermission(permission: Permission) {
  return (req, res, next) => {
    if (!hasPermission(req.user, permission)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}

// Usage
app.delete('/api/users/:id', 
  authenticate,
  requirePermission('users:delete'),
  deleteUserHandler
);`;

const abacCode = `// Attribute-Based Access Control (ABAC)

import { Ability, AbilityBuilder, defineAbility } from '@casl/ability';

// Define abilities based on user attributes
function defineAbilityFor(user: User) {
  return defineAbility((can, cannot) => {
    // Admin can do everything
    if (user.role === 'admin') {
      can('manage', 'all');
      return;
    }
    
    // Users can read their own profile
    can('read', 'User', { id: user.id });
    can('update', 'User', { id: user.id });
    
    // Users can manage their own posts
    can('read', 'Post');
    can('create', 'Post');
    can('update', 'Post', { authorId: user.id });
    can('delete', 'Post', { authorId: user.id });
    
    // Editors can edit any post
    if (user.role === 'editor') {
      can('update', 'Post');
    }
    
    // Department-based access
    can('read', 'Document', { departmentId: user.departmentId });
    
    // Time-based access (business hours only)
    const hour = new Date().getHours();
    if (hour < 9 || hour > 17) {
      cannot('access', 'SensitiveData');
    }
    
    // Location-based restrictions
    if (!user.isInOffice) {
      cannot('export', 'CustomerData');
    }
  });
}

// Usage in component (React + CASL)
import { Can } from '@casl/react';

<Can I="update" this={post}>
  <EditButton onClick={() => editPost(post.id)} />
</Can>

// API check
if (ability.can('delete', post)) {
  await deletePost(post.id);
}`;

interface AccessCheck {
  resource: string;
  action: string;
  role: string;
  allowed: boolean;
}

export default function Slide158({ isActive }: { isActive: boolean }) {
  const [accessChecks, setAccessChecks] = useState<AccessCheck[]>([]);
  const [currentCheck, setCurrentCheck] = useState(0);

  const checks: AccessCheck[] = [
    { resource: 'Users', action: 'Read', role: 'Admin', allowed: true },
    { resource: 'Users', action: 'Delete', role: 'Editor', allowed: false },
    { resource: 'Posts', action: 'Write', role: 'Editor', allowed: true },
    { resource: 'Settings', action: 'Write', role: 'Viewer', allowed: false },
    { resource: 'Posts', action: 'Read', role: 'Guest', allowed: true },
  ];

  useEffect(() => {
    if (!isActive) {
      setAccessChecks([]);
      setCurrentCheck(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentCheck(prev => {
        if (prev < checks.length) {
          setAccessChecks(ac => [...ac, checks[prev]]);
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 500);

    return () => clearInterval(interval);
  }, [isActive]);

  const roles = ['Admin', 'Editor', 'Viewer', 'Guest'];
  const resources = ['Users', 'Posts', 'Settings'];

  return (
    <SlideLayout>
      <SlideTitle subtitle="RBAC, ABAC, and Permission Systems">
        Authorization Patterns
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* RBAC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-400" />
            Role-Based Access Control (RBAC)
          </h4>
          <CodeBlock code={rbacCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* ABAC */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-violet-400" />
            Attribute-Based Access Control (ABAC)
          </h4>
          <CodeBlock code={abacCode} language="typescript" showLineNumbers={false} />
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
            {/* Permission Matrix */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Key className="w-4 h-4 text-matrix-400" />
                RBAC Permission Matrix
              </h5>

              <div className="overflow-auto">
                <table className="w-full text-[9px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left p-1">Role</th>
                      {resources.map(r => (
                        <th key={r} className="p-1 text-center">{r}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {roles.map(role => (
                      <tr key={role} className="border-b border-white/5">
                        <td className="p-1 font-semibold text-white/70">{role}</td>
                        {resources.map(resource => {
                          const canRead = role === 'Admin' || role === 'Editor' || 
                            (role === 'Viewer' && resource !== 'Settings') ||
                            (role === 'Guest' && resource === 'Posts');
                          const canWrite = role === 'Admin' || 
                            (role === 'Editor' && resource === 'Posts');
                          
                          return (
                            <td key={resource} className="p-1 text-center">
                              <div className="flex justify-center gap-1">
                                <span className={canRead ? 'text-green-400' : 'text-red-400/50'}>
                                  R
                                </span>
                                <span className={canWrite ? 'text-blue-400' : 'text-red-400/50'}>
                                  W
                                </span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Live Access Checks */}
              <div className="mt-3 space-y-1">
                {accessChecks.map((check, i) => (
                  <motion.div
                    key={i}
                    className={`p-1.5 rounded flex items-center justify-between ${
                      check.allowed ? 'bg-green-500/10' : 'bg-red-500/10'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <span className="text-[9px] text-white/60">
                      {check.role} → {check.action} {check.resource}
                    </span>
                    {check.allowed ? (
                      <CheckCircle className="w-3 h-3 text-green-400" />
                    ) : (
                      <XCircle className="w-3 h-3 text-red-400" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* RBAC vs ABAC */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Database className="w-4 h-4 text-orange-400" />
                RBAC vs ABAC Comparison
              </h5>

              <div className="grid grid-cols-2 gap-2">
                <div className="p-2 rounded bg-blue-500/10 border border-blue-500/30">
                  <div className="text-[10px] font-semibold text-blue-400 mb-2">RBAC</div>
                  <div className="space-y-1 text-[9px] text-white/60">
                    <div>✓ Simple to implement</div>
                    <div>✓ Easy to understand</div>
                    <div>✓ Role-based decisions</div>
                    <div className="text-orange-400">✗ Role explosion</div>
                    <div className="text-orange-400">✗ Static permissions</div>
                  </div>
                </div>

                <div className="p-2 rounded bg-violet-500/10 border border-violet-500/30">
                  <div className="text-[10px] font-semibold text-violet-400 mb-2">ABAC</div>
                  <div className="space-y-1 text-[9px] text-white/60">
                    <div>✓ Fine-grained control</div>
                    <div>✓ Dynamic policies</div>
                    <div>✓ Context-aware</div>
                    <div className="text-orange-400">✗ Complex setup</div>
                    <div className="text-orange-400">✗ Harder to audit</div>
                  </div>
                </div>
              </div>

              {/* ABAC Attributes */}
              <div className="mt-3 p-2 rounded bg-white/5">
                <div className="text-[10px] font-semibold text-white/70 mb-2">ABAC Attributes</div>
                <div className="grid grid-cols-2 gap-1 text-[9px]">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3 text-blue-400" />
                    <span className="text-white/50">User: role, dept, location</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileCode className="w-3 h-3 text-green-400" />
                    <span className="text-white/50">Resource: owner, type</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Lock className="w-3 h-3 text-violet-400" />
                    <span className="text-white/50">Action: read, write, delete</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Shield className="w-3 h-3 text-orange-400" />
                    <span className="text-white/50">Context: time, IP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Authorization Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Principle of Least Privilege', desc: 'Grant minimum required access' },
                  { text: 'Deny by Default', desc: 'Explicit allow, implicit deny' },
                  { text: 'Centralized Policies', desc: 'Single source of truth' },
                  { text: 'Audit Everything', desc: 'Log all access decisions' },
                  { text: 'Regular Reviews', desc: 'Periodic permission audits' },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className="p-2 rounded bg-white/5"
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
                className="mt-3 p-2 rounded bg-gradient-to-r from-blue-500/10 to-violet-500/10 border border-blue-500/30 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-blue-400 font-semibold">
                  💡 Pro Tip: Use RBAC + ABAC hybrid for best results
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
