import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Package, Zap, Lock, Globe, Layers, ArrowRight } from 'lucide-react';

const packageManagersCode = `// Package Manager Comparison

// npm (Node Package Manager)
$ npm install express
$ npm run build
$ npm publish

// yarn (Facebook)
$ yarn add express
$ yarn build
$ yarn publish

// pnpm (Performant npm)
$ pnpm add express
$ pnpm build
$ pnpm publish

// bun
$ bun add express
$ bun run build
$ bun publish`;

const pnpmCode = `// pnpm - Content-Addressable Storage
// Saves disk space with hard links

node_modules/
├── .pnpm/                    # Content-addressed store
│   ├── express@4.18.2/
│   │   └── node_modules/
│   │       └── express/      # Actual package
│   └── lodash@4.17.21/
│       └── node_modules/
│           └── lodash/
├── express -> .pnpm/express@4.18.2/...  # Symlink
└── lodash -> .pnpm/lodash@4.17.21/...   # Symlink

# Benefits:
# - 50%+ disk space savings
# - Faster installs (cached globally)
# - Strict mode prevents phantom deps
# - Works with monorepos (workspaces)`;

const lockfilesCode = `// Lock Files - Reproducible Builds

// npm: package-lock.json
{
  "name": "my-app",
  "lockfileVersion": 3,
  "packages": {
    "node_modules/express": {
      "version": "4.18.2",
      "resolved": "https://registry.npmjs.org/express/-/express-4.18.2.tgz",
      "integrity": "sha512-...",
      "dependencies": { ... }
    }
  }
}

// yarn: yarn.lock
express@^4.18.0:
  version "4.18.2"
  resolved "https://registry.yarnpkg.com/..."
  integrity sha512-...

// pnpm: pnpm-lock.yaml
lockfileVersion: '6.0'
packages:
  /express@4.18.2:
    resolution: {integrity: sha512-...}`;

const packageManagers = [
  { name: 'npm', speed: 1, diskUsage: 100, strictness: 'Low', color: '#cb3837' },
  { name: 'yarn', speed: 1.5, diskUsage: 100, strictness: 'Medium', color: '#2c8ebb' },
  { name: 'pnpm', speed: 2, diskUsage: 40, strictness: 'High', color: '#f69220' },
  { name: 'bun', speed: 25, diskUsage: 50, strictness: 'Medium', color: '#fbf0df' },
];

export default function Slide59({ isActive }: { isActive: boolean }) {
  const [animateMetrics, setAnimateMetrics] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    
    const timer = setTimeout(() => setAnimateMetrics(true), 500);
    return () => clearTimeout(timer);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="npm vs yarn vs pnpm vs bun"
      >
        Package Managers Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Commands comparison */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-cyber-violet-400" />
            Commands
          </h4>
          <CodeBlock 
            code={packageManagersCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* pnpm structure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            pnpm Structure
          </h4>
          <CodeBlock 
            code={pnpmCode} 
            language="text" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Lock files */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Lock className="w-4 h-4 text-matrix-green-400" />
            Lock Files
          </h4>
          <CodeBlock 
            code={lockfilesCode} 
            language="javascript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Performance comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Performance Comparison
          </h4>

          <div className="grid grid-cols-4 gap-4">
            {packageManagers.map((pm, i) => (
              <motion.div
                key={pm.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div 
                  className="text-2xl font-bold mb-2"
                  style={{ color: pm.color }}
                >
                  {pm.name}
                </div>

                {/* Speed bar */}
                <div className="mb-2">
                  <div className="text-xs text-white/50 mb-1">Speed</div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: pm.color }}
                      initial={{ width: 0 }}
                      animate={{ width: animateMetrics ? `${(pm.speed / 25) * 100}%` : 0 }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                    />
                  </div>
                  <div className="text-xs text-white/60 mt-1">{pm.speed}x</div>
                </div>

                {/* Disk usage */}
                <div className="mb-2">
                  <div className="text-xs text-white/50 mb-1">Disk Usage</div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ 
                        backgroundColor: pm.diskUsage < 60 ? '#10b981' : '#f59e0b'
                      }}
                      initial={{ width: 0 }}
                      animate={{ width: animateMetrics ? `${pm.diskUsage}%` : 0 }}
                      transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }}
                    />
                  </div>
                  <div className="text-xs text-white/60 mt-1">{pm.diskUsage}%</div>
                </div>

                {/* Strictness */}
                <div className="text-xs">
                  <span className="text-white/50">Strictness: </span>
                  <span className={
                    pm.strictness === 'High' ? 'text-matrix-green-400' :
                    pm.strictness === 'Medium' ? 'text-amber-400' : 'text-red-400'
                  }>
                    {pm.strictness}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Recommendations */}
      <motion.div
        className="mt-4 grid grid-cols-4 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[
          { pm: 'npm', use: 'Default, CI/CD', icon: Globe },
          { pm: 'yarn', use: 'Workspaces', icon: Package },
          { pm: 'pnpm', use: 'Monorepos', icon: Layers },
          { pm: 'bun', use: 'Speed first', icon: Zap },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <GlassCard key={item.pm} className="p-3 text-center">
              <Icon className="w-5 h-5 mx-auto mb-1 text-white/60" />
              <div className="text-sm font-semibold">{item.pm}</div>
              <div className="text-xs text-white/50">{item.use}</div>
            </GlassCard>
          );
        })}
      </motion.div>
    </SlideLayout>
  );
}
