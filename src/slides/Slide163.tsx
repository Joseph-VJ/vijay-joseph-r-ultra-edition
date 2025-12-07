import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Gauge, Shield, Clock, AlertTriangle, CheckCircle, Lock, Activity, Users } from 'lucide-react';

const rateLimitingCode = `// Rate Limiting with express-rate-limit

import rateLimit from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

// Global rate limiter
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,                   // 100 requests per window
  standardHeaders: true,      // Return rate limit info in headers
  legacyHeaders: false,
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
  }),
  message: {
    error: 'Too many requests, please try again later.',
  },
});

// Strict limiter for auth endpoints
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,   // 1 hour
  max: 5,                      // 5 attempts per hour
  skipSuccessfulRequests: true, // Only count failed attempts
  keyGenerator: (req) => req.ip + ':' + req.body.email,
});

// Sliding window rate limiter
const slidingWindowLimiter = rateLimit({
  windowMs: 60 * 1000,        // 1 minute
  max: 30,                     // 30 requests per minute
  // Slide the window on each request
  handler: (req, res) => {
    const retryAfter = Math.ceil(req.rateLimit.resetTime - Date.now()) / 1000;
    res.status(429).json({
      error: 'Rate limit exceeded',
      retryAfter,
    });
  },
});

// Apply to routes
app.use('/api/', globalLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/search', slidingWindowLimiter);`;

const ddosProtectionCode = `// DDoS Protection Strategies

// 1. Cloudflare/AWS WAF - Edge protection
// Configure in dashboard or via API

// 2. Request validation & body limits
import express from 'express';
import helmet from 'helmet';

app.use(express.json({ limit: '10kb' }));  // Limit body size
app.use(express.urlencoded({ limit: '10kb', extended: true }));

// 3. Slowloris protection - request timeout
import timeout from 'connect-timeout';

app.use(timeout('30s'));  // 30 second timeout
app.use((req, res, next) => {
  if (!req.timedout) next();
});

// 4. Connection limiting per IP
import rateLimit from 'express-rate-limit';

const connectionLimiter = rateLimit({
  windowMs: 1000,        // 1 second
  max: 10,               // 10 connections/second per IP
  skipFailedRequests: true,
});

// 5. Bot detection with reCAPTCHA
async function verifyRecaptcha(token: string): Promise<boolean> {
  const response = await fetch(
    'https://www.google.com/recaptcha/api/siteverify',
    {
      method: 'POST',
      body: new URLSearchParams({
        secret: process.env.RECAPTCHA_SECRET!,
        response: token,
      }),
    }
  );
  const data = await response.json();
  return data.success && data.score > 0.5;
}

// 6. Queue-based request handling
import { Queue } from 'bullmq';

const requestQueue = new Queue('requests', { connection: redis });

app.post('/api/heavy-operation', async (req, res) => {
  const job = await requestQueue.add('process', req.body);
  res.json({ jobId: job.id, status: 'queued' });
});`;

interface RequestBucket {
  ip: string;
  count: number;
  blocked: boolean;
}

