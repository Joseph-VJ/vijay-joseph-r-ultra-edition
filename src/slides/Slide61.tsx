import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Server, Network, Zap, Shield, Lock, Globe } from 'lucide-react';

const httpServerCode = `// Node.js HTTP Server (low-level)
import { createServer, IncomingMessage, ServerResponse } from 'http';

const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  // Request parsing
  const { method, url, headers } = req;
  
  // Body parsing for POST/PUT
  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', () => {
    // Route handling
    if (method === 'GET' && url === '/api/users') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify([{ id: 1, name: 'Vijay' }]));
    } else if (method === 'POST' && url === '/api/users') {
      const user = JSON.parse(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ id: 2, ...user }));
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
  });
});

server.listen(3000, () => console.log('Server running'));`;

const expressCode = `// Express.js - Minimalist Framework
import express, { Request, Response } from 'express';

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet()); // Security headers

// Routes
app.get('/api/users', async (req: Request, res: Response) => {
  const users = await db.users.findMany();
  res.json(users);
});

app.post('/api/users', async (req: Request, res: Response) => {
  const user = await db.users.create({ data: req.body });
  res.status(201).json(user);
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: Function) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(3000);`;

const fastifyCode = `// Fastify - High Performance Framework
import Fastify from 'fastify';

const fastify = Fastify({ 
  logger: true,
  ajv: { customOptions: { strict: 'log' } }
});

// Schema validation (fast-json-stringify)
const userSchema = {
  body: {
    type: 'object',
    required: ['name', 'email'],
    properties: {
      name: { type: 'string' },
      email: { type: 'string', format: 'email' }
    }
  },
  response: {
    200: {
      type: 'object',
      properties: {
        id: { type: 'number' },
        name: { type: 'string' }
      }
    }
  }
};

fastify.post('/api/users', { schema: userSchema }, async (req, reply) => {
  return { id: 1, name: req.body.name };
});

await fastify.listen({ port: 3000 });`;

const frameworkBenchmarks = [
  { name: 'http (raw)', reqSec: 70000, color: '#6b7280' },
  { name: 'Fastify', reqSec: 65000, color: '#000000' },
  { name: 'Koa', reqSec: 55000, color: '#33333d' },
  { name: 'Express', reqSec: 45000, color: '#000000' },
  { name: 'NestJS', reqSec: 40000, color: '#e0234e' },
  { name: 'Hono (Bun)', reqSec: 150000, color: '#ff5c38' },
];

export default function Slide61({ isActive }: { isActive: boolean }) {
  const [animateBench, setAnimateBench] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const timer = setTimeout(() => setAnimateBench(true), 500);
    return () => clearTimeout(timer);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Express, Fastify & Raw HTTP"
      >
        HTTP Servers & Frameworks
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Raw HTTP */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-cyber-violet-400" />
            Raw HTTP Server
          </h4>
          <CodeBlock 
            code={httpServerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Express */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Network className="w-4 h-4 text-matrix-green-400" />
            Express.js
          </h4>
          <CodeBlock 
            code={expressCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Fastify */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Fastify
          </h4>
          <CodeBlock 
            code={fastifyCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Benchmarks */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 text-neon-pink-400" />
            Framework Benchmarks (req/sec)
          </h4>

          <div className="space-y-2">
            {frameworkBenchmarks.map((fw, i) => (
              <div key={fw.name} className="flex items-center gap-3">
                <div className="w-24 text-xs font-mono text-white/70">{fw.name}</div>
                <div className="flex-1 h-6 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full flex items-center justify-end px-2 text-xs font-bold"
                    style={{ backgroundColor: fw.color === '#000000' ? '#4b5563' : fw.color }}
                    initial={{ width: 0 }}
                    animate={{ width: animateBench ? `${(fw.reqSec / 150000) * 100}%` : 0 }}
                    transition={{ duration: 0.8, delay: i * 0.1 }}
                  >
                    {fw.reqSec.toLocaleString()}
                  </motion.div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-4 text-xs">
            <div className="p-2 bg-cyber-violet-500/10 rounded border border-cyber-violet-500/30">
              <Shield className="w-4 h-4 text-cyber-violet-400 mb-1" />
              <strong className="text-cyber-violet-400">Express:</strong> Mature ecosystem, middleware
            </div>
            <div className="p-2 bg-amber-500/10 rounded border border-amber-500/30">
              <Zap className="w-4 h-4 text-amber-400 mb-1" />
              <strong className="text-amber-400">Fastify:</strong> Schema validation, speed
            </div>
            <div className="p-2 bg-rose-500/10 rounded border border-rose-500/30">
              <Lock className="w-4 h-4 text-rose-400 mb-1" />
              <strong className="text-rose-400">Hono:</strong> Edge-first, multi-runtime
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
