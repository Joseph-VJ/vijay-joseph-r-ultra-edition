import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Server, Shuffle, ArrowRight, Globe, Zap, Activity } from 'lucide-react';

const loadBalancingCode = `// Load Balancing Algorithms

// 1. Round Robin
class RoundRobinBalancer {
  private current = 0;
  
  next(servers: Server[]): Server {
    const server = servers[this.current];
    this.current = (this.current + 1) % servers.length;
    return server;
  }
}

// 2. Weighted Round Robin
class WeightedRoundRobin {
  next(servers: WeightedServer[]): Server {
    const totalWeight = servers.reduce((sum, s) => sum + s.weight, 0);
    let random = Math.random() * totalWeight;
    
    for (const server of servers) {
      random -= server.weight;
      if (random <= 0) return server;
    }
    return servers[0];
  }
}

// 3. Least Connections
class LeastConnectionsBalancer {
  next(servers: Server[]): Server {
    return servers.reduce((min, server) => 
      server.activeConnections < min.activeConnections ? server : min
    );
  }
}

// 4. Consistent Hashing (for sticky sessions/caching)
class ConsistentHash {
  private ring: Map<number, Server> = new Map();
  private sortedKeys: number[] = [];
  private replicas = 150; // Virtual nodes
  
  addServer(server: Server) {
    for (let i = 0; i < this.replicas; i++) {
      const hash = this.hash(\`\${server.id}:\${i}\`);
      this.ring.set(hash, server);
      this.sortedKeys.push(hash);
    }
    this.sortedKeys.sort((a, b) => a - b);
  }
  
  getServer(key: string): Server {
    const hash = this.hash(key);
    
    // Find first node >= hash
    for (const nodeHash of this.sortedKeys) {
      if (nodeHash >= hash) {
        return this.ring.get(nodeHash)!;
      }
    }
    
    // Wrap around to first node
    return this.ring.get(this.sortedKeys[0])!;
  }
  
  private hash(key: string): number {
    // MurmurHash or similar
    return crypto.createHash('md5').update(key).digest().readUInt32BE(0);
  }
}

// 5. IP Hash (for session affinity)
function ipHash(clientIp: string, servers: Server[]): Server {
  const hash = clientIp.split('.').reduce((acc, octet) => acc + parseInt(octet), 0);
  return servers[hash % servers.length];
}`;

const nginxConfigCode = `# NGINX Load Balancer Configuration

# Upstream server group
upstream api_servers {
    # Load balancing algorithm (default: round robin)
    # least_conn;           # Least connections
    # ip_hash;              # Session persistence
    # hash $request_uri;    # Consistent hashing
    
    # Server definitions with weights
    server api1.example.com:3000 weight=5;
    server api2.example.com:3000 weight=3;
    server api3.example.com:3000 weight=2;
    
    # Backup server (only used when others are down)
    server api4.example.com:3000 backup;
    
    # Health check parameters
    server api5.example.com:3000 max_fails=3 fail_timeout=30s;
    
    # Keep connections alive to backends
    keepalive 32;
}

# Virtual server
server {
    listen 443 ssl http2;
    server_name api.example.com;
    
    # SSL configuration
    ssl_certificate /etc/nginx/ssl/cert.pem;
    ssl_certificate_key /etc/nginx/ssl/key.pem;
    
    # Proxy settings
    location / {
        proxy_pass http://api_servers;
        
        # Preserve client info
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Connection pooling
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        
        # Timeouts
        proxy_connect_timeout 5s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        
        # Retry on failure
        proxy_next_upstream error timeout http_502 http_503;
        proxy_next_upstream_tries 3;
    }
    
    # Health check endpoint
    location /health {
        access_log off;
        return 200 "healthy\\n";
    }
}`;

