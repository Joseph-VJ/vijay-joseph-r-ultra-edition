import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Globe, Database, Server, Cloud, Clock } from 'lucide-react';

const edgeFunctionsCode = `// Vercel Edge Functions
// next.config.js
export const config = {
  runtime: 'edge', // Enable edge runtime
};

// app/api/geo/route.ts
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const { geo } = request;
  
  return NextResponse.json({
    country: geo?.country || 'US',
    city: geo?.city || 'Unknown',
    region: geo?.region || 'Unknown',
    latitude: geo?.latitude,
    longitude: geo?.longitude,
  });
}

// Edge middleware for A/B testing
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  // A/B test bucket assignment
  const bucket = request.cookies.get('ab-bucket');
  if (!bucket) {
    const newBucket = Math.random() < 0.5 ? 'control' : 'variant';
    response.cookies.set('ab-bucket', newBucket, {
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });
  }
  
  // Geo-based content
  const country = request.geo?.country || 'US';
  response.headers.set('x-user-country', country);
  
  // Bot detection
  const isBot = /bot|crawler|spider/i.test(
    request.headers.get('user-agent') || ''
  );
  if (isBot) {
    response.headers.set('x-is-bot', 'true');
  }
  
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|favicon.ico).*)'],
};`;

const cloudflareWorkersCode = `// Cloudflare Workers - Edge Computing

// Smart routing based on latency
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  
  // Get user's closest region
  const cf = request.cf as {
    colo: string;
    country: string;
    city: string;
    asn: number;
  };
  
  // Route to nearest origin
  const origins = {
    'US': 'https://us.api.example.com',
    'EU': 'https://eu.api.example.com',
    'ASIA': 'https://asia.api.example.com',
  };
  
  const region = getRegion(cf.country);
  const origin = origins[region] || origins['US'];
  
  // Cache at edge
  const cacheKey = new Request(url.toString(), request);
  const cache = caches.default;
  
  let response = await cache.match(cacheKey);
  if (!response) {
    response = await fetch(origin + url.pathname, {
      cf: {
        cacheTtl: 3600,
        cacheEverything: true,
      },
    });
    
    // Clone and cache
    response = new Response(response.body, response);
    response.headers.set('X-Edge-Cache', 'MISS');
    response.headers.set('X-Edge-Location', cf.colo);
    
    event.waitUntil(cache.put(cacheKey, response.clone()));
  } else {
    response.headers.set('X-Edge-Cache', 'HIT');
  }
  
  return response;
}

// Edge-side personalization
async function personalize(request: Request): Promise<Response> {
  const html = await fetch('https://origin/page.html');
  const rewriter = new HTMLRewriter()
    .on('h1.greeting', {
      element(el) {
        const country = request.cf?.country || 'World';
        el.setInnerContent(\`Hello, visitor from \${country}!\`);
      },
    })
    .on('[data-ab-test]', {
      element(el) {
        const bucket = request.headers.get('x-ab-bucket');
        if (bucket === 'variant') {
          el.setAttribute('class', 'variant-style');
        }
      },
    });
  
  return rewriter.transform(html);
}`;

const edgeDbCode = `// Edge Databases & State

// 1. Cloudflare D1 (SQLite at edge)
export default {
  async fetch(request: Request, env: Env) {
    const { results } = await env.DB.prepare(
      'SELECT * FROM products WHERE category = ?'
    )
    .bind('electronics')
    .all();
    
    return Response.json(results);
  },
};

// 2. Turso (libSQL - distributed SQLite)
import { createClient } from '@libsql/client';

const db = createClient({
  url: process.env.TURSO_URL,
  authToken: process.env.TURSO_TOKEN,
});

const result = await db.execute({
  sql: 'SELECT * FROM users WHERE id = ?',
  args: [userId],
});

// 3. Cloudflare KV (Key-Value)
const value = await env.KV.get('user:123', { type: 'json' });
await env.KV.put('user:123', JSON.stringify(userData), {
  expirationTtl: 3600,
});

// 4. Durable Objects (Stateful edge)
export class Counter {
  state: DurableObjectState;
  
  constructor(state: DurableObjectState) {
    this.state = state;
  }
  
  async fetch(request: Request) {
    let count = await this.state.storage.get('count') || 0;
    count++;
    await this.state.storage.put('count', count);
    return new Response(JSON.stringify({ count }));
  }
}

// 5. Upstash Redis (Serverless Redis)
import { Redis } from '@upstash/redis';

const redis = Redis.fromEnv();
await redis.set('session:abc', sessionData, { ex: 3600 });
const session = await redis.get('session:abc');`;

