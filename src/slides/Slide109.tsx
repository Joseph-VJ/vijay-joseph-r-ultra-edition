import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Rocket, GitBranch, Globe, CheckCircle, Clock, ArrowRight } from 'lucide-react';

const vercelConfigCode = `// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "pnpm build",
  "outputDirectory": ".next",
  "installCommand": "pnpm install",
  
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "Access-Control-Allow-Origin", "value": "*" },
        { "key": "Cache-Control", "value": "no-store" }
      ]
    },
    {
      "source": "/(.*)\\\\.(.*)$",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ],
  
  "rewrites": [
    { "source": "/api/v1/:path*", "destination": "https://api.example.com/:path*" }
  ],
  
  "redirects": [
    { "source": "/old-page", "destination": "/new-page", "permanent": true }
  ],
  
  "regions": ["iad1", "sfo1", "cdg1"],
  
  "crons": [
    {
      "path": "/api/cron/cleanup",
      "schedule": "0 0 * * *"
    }
  ]
}`;

const netlifyConfigCode = `# netlify.toml
[build]
  command = "pnpm build"
  publish = "dist"
  functions = "netlify/functions"

[build.environment]
  NODE_VERSION = "20"
  NPM_FLAGS = "--prefix=/dev/null"

# Production context
[context.production]
  command = "pnpm build:production"
  environment = { NODE_ENV = "production" }

# Preview/branch deploys
[context.deploy-preview]
  command = "pnpm build:preview"

[context.branch-deploy]
  command = "pnpm build:staging"

# Headers
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-XSS-Protection = "1; mode=block"
    Content-Security-Policy = "default-src 'self'"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

# Redirects
[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Edge Functions
[[edge_functions]]
  function = "geolocation"
  path = "/api/geo"

# Plugins
[[plugins]]
  package = "@netlify/plugin-lighthouse"`;

const cloudflareWorkersCode = `// Cloudflare Workers
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // Handle static assets from R2
    if (url.pathname.startsWith('/assets/')) {
      const key = url.pathname.slice(8);
      const object = await env.BUCKET.get(key);
      
      if (!object) {
        return new Response('Not Found', { status: 404 });
      }
      
      return new Response(object.body, {
        headers: {
          'Content-Type': object.httpMetadata?.contentType || 'application/octet-stream',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }
    
    // API routes with D1 database
    if (url.pathname.startsWith('/api/')) {
      return handleAPI(request, env);
    }
    
    // Serve from KV for SSR pages
    const cached = await env.KV.get(url.pathname, 'text');
    if (cached) {
      return new Response(cached, {
        headers: { 'Content-Type': 'text/html' },
      });
    }
    
    // Fallback to origin
    return fetch(request);
  },
};

// wrangler.toml
// name = "my-app"
// main = "src/worker.ts"
// compatibility_date = "2024-01-01"
// 
// [[kv_namespaces]]
// binding = "KV"
// id = "abc123"
// 
// [[r2_buckets]]
// binding = "BUCKET"
// bucket_name = "assets"
// 
// [[d1_databases]]
// binding = "DB"
// database_id = "def456"`;

