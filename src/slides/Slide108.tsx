import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Activity, Bell, LineChart, Search, Gauge, AlertTriangle } from 'lucide-react';

const prometheusCode = `# prometheus.yml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

rule_files:
  - "alert.rules.yml"

alerting:
  alertmanagers:
    - static_configs:
        - targets: ['alertmanager:9093']

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']

  - job_name: 'app'
    kubernetes_sd_configs:
      - role: pod
    relabel_configs:
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_scrape]
        action: keep
        regex: true
      - source_labels: [__meta_kubernetes_pod_annotation_prometheus_io_port]
        action: replace
        target_label: __address__
        regex: (.+)
        replacement: \${1}:\${2}

# alert.rules.yml
groups:
  - name: app
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
          /
          sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "High error rate detected"
          description: "Error rate is {{ \$value | humanizePercentage }}"

      - alert: HighLatency
        expr: |
          histogram_quantile(0.95, 
            sum(rate(http_request_duration_seconds_bucket[5m])) by (le)
          ) > 0.5
        for: 5m
        labels:
          severity: warning`;

const grafanaCode = `// Grafana Dashboard JSON
{
  "dashboard": {
    "title": "Application Overview",
    "panels": [
      {
        "title": "Request Rate",
        "type": "graph",
        "targets": [{
          "expr": "sum(rate(http_requests_total[5m])) by (method)",
          "legendFormat": "{{method}}"
        }],
        "yAxes": [{ "label": "req/s" }]
      },
      {
        "title": "Error Rate",
        "type": "stat",
        "targets": [{
          "expr": "sum(rate(http_requests_total{status=~'5..'}[5m])) / sum(rate(http_requests_total[5m])) * 100"
        }],
        "thresholds": {
          "mode": "absolute",
          "steps": [
            { "value": 0, "color": "green" },
            { "value": 1, "color": "yellow" },
            { "value": 5, "color": "red" }
          ]
        }
      },
      {
        "title": "Latency P95",
        "type": "graph",
        "targets": [{
          "expr": "histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le, endpoint))",
          "legendFormat": "{{endpoint}}"
        }]
      },
      {
        "title": "Memory Usage",
        "type": "gauge",
        "targets": [{
          "expr": "process_resident_memory_bytes / 1024 / 1024"
        }],
        "unit": "MB"
      }
    ]
  }
}`;

const openTelemetryCode = `// OpenTelemetry SDK Setup
import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { OTLPMetricExporter } from '@opentelemetry/exporter-metrics-otlp-http';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { Resource } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';

const sdk = new NodeSDK({
  resource: new Resource({
    [SemanticResourceAttributes.SERVICE_NAME]: 'my-app',
    [SemanticResourceAttributes.SERVICE_VERSION]: '1.0.0',
    [SemanticResourceAttributes.DEPLOYMENT_ENVIRONMENT]: 'production',
  }),
  traceExporter: new OTLPTraceExporter({
    url: 'http://otel-collector:4318/v1/traces',
  }),
  metricExporter: new OTLPMetricExporter({
    url: 'http://otel-collector:4318/v1/metrics',
  }),
  instrumentations: [
    getNodeAutoInstrumentations({
      '@opentelemetry/instrumentation-fs': { enabled: false },
      '@opentelemetry/instrumentation-http': {
        ignoreIncomingPaths: ['/health', '/ready'],
      },
    }),
  ],
});

sdk.start();

// Custom spans
import { trace, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('my-app');

async function processOrder(orderId: string) {
  return tracer.startActiveSpan('processOrder', async (span) => {
    span.setAttribute('order.id', orderId);
    
    try {
      await validateOrder(orderId);
      await chargePayment(orderId);
      await fulfillOrder(orderId);
      span.setStatus({ code: SpanStatusCode.OK });
    } catch (error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error.message,
      });
      span.recordException(error);
      throw error;
    } finally {
      span.end();
    }
  });
}`;

