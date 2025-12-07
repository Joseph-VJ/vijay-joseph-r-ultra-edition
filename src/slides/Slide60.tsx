import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Zap, Box, GitBranch, Settings, Package } from 'lucide-react';

const monorepoStructureCode = `// Monorepo Structure
my-monorepo/
├── package.json              # Root workspace config
├── pnpm-workspace.yaml       # pnpm workspace definition
├── turbo.json               # Turborepo config
├── packages/
│   ├── ui/                  # Shared UI components
│   │   ├── package.json
│   │   └── src/
│   ├── utils/               # Shared utilities
│   │   ├── package.json
│   │   └── src/
│   └── config/              # Shared configs
│       └── eslint/
├── apps/
│   ├── web/                 # Next.js app
│   │   └── package.json
│   ├── mobile/              # React Native
│   │   └── package.json
│   └── api/                 # Node.js backend
│       └── package.json
└── tooling/
    ├── typescript/
    └── eslint/`;

const turborepoCode = `// turbo.json - Turborepo Configuration
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "test": {
      "dependsOn": ["build"],
      "inputs": ["src/**", "test/**"]
    },
    "lint": {
      "outputs": []
    },
    "dev": {
      "cache": false,
      "persistent": true
    }
  }
}

// Commands
$ turbo run build        # Cached parallel builds
$ turbo run test --filter=@my/web  # Filter by package
$ turbo run dev --parallel`;

const nxCode = `// nx.json - Nx Configuration
{
  "targetDefaults": {
    "build": {
      "dependsOn": ["^build"],
      "cache": true
    },
    "test": {
      "cache": true
    }
  },
  "namedInputs": {
    "default": ["{projectRoot}/**/*"],
    "production": ["default", "!{projectRoot}/test/**"]
  }
}

// Commands
$ nx build my-app           # Build single project
$ nx run-many -t build      # Build all
$ nx affected -t test       # Test only changed
$ nx graph                  # Visualize deps

// Nx Cloud - Remote Caching
$ npx nx connect-to-nx-cloud
# Share build cache across team & CI`;

const workspacesCode = `// pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'apps/*'
  - 'tooling/*'

// Root package.json
{
  "name": "my-monorepo",
  "private": true,
  "workspaces": ["packages/*", "apps/*"],
  "scripts": {
    "build": "turbo run build",
    "dev": "turbo run dev --parallel",
    "lint": "turbo run lint"
  },
  "devDependencies": {
    "turbo": "^2.0.0"
  }
}

// Internal package references
// apps/web/package.json
{
  "dependencies": {
    "@my/ui": "workspace:*",
    "@my/utils": "workspace:*"
  }
}`;

const tools = [
  { name: 'Turborepo', by: 'Vercel', focus: 'Speed & Caching', color: '#f43f5e' },
  { name: 'Nx', by: 'Nrwl', focus: 'Enterprise', color: '#143055' },
  { name: 'Lerna', by: 'Nx team', focus: 'Publishing', color: '#9333ea' },
  { name: 'Rush', by: 'Microsoft', focus: 'Large scale', color: '#0078d4' },
];

export default function Slide60({ isActive }: { isActive: boolean }) {
  const [buildProgress, setBuildProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!isActive) return;

    const packages = ['@my/config', '@my/utils', '@my/ui', '@my/web', '@my/api'];
    setBuildProgress({});

    let index = 0;
    const interval = setInterval(() => {
      if (index < packages.length) {
        setBuildProgress(prev => ({
          ...prev,
          [packages[index]]: 100,
        }));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Turborepo, Nx & Workspaces"
      >
        Monorepo Architecture
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Structure */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyber-violet-400" />
            Monorepo Structure
          </h4>
          <CodeBlock 
            code={monorepoStructureCode} 
            language="text" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Turborepo */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-rose-400" />
            Turborepo
          </h4>
          <CodeBlock 
            code={turborepoCode} 
            language="json" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {/* Nx */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-cyan-400" />
            Nx
          </h4>
          <CodeBlock 
            code={nxCode} 
            language="json" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Workspaces */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-matrix-green-400" />
            Workspaces Setup
          </h4>
          <CodeBlock 
            code={workspacesCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Build visualization & tools */}
      <motion.div
        className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-neon-pink-400" />
            Parallel Build Pipeline
          </h4>

          <div className="space-y-2">
            {['@my/config', '@my/utils', '@my/ui', '@my/web', '@my/api'].map((pkg, i) => (
              <div key={pkg} className="flex items-center gap-3">
                <code className="text-xs font-mono text-white/60 w-24 truncate">
                  {pkg}
                </code>
                <div className="flex-1 h-4 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: buildProgress[pkg] ? '#10b981' : '#374151',
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: buildProgress[pkg] ? '100%' : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <span className="text-xs w-16 text-right">
                  {buildProgress[pkg] ? (
                    <span className="text-matrix-green-400">✓ cached</span>
                  ) : (
                    <span className="text-white/30">waiting</span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Settings className="w-4 h-4 text-matrix-green-400" />
            Monorepo Tools
          </h4>

          <div className="grid grid-cols-2 gap-3">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                className="p-3 rounded-lg border bg-white/5"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="font-semibold" style={{ color: tool.color }}>
                  {tool.name}
                </div>
                <div className="text-xs text-white/40">by {tool.by}</div>
                <div className="text-xs text-white/60 mt-1">{tool.focus}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