export default function Slide109({ isActive }: { isActive: boolean }) {
  const [deployStep, setDeployStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setDeployStep(0);
      return;
    }

    const interval = setInterval(() => {
      setDeployStep(prev => (prev + 1) % 5);
    }, 1200);

    return () => clearInterval(interval);
  }, [isActive]);

  const platforms = [
    { name: 'Vercel', color: '#000', features: ['Next.js native', 'Edge Functions', 'Analytics', 'Cron Jobs'] },
    { name: 'Netlify', color: '#00C7B7', features: ['Build Plugins', 'Edge Functions', 'Forms', 'Identity'] },
    { name: 'Cloudflare', color: '#F38020', features: ['Workers', 'D1 Database', 'R2 Storage', 'KV Store'] },
  ];

  const deploySteps = [
    { name: 'Push', icon: GitBranch },
    { name: 'Build', icon: Clock },
    { name: 'Test', icon: CheckCircle },
    { name: 'Deploy', icon: Rocket },
    { name: 'Live', icon: Globe },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Edge-First Deployment Platforms"
      >
        Vercel, Netlify & Cloudflare
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Vercel */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="w-4 h-4 rounded-full bg-white" />
            Vercel Configuration
          </h4>
          <CodeBlock 
            code={vercelConfigCode} 
            language="json" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Netlify */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="w-4 h-4 rounded-full" style={{ backgroundColor: '#00C7B7' }} />
            Netlify Configuration
          </h4>
          <CodeBlock 
            code={netlifyConfigCode} 
            language="toml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Cloudflare */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="w-4 h-4 rounded-full" style={{ backgroundColor: '#F38020' }} />
            Cloudflare Workers
          </h4>
          <CodeBlock 
            code={cloudflareWorkersCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Deployment Flow & Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Deployment flow */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-neon-pink-400" />
                Git-Triggered Deploy Flow
              </h4>

              <div className="flex items-center justify-between">
                {deploySteps.map((step, i) => {
                  const Icon = step.icon;
                  const isComplete = i < deployStep;
                  const isCurrent = i === deployStep;
                  
                  return (
                    <div key={step.name} className="flex-1 relative">
                      <div className="flex flex-col items-center">
                        <motion.div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                            isComplete ? 'bg-matrix-green-500/30 border-2 border-matrix-green-400' :
                            isCurrent ? 'bg-primary-500/30 border-2 border-primary-400' :
                            'bg-white/5 border-2 border-white/20'
                          }`}
                          animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 0.5, repeat: isCurrent ? Infinity : 0 }}
                        >
                          <Icon className={`w-5 h-5 ${
                            isComplete ? 'text-matrix-green-400' :
                            isCurrent ? 'text-primary-400' :
                            'text-white/40'
                          }`} />
                        </motion.div>
                        <span className={`mt-2 text-xs font-semibold ${
                          isComplete ? 'text-matrix-green-400' :
                          isCurrent ? 'text-primary-400' :
                          'text-white/40'
                        }`}>
                          {step.name}
                        </span>
                      </div>

                      {i < deploySteps.length - 1 && (
                        <div className="absolute top-6 left-1/2 w-full flex items-center justify-center">
                          <motion.div
                            className={`h-0.5 flex-1 ${isComplete ? 'bg-matrix-green-400' : 'bg-white/10'}`}
                          />
                          <ArrowRight className={`w-3 h-3 ${isComplete ? 'text-matrix-green-400' : 'text-white/20'}`} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 p-3 bg-matrix-green-500/10 rounded-lg border border-matrix-green-500/30">
                <div className="text-xs text-matrix-green-400">
                  ⚡ Preview deploys for every PR • Production on merge to main
                </div>
              </div>
            </div>

            {/* Platform comparison */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-400" />
                Platform Comparison
              </h4>

              <div className="space-y-3">
                {platforms.map((platform, i) => (
                  <motion.div
                    key={platform.name}
                    className="flex items-center gap-4 p-3 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: platform.color }}
                    >
                      {platform.name[0]}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{platform.name}</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {platform.features.map(feat => (
                          <span 
                            key={feat}
                            className="text-[10px] px-1.5 py-0.5 rounded"
                            style={{ 
                              backgroundColor: `${platform.color}20`,
                              color: platform.color === '#000' ? '#666' : platform.color
                            }}
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Key features */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Edge SSR', desc: '<50ms TTFB' },
              { label: 'Preview URLs', desc: 'Per branch' },
              { label: 'Rollbacks', desc: 'Instant' },
              { label: 'Analytics', desc: 'Built-in' },
              { label: 'Split Tests', desc: 'A/B testing' },
              { label: 'DDoS Protect', desc: 'Included' },
            ].map((feat, i) => (
              <motion.div
                key={feat.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-primary-400">{feat.label}</div>
                <div className="text-[10px] text-white/50">{feat.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
