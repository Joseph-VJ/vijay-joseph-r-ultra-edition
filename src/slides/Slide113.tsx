import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { FileText, Search, AlertCircle, Database, Layers, Zap } from 'lucide-react';

const structuredLoggingCode = `// Structured Logging with Pino
import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  formatters: {
    level: (label) => ({ level: label }),
    bindings: (bindings) => ({
      pid: bindings.pid,
      host: bindings.hostname,
      service: 'api-gateway',
      version: process.env.APP_VERSION,
    }),
  },
  timestamp: pino.stdTimeFunctions.isoTime,
  redact: ['req.headers.authorization', 'password', 'ssn'],
});

// Child loggers with context
const requestLogger = logger.child({
  module: 'http',
});

// Middleware
app.use((req, res, next) => {
  req.log = requestLogger.child({
    requestId: req.headers['x-request-id'] || crypto.randomUUID(),
    method: req.method,
    path: req.path,
    userAgent: req.headers['user-agent'],
  });
  
  const start = Date.now();
  
  res.on('finish', () => {
    req.log.info({
      statusCode: res.statusCode,
      duration: Date.now() - start,
      contentLength: res.get('content-length'),
    }, 'request completed');
  });
  
  next();
});

// Log levels
logger.trace({ data }, 'Detailed trace');
logger.debug({ query }, 'Debug info');
logger.info({ userId, action }, 'User action');
logger.warn({ attempt }, 'Rate limit warning');
logger.error({ err, context }, 'Operation failed');
logger.fatal({ err }, 'System crash');`;

const elkStackCode = `# Elasticsearch + Logstash + Kibana

# Fluentd DaemonSet for log collection
---
apiVersion: apps/v1
kind: DaemonSet
metadata:
  name: fluentd
spec:
  selector:
    matchLabels:
      app: fluentd
  template:
    spec:
      containers:
        - name: fluentd
          image: fluent/fluentd-kubernetes-daemonset:v1-debian-elasticsearch
          env:
            - name: FLUENT_ELASTICSEARCH_HOST
              value: "elasticsearch"
            - name: FLUENT_ELASTICSEARCH_PORT
              value: "9200"
          volumeMounts:
            - name: varlog
              mountPath: /var/log
            - name: containers
              mountPath: /var/lib/docker/containers
              readOnly: true
      volumes:
        - name: varlog
          hostPath:
            path: /var/log
        - name: containers
          hostPath:
            path: /var/lib/docker/containers

# Logstash Pipeline
---
# logstash.conf
input {
  beats {
    port => 5044
  }
}

filter {
  json {
    source => "message"
  }
  
  date {
    match => ["timestamp", "ISO8601"]
    target => "@timestamp"
  }
  
  if [level] == "error" {
    mutate {
      add_tag => ["error"]
    }
  }
  
  geoip {
    source => "client_ip"
    target => "geoip"
  }
}

output {
  elasticsearch {
    hosts => ["elasticsearch:9200"]
    index => "logs-%{+YYYY.MM.dd}"
  }
}`;

const lokiGrafanaCode = `# Loki - Log aggregation for Grafana

# Helm values for Loki
loki:
  auth_enabled: false
  
  storage:
    type: s3
    s3:
      endpoint: minio:9000
      bucketnames: loki-chunks
      access_key_id: \${MINIO_ACCESS_KEY}
      secret_access_key: \${MINIO_SECRET_KEY}
  
  schemaConfig:
    configs:
      - from: 2024-01-01
        store: boltdb-shipper
        object_store: s3
        schema: v12
        index:
          prefix: loki_index_
          period: 24h

  limits_config:
    retention_period: 30d
    max_query_series: 5000

# Promtail - Log collector
promtail:
  config:
    clients:
      - url: http://loki:3100/loki/api/v1/push
    
    scrape_configs:
      - job_name: kubernetes-pods
        kubernetes_sd_configs:
          - role: pod
        
        pipeline_stages:
          - docker: {}
          - json:
              expressions:
                level: level
                msg: msg
                timestamp: time
          - labels:
              level:
          - timestamp:
              source: timestamp
              format: RFC3339

# LogQL Queries
# Rate of errors per service
sum(rate({app="api"} |= "error" [5m])) by (service)

# Top 10 slowest requests
{app="api"} | json | duration > 1s | line_format "{{.method}} {{.path}} {{.duration}}"

# Errors with stack traces
{level="error"} | json | line_format "{{.err.message}}\\n{{.err.stack}}"`;