export default function Slide118({ isActive }: { isActive: boolean }) {
  const [latencies, setLatencies] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!isActive) {
      setLatencies({});
      return;
    }

    const regions = ['US-East', 'US-West', 'EU-West', 'EU-Central', 'Asia-Pacific'];
    
    const interval = setInterval(() => {
      const newLatencies: Record<string, number> = {};
      regions.forEach(region => {
        newLatencies[region] = 5 + Math.random() * 30;
      });
      setLatencies(newLatencies);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const edgeLocations = [
    { name: 'US-East', x: 180, y: 80, latency: latencies['US-East'] || 15 },
    { name: 'US-West', x: 80, y: 90, latency: latencies['US-West'] || 12 },
    { name: 'EU-West', x: 300, y: 60, latency: latencies['EU-West'] || 8 },
    { name: 'EU-Central', x: 340, y: 70, latency: latencies['EU-Central'] || 18 },
    { name: 'Asia-Pacific', x: 460, y: 100, latency: latencies['Asia-Pacific'] || 25 },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Vercel Edge, Cloudflare Workers & Edge Databases"
      >
        Edge Computing
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Edge Functions */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            Vercel Edge Functions
          </h4>
          <CodeBlock 
            code={edgeFunctionsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Cloudflare Workers */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-orange-400" />
            Cloudflare Workers
          </h4>
          <CodeBlock 
            code={cloudflareWorkersCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Edge Databases */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            Edge Databases
          </h4>
          <CodeBlock 
            code={edgeDbCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Edge Network Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-neon-pink-400" />
            Global Edge Network
          </h4>

          <div className="grid grid-cols-2 gap-6">
            {/* World map with edge locations */}
            <div>
              <svg width="100%" height="180" viewBox="0 0 550 180">
                {/* Simple world outline */}
                <ellipse cx="275" cy="90" rx="260" ry="80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                
                {/* Connection lines */}
                {edgeLocations.map((loc, i) => (
                  <motion.line
                    key={`line-${loc.name}`}
                    x1="275"
                    y1="90"
                    x2={loc.x}
                    y2={loc.y}
                    stroke="rgba(139, 92, 246, 0.3)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  />
                ))}

                {/* Central origin */}
                <motion.circle
                  cx="275"
                  cy="90"
                  r="8"
                  fill="rgba(236, 72, 153, 0.3)"
                  stroke="#ec4899"
                  strokeWidth="2"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <text x="275" y="115" textAnchor="middle" className="fill-neon-pink-400 text-[9px]">Origin</text>

                {/* Edge locations */}
                {edgeLocations.map((loc, i) => {
                  const latencyColor = loc.latency < 15 ? '#10b981' : loc.latency < 25 ? '#f59e0b' : '#ef4444';
                  
                  return (
                    <motion.g
                      key={loc.name}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                    >
                      <circle
                        cx={loc.x}
                        cy={loc.y}
                        r="6"
                        fill={`${latencyColor}40`}
                        stroke={latencyColor}
                        strokeWidth="2"
                      />
                      <text 
                        x={loc.x} 
                        y={loc.y + 18} 
                        textAnchor="middle" 
                        className="fill-white/70 text-[8px]"
                      >
                        {loc.name}
                      </text>
                      <text 
                        x={loc.x} 
                        y={loc.y + 28} 
                        textAnchor="middle" 
                        className="text-[8px]"
                        fill={latencyColor}
                      >
                        {loc.latency.toFixed(0)}ms
                      </text>
                    </motion.g>
                  );
                })}
              </svg>
            </div>

            {/* Edge benefits */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Edge Computing Benefits</h5>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { metric: 'TTFB', value: '<50ms', desc: 'Time to First Byte', color: '#10b981' },
                  { metric: 'Cold Start', value: '~0ms', desc: 'Instant execution', color: '#3b82f6' },
                  { metric: 'Global Reach', value: '300+', desc: 'Edge locations', color: '#8B5CF6' },
                  { metric: 'Compute', value: '50ms', desc: 'CPU time limit', color: '#f59e0b' },
                ].map((item, i) => (
                  <motion.div
                    key={item.metric}
                    className="p-3 rounded-lg bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="text-xl font-bold" style={{ color: item.color }}>
                      {item.value}
                    </div>
                    <div className="text-xs font-semibold">{item.metric}</div>
                    <div className="text-[10px] text-white/50">{item.desc}</div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-3 p-3 bg-matrix-green-500/10 rounded-lg border border-matrix-green-500/30">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-matrix-green-400" />
                  <div>
                    <div className="text-xs font-semibold text-matrix-green-400">Latency Reduction</div>
                    <div className="text-[10px] text-white/60">
                      Origin: 200ms → Edge: 15ms (13x faster)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Use cases */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { name: 'Geo Routing', icon: Globe },
              { name: 'A/B Testing', icon: Zap },
              { name: 'Auth @ Edge', icon: Server },
              { name: 'Personalization', icon: Zap },
              { name: 'Bot Protection', icon: Server },
              { name: 'Edge Cache', icon: Database },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  className="text-center p-2 rounded-lg bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <Icon className="w-4 h-4 mx-auto mb-1 text-yellow-400" />
                  <div className="text-[10px] font-semibold text-yellow-400">{item.name}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