export default function Slide108({ isActive }: { isActive: boolean }) {
  const [metrics, setMetrics] = useState({
    requestRate: 850,
    errorRate: 0.3,
    latency: 45,
    memory: 256,
  });

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setMetrics({
        requestRate: 800 + Math.random() * 200,
        errorRate: Math.random() * 1.5,
        latency: 30 + Math.random() * 40,
        memory: 200 + Math.random() * 150,
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const timePoints = Array.from({ length: 20 }, (_, i) => ({
    time: i,
    value: 40 + Math.sin(i * 0.5) * 20 + Math.random() * 10,
  }));

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Prometheus, Grafana & OpenTelemetry"
      >
        Observability Stack
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Prometheus */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-orange-400" />
            Prometheus Config
          </h4>
          <CodeBlock 
            code={prometheusCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Grafana */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <LineChart className="w-4 h-4 text-green-400" />
            Grafana Dashboard
          </h4>
          <CodeBlock 
            code={grafanaCode} 
            language="json" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* OpenTelemetry */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-400" />
            OpenTelemetry
          </h4>
          <CodeBlock 
            code={openTelemetryCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Live Dashboard */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Gauge className="w-4 h-4 text-neon-pink-400" />
            Live Metrics Dashboard
          </h4>

          <div className="grid grid-cols-4 gap-4">
            {/* Request Rate */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Request Rate</span>
                <Activity className="w-4 h-4 text-blue-400" />
              </div>
              <motion.div
                className="text-2xl font-bold text-blue-400"
                key={metrics.requestRate}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
              >
                {metrics.requestRate.toFixed(0)}
              </motion.div>
              <div className="text-xs text-white/40">req/s</div>
            </div>

            {/* Error Rate */}
            <div className={`p-4 rounded-xl border ${
              metrics.errorRate > 1 
                ? 'bg-gradient-to-br from-red-500/10 to-red-600/10 border-red-500/30' 
                : 'bg-gradient-to-br from-green-500/10 to-green-600/10 border-green-500/30'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Error Rate</span>
                <AlertTriangle className={`w-4 h-4 ${metrics.errorRate > 1 ? 'text-red-400' : 'text-green-400'}`} />
              </div>
              <motion.div
                className={`text-2xl font-bold ${metrics.errorRate > 1 ? 'text-red-400' : 'text-green-400'}`}
                key={metrics.errorRate}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
              >
                {metrics.errorRate.toFixed(2)}%
              </motion.div>
              <div className="text-xs text-white/40">5xx errors</div>
            </div>

            {/* Latency P95 */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Latency P95</span>
                <Gauge className="w-4 h-4 text-purple-400" />
              </div>
              <motion.div
                className="text-2xl font-bold text-purple-400"
                key={metrics.latency}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
              >
                {metrics.latency.toFixed(0)}ms
              </motion.div>
              <div className="text-xs text-white/40">response time</div>
            </div>

            {/* Memory */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/60">Memory</span>
                <Bell className="w-4 h-4 text-yellow-400" />
              </div>
              <motion.div
                className="text-2xl font-bold text-yellow-400"
                key={metrics.memory}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
              >
                {metrics.memory.toFixed(0)}MB
              </motion.div>
              <div className="text-xs text-white/40">heap used</div>
            </div>
          </div>

          {/* Chart visualization */}
          <div className="mt-4 p-4 bg-white/5 rounded-xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium">Request Latency (ms) - Last 20s</span>
              <span className="text-xs text-white/40">P50 / P95 / P99</span>
            </div>
            <svg width="100%" height="80" viewBox="0 0 600 80">
              {/* Grid lines */}
              {[0, 25, 50, 75].map(y => (
                <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.1)" strokeDasharray="2 2" />
              ))}
              
              {/* Area */}
              <motion.path
                d={`M 0 80 ${timePoints.map((p, i) => `L ${i * 30} ${80 - p.value}`).join(' ')} L 570 80 Z`}
                fill="url(#areaGradient)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
              
              {/* Line */}
              <motion.path
                d={`M ${timePoints.map((p, i) => `${i * 30} ${80 - p.value}`).join(' L ')}`}
                fill="none"
                stroke="#8B5CF6"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
              
              {/* Dots */}
              {timePoints.map((p, i) => (
                <motion.circle
                  key={i}
                  cx={i * 30}
                  cy={80 - p.value}
                  r="3"
                  fill="#8B5CF6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                />
              ))}

              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(139, 92, 246, 0.3)" />
                  <stop offset="100%" stopColor="rgba(139, 92, 246, 0)" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/10">
            {[
              { name: 'Metrics', desc: 'Numeric measurements over time', icon: LineChart, color: '#f59e0b' },
              { name: 'Logs', desc: 'Structured event records', icon: Search, color: '#10b981' },
              { name: 'Traces', desc: 'Request flow through services', icon: Activity, color: '#8B5CF6' },
            ].map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.name}
                  className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${pillar.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: pillar.color }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{pillar.name}</div>
                    <div className="text-xs text-white/50">{pillar.desc}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