export default function Slide163({ isActive }: { isActive: boolean }) {
  const [requests, setRequests] = useState<RequestBucket[]>([]);
  const [totalBlocked, setTotalBlocked] = useState(0);
  const [rps, setRps] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setRequests([]);
      setTotalBlocked(0);
      setRps(0);
      return;
    }

    const ips = ['192.168.1.1', '10.0.0.55', '172.16.0.99', '8.8.8.8', '1.1.1.1'];
    
    const interval = setInterval(() => {
      setRequests(prev => {
        const updated = [...prev];
        const randomIp = ips[Math.floor(Math.random() * ips.length)];
        const existing = updated.find(r => r.ip === randomIp);
        
        if (existing) {
          existing.count++;
          if (existing.count > 10 && !existing.blocked) {
            existing.blocked = true;
            setTotalBlocked(b => b + 1);
          }
        } else {
          updated.push({ ip: randomIp, count: 1, blocked: false });
        }
        
        return updated.slice(-5);
      });
      
      setRps(prev => Math.min(prev + Math.floor(Math.random() * 50), 500));
    }, 200);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Protecting APIs from Abuse & DDoS Attacks">
        Rate Limiting & DDoS Protection
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Rate Limiting */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-blue-400" />
            Rate Limiting
          </h4>
          <CodeBlock code={rateLimitingCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* DDoS Protection */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-red-400" />
            DDoS Protection
          </h4>
          <CodeBlock code={ddosProtectionCode} language="typescript" showLineNumbers={false} />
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
            {/* Live Traffic Monitor */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-matrix-400" />
                Live Traffic Monitor
              </h5>

              <div className="space-y-2">
                {requests.map((req, i) => (
                  <motion.div
                    key={req.ip}
                    className={`p-2 rounded-lg flex items-center justify-between ${
                      req.blocked
                        ? 'bg-red-500/20 border border-red-500/30'
                        : req.count > 7
                        ? 'bg-yellow-500/10 border border-yellow-500/30'
                        : 'bg-green-500/10 border border-green-500/30'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    layout
                  >
                    <div className="flex items-center gap-2">
                      <Users className={`w-3 h-3 ${req.blocked ? 'text-red-400' : 'text-green-400'}`} />
                      <span className="text-[10px] font-mono text-white/70">{req.ip}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] ${
                        req.blocked ? 'text-red-400' : 
                        req.count > 7 ? 'text-yellow-400' : 'text-green-400'
                      }`}>
                        {req.count}/10
                      </span>
                      {req.blocked && (
                        <motion.span
                          className="text-[9px] px-1.5 py-0.5 rounded bg-red-500/30 text-red-400"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                        >
                          BLOCKED
                        </motion.span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="p-2 rounded bg-white/5 text-center">
                  <div className="text-lg font-bold text-blue-400">{rps}</div>
                  <div className="text-[9px] text-white/40">Requests/sec</div>
                </div>
                <div className="p-2 rounded bg-red-500/10 text-center">
                  <div className="text-lg font-bold text-red-400">{totalBlocked}</div>
                  <div className="text-[9px] text-white/40">Blocked IPs</div>
                </div>
              </div>
            </div>

            {/* Rate Limit Types */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-400" />
                Rate Limiting Strategies
              </h5>

              <div className="space-y-2">
                {[
                  { 
                    type: 'Fixed Window', 
                    desc: '100 req/15 min window',
                    pro: 'Simple to implement',
                    con: 'Burst at window edges'
                  },
                  { 
                    type: 'Sliding Window', 
                    desc: 'Rolling time window',
                    pro: 'Smooth rate limiting',
                    con: 'More memory usage'
                  },
                  { 
                    type: 'Token Bucket', 
                    desc: 'Tokens refill over time',
                    pro: 'Allows controlled bursts',
                    con: 'Complex implementation'
                  },
                  { 
                    type: 'Leaky Bucket', 
                    desc: 'Constant output rate',
                    pro: 'Consistent throughput',
                    con: 'Can delay requests'
                  },
                ].map((strategy, i) => (
                  <motion.div
                    key={strategy.type}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-semibold text-orange-400">{strategy.type}</span>
                      <span className="text-[9px] text-white/40">{strategy.desc}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-[8px]">
                      <span className="text-green-400">✓ {strategy.pro}</span>
                      <span className="text-red-400">✗ {strategy.con}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Protection Layers */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-green-400" />
                DDoS Protection Layers
              </h5>

              <div className="space-y-2">
                {[
                  { layer: 'Edge/CDN', tools: 'Cloudflare, AWS Shield', level: 1 },
                  { layer: 'Load Balancer', tools: 'nginx, HAProxy', level: 2 },
                  { layer: 'API Gateway', tools: 'Kong, AWS API Gateway', level: 3 },
                  { layer: 'Application', tools: 'express-rate-limit', level: 4 },
                  { layer: 'Database', tools: 'Connection pooling', level: 5 },
                ].map((layer, i) => (
                  <motion.div
                    key={layer.layer}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-500 to-blue-500 flex items-center justify-center text-[10px] font-bold text-white">
                      {layer.level}
                    </div>
                    <div className="flex-1 p-2 rounded bg-white/5">
                      <div className="text-[10px] font-semibold text-white/80">{layer.layer}</div>
                      <div className="text-[9px] text-white/40">{layer.tools}</div>
                    </div>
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
                  Under Attack?
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>1. Enable WAF rules immediately</li>
                  <li>2. Block suspicious IPs/regions</li>
                  <li>3. Scale horizontally if needed</li>
                  <li>4. Enable challenge page (CAPTCHA)</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