export default function Slide113({ isActive }: { isActive: boolean }) {
  const [logStream, setLogStream] = useState<Array<{
    time: string;
    level: string;
    service: string;
    message: string;
  }>>([]);

  useEffect(() => {
    if (!isActive) {
      setLogStream([]);
      return;
    }

    const levels = ['info', 'info', 'info', 'debug', 'warn', 'error'];
    const services = ['api', 'auth', 'db', 'cache'];
    const messages = [
      'Request processed successfully',
      'User authenticated',
      'Cache hit for key user:123',
      'Query executed in 45ms',
      'Rate limit approaching',
      'Connection pool exhausted',
    ];

    const interval = setInterval(() => {
      const level = levels[Math.floor(Math.random() * levels.length)];
      const newLog = {
        time: new Date().toISOString().slice(11, 23),
        level,
        service: services[Math.floor(Math.random() * services.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
      };

      setLogStream(prev => [...prev.slice(-7), newLog]);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'error': return '#ef4444';
      case 'warn': return '#f59e0b';
      case 'info': return '#3b82f6';
      case 'debug': return '#8b5cf6';
      default: return '#6b7280';
    }
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="ELK, Loki, Structured Logging"
      >
        Centralized Logging
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Structured Logging */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            Structured Logging
          </h4>
          <CodeBlock 
            code={structuredLoggingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* ELK Stack */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-yellow-400" />
            ELK Stack
          </h4>
          <CodeBlock 
            code={elkStackCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Loki */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-orange-400" />
            Grafana Loki
          </h4>
          <CodeBlock 
            code={lokiGrafanaCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Live Log Stream */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Log stream */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-neon-pink-400" />
                Live Log Stream
              </h4>

              <div className="bg-black/50 rounded-lg p-3 font-mono text-xs h-[180px] overflow-hidden">
                {logStream.map((log, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-2 py-0.5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <span className="text-white/40">{log.time}</span>
                    <span 
                      className="w-12 text-center font-bold uppercase text-[10px] py-0.5 rounded"
                      style={{ 
                        backgroundColor: `${getLevelColor(log.level)}20`,
                        color: getLevelColor(log.level)
                      }}
                    >
                      {log.level}
                    </span>
                    <span className="text-primary-400">[{log.service}]</span>
                    <span className="text-white/80 truncate">{log.message}</span>
                  </motion.div>
                ))}
                {logStream.length === 0 && (
                  <div className="text-white/40 animate-pulse">Waiting for logs...</div>
                )}
              </div>
            </div>

            {/* Architecture diagram */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-green-400" />
                Logging Architecture
              </h4>

              <svg width="100%" height="180" viewBox="0 0 350 180">
                {/* Apps */}
                <g>
                  {['API', 'Auth', 'DB'].map((app, i) => (
                    <g key={app}>
                      <rect 
                        x={20 + i * 60} 
                        y={20} 
                        width={50} 
                        height={35} 
                        rx="4" 
                        fill="rgba(59, 130, 246, 0.2)" 
                        stroke="rgba(59, 130, 246, 0.6)" 
                      />
                      <text 
                        x={45 + i * 60} 
                        y={42} 
                        textAnchor="middle" 
                        className="fill-blue-400 text-[10px]"
                      >
                        {app}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Arrows to collector */}
                <path d="M 45 55 L 45 75 L 175 75 L 175 85" stroke="rgba(255,255,255,0.2)" fill="none" />
                <path d="M 105 55 L 105 75 L 175 75 L 175 85" stroke="rgba(255,255,255,0.2)" fill="none" />
                <path d="M 165 55 L 175 55 L 175 85" stroke="rgba(255,255,255,0.2)" fill="none" />

                {/* Log collector */}
                <rect x="125" y="85" width="100" height="35" rx="6" fill="rgba(249, 115, 22, 0.2)" stroke="rgba(249, 115, 22, 0.6)" strokeWidth="2" />
                <text x="175" y="107" textAnchor="middle" className="fill-orange-400 text-[10px] font-medium">Fluentd/Promtail</text>

                {/* Arrow to storage */}
                <path d="M 175 120 L 175 140" stroke="rgba(255,255,255,0.3)" fill="none" markerEnd="url(#logArrow)" />

                {/* Storage options */}
                <g>
                  <rect x="20" y="140" width="80" height="30" rx="4" fill="rgba(16, 185, 129, 0.2)" stroke="rgba(16, 185, 129, 0.6)" />
                  <text x="60" y="159" textAnchor="middle" className="fill-matrix-green-400 text-[10px]">Elasticsearch</text>
                </g>
                <g>
                  <rect x="120" y="140" width="60" height="30" rx="4" fill="rgba(139, 92, 246, 0.2)" stroke="rgba(139, 92, 246, 0.6)" />
                  <text x="150" y="159" textAnchor="middle" className="fill-primary-400 text-[10px]">Loki</text>
                </g>
                <g>
                  <rect x="200" y="140" width="60" height="30" rx="4" fill="rgba(236, 72, 153, 0.2)" stroke="rgba(236, 72, 153, 0.6)" />
                  <text x="230" y="159" textAnchor="middle" className="fill-neon-pink-400 text-[10px]">CloudWatch</text>
                </g>

                {/* Visualization */}
                <rect x="280" y="85" width="60" height="85" rx="6" fill="rgba(245, 158, 11, 0.2)" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="2" />
                <text x="310" y="115" textAnchor="middle" className="fill-yellow-400 text-[10px] font-medium">Kibana</text>
                <text x="310" y="130" textAnchor="middle" className="fill-yellow-400 text-[10px] font-medium">Grafana</text>
                <text x="310" y="160" textAnchor="middle" className="fill-white/40 text-[8px]">Visualization</text>

                {/* Arrows to viz */}
                <path d="M 100 155 L 110 155 L 110 130 L 280 130" stroke="rgba(255,255,255,0.2)" fill="none" />

                <defs>
                  <marker id="logArrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="rgba(255,255,255,0.5)" />
                  </marker>
                </defs>
              </svg>
            </div>
          </div>

          {/* Best practices */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Structured', desc: 'JSON format', icon: FileText },
              { label: 'Correlation', desc: 'Request IDs', icon: Search },
              { label: 'Retention', desc: 'Lifecycle policies', icon: Database },
              { label: 'Alerts', desc: 'Error patterns', icon: AlertCircle },
              { label: 'Sampling', desc: 'High-volume handling', icon: Layers },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="text-center p-2 rounded-lg bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <Icon className="w-4 h-4 mx-auto mb-1 text-primary-400" />
                  <div className="text-xs font-semibold">{item.label}</div>
                  <div className="text-[10px] text-white/50">{item.desc}</div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