export default function Slide127({ isActive }: { isActive: boolean }) {
  const [servers, setServers] = useState([
    { id: 1, name: 'Server 1', load: 0, connections: 0, color: '#8B5CF6' },
    { id: 2, name: 'Server 2', load: 0, connections: 0, color: '#3B82F6' },
    { id: 3, name: 'Server 3', load: 0, connections: 0, color: '#10b981' },
    { id: 4, name: 'Server 4', load: 0, connections: 0, color: '#F59E0B' },
  ]);
  const [algorithm, setAlgorithm] = useState<'round-robin' | 'least-conn' | 'weighted'>('round-robin');
  const [currentServer, setCurrentServer] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setServers(prev => prev.map(s => ({ ...s, load: 0, connections: 0 })));
      return;
    }

    const interval = setInterval(() => {
      setServers(prev => {
        const newServers = [...prev];
        let targetIndex: number;

        switch (algorithm) {
          case 'round-robin':
            targetIndex = currentServer;
            setCurrentServer((currentServer + 1) % 4);
            break;
          case 'least-conn':
            targetIndex = newServers.reduce((minIdx, s, idx, arr) => 
              s.connections < arr[minIdx].connections ? idx : minIdx, 0);
            break;
          case 'weighted':
            // Higher weight for first two servers
            const weights = [4, 3, 2, 1];
            const total = weights.reduce((a, b) => a + b, 0);
            let rand = Math.random() * total;
            targetIndex = 0;
            for (let i = 0; i < weights.length; i++) {
              rand -= weights[i];
              if (rand <= 0) {
                targetIndex = i;
                break;
              }
            }
            break;
          default:
            targetIndex = 0;
        }

        newServers[targetIndex] = {
          ...newServers[targetIndex],
          connections: newServers[targetIndex].connections + 1,
          load: Math.min(100, newServers[targetIndex].load + Math.random() * 15),
        };

        // Decay load over time
        return newServers.map(s => ({
          ...s,
          load: Math.max(0, s.load - Math.random() * 5),
        }));
      });
    }, 400);

    return () => clearInterval(interval);
  }, [isActive, algorithm, currentServer]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Algorithms, Configuration & High Availability">
        Load Balancing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Load Balancing Code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shuffle className="w-4 h-4 text-purple-400" />
            Load Balancing Algorithms
          </h4>
          <CodeBlock code={loadBalancingCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* NGINX Config */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-green-400" />
            NGINX Configuration
          </h4>
          <CodeBlock code={nginxConfigCode} language="nginx" showLineNumbers={false} />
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
            {/* Algorithm selector */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Shuffle className="w-4 h-4 text-yellow-400" />
                Select Algorithm
              </h5>

              <div className="space-y-2">
                {[
                  { id: 'round-robin', name: 'Round Robin', desc: 'Cycle through servers equally' },
                  { id: 'least-conn', name: 'Least Connections', desc: 'Route to least busy server' },
                  { id: 'weighted', name: 'Weighted', desc: 'Distribute based on capacity' },
                ].map(alg => (
                  <motion.button
                    key={alg.id}
                    className={`w-full p-3 rounded-lg text-left transition-all ${
                      algorithm === alg.id 
                        ? 'bg-primary-500/20 ring-2 ring-primary-500' 
                        : 'bg-white/5 hover:bg-white/10'
                    }`}
                    onClick={() => setAlgorithm(alg.id as any)}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-xs font-semibold text-primary-400">{alg.name}</div>
                    <div className="text-[10px] text-white/50">{alg.desc}</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Live load balancer visualization */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Activity className="w-4 h-4 text-matrix-400" />
                Live Load Distribution
              </h5>

              <div className="relative">
                <svg width="100%" height="160" viewBox="0 0 400 160">
                  {/* Load Balancer */}
                  <motion.rect
                    x="10"
                    y="60"
                    width="60"
                    height="40"
                    rx="6"
                    fill="rgba(139, 92, 246, 0.3)"
                    stroke="#8B5CF6"
                    strokeWidth="2"
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <text x="40" y="85" textAnchor="middle" className="text-[10px] fill-purple-400 font-semibold">LB</text>

                  {/* Incoming requests */}
                  <motion.g
                    initial={{ x: -30 }}
                    animate={{ x: 0 }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                  >
                    <circle cx="0" cy="80" r="4" fill="#EC4899" />
                  </motion.g>

                  {/* Servers */}
                  {servers.map((server, i) => {
                    const y = 20 + i * 35;
                    return (
                      <g key={server.id}>
                        {/* Connection line */}
                        <motion.path
                          d={`M 70 80 Q 120 80 150 ${y + 15}`}
                          fill="none"
                          stroke={`${server.color}60`}
                          strokeWidth="2"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.5 }}
                        />

                        {/* Server box */}
                        <motion.rect
                          x="150"
                          y={y}
                          width="200"
                          height="30"
                          rx="4"
                          fill={`${server.color}20`}
                          stroke={server.color}
                          strokeWidth="1.5"
                          animate={server.connections > 0 ? { scale: [1, 1.02, 1] } : {}}
                          transition={{ duration: 0.2 }}
                          style={{ transformOrigin: `250px ${y + 15}px` }}
                        />

                        {/* Server name */}
                        <text x="160" y={y + 19} className="text-[10px] fill-white font-medium">
                          {server.name}
                        </text>

                        {/* Load bar */}
                        <rect x="230" y={y + 8} width="80" height="14" rx="2" fill="rgba(255,255,255,0.1)" />
                        <motion.rect
                          x="230"
                          y={y + 8}
                          width={server.load * 0.8}
                          height="14"
                          rx="2"
                          fill={server.load > 80 ? '#EF4444' : server.load > 50 ? '#F59E0B' : '#10b981'}
                          initial={{ width: 0 }}
                          animate={{ width: server.load * 0.8 }}
                          transition={{ duration: 0.3 }}
                        />
                        <text x="315" y={y + 18} className="text-[8px] fill-white/60">
                          {server.load.toFixed(0)}%
                        </text>

                        {/* Connection count */}
                        <text x="355" y={y + 19} className="text-[10px] fill-white/80 font-mono">
                          ×{server.connections}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-2 mt-2">
                {servers.map(server => (
                  <div 
                    key={server.id}
                    className="p-2 rounded-lg text-center"
                    style={{ backgroundColor: `${server.color}15` }}
                  >
                    <div className="text-xs font-semibold" style={{ color: server.color }}>
                      {server.name}
                    </div>
                    <div className="text-lg font-bold text-white">{server.connections}</div>
                    <div className="text-[9px] text-white/50">requests</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
