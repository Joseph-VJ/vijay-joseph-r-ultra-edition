import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Activity, Zap, Clock, ArrowRight, Layers, Search } from 'lucide-react';

const openTelemetryTracingCode = `// OpenTelemetry Distributed Tracing
import { trace, context, SpanStatusCode } from '@opentelemetry/api';
import { W3CTraceContextPropagator } from '@opentelemetry/core';

const tracer = trace.getTracer('order-service');
const propagator = new W3CTraceContextPropagator();

// HTTP client with context propagation
async function callService(url: string, options: RequestInit = {}) {
  const span = tracer.startSpan('http.client', {
    attributes: {
      'http.method': options.method || 'GET',
      'http.url': url,
    },
  });

  return context.with(trace.setSpan(context.active(), span), async () => {
    // Inject trace context into headers
    const headers = new Headers(options.headers);
    propagator.inject(context.active(), headers, {
      set: (carrier, key, value) => carrier.set(key, value),
    });

    try {
      const response = await fetch(url, { ...options, headers });
      span.setAttribute('http.status_code', response.status);
      
      if (!response.ok) {
        span.setStatus({ code: SpanStatusCode.ERROR });
      }
      
      return response;
    } catch (error) {
      span.recordException(error);
      span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
      throw error;
    } finally {
      span.end();
    }
  });
}

// Create spans for business logic
async function processOrder(orderId: string) {
  return tracer.startActiveSpan('processOrder', async (span) => {
    span.setAttribute('order.id', orderId);
    
    // Child spans for sub-operations
    await tracer.startActiveSpan('validateOrder', async (validateSpan) => {
      await validateOrder(orderId);
      validateSpan.end();
    });
    
    await tracer.startActiveSpan('chargePayment', async (paymentSpan) => {
      paymentSpan.setAttribute('payment.method', 'credit_card');
      await chargePayment(orderId);
      paymentSpan.end();
    });
    
    await tracer.startActiveSpan('fulfillOrder', async (fulfillSpan) => {
      await fulfillOrder(orderId);
      fulfillSpan.end();
    });
    
    span.addEvent('order_completed', { orderId });
    span.end();
  });
}`;

const jaegerZipkinCode = `# Jaeger / Zipkin Configuration

# Jaeger deployment
---
apiVersion: apps/v1
kind: Deployment
metadata:
  name: jaeger
spec:
  template:
    spec:
      containers:
        - name: jaeger
          image: jaegertracing/all-in-one:latest
          ports:
            - containerPort: 6831   # UDP Thrift compact
            - containerPort: 6832   # UDP Thrift binary  
            - containerPort: 16686  # UI
            - containerPort: 14268  # HTTP collector
            - containerPort: 4317   # OTLP gRPC
            - containerPort: 4318   # OTLP HTTP
          env:
            - name: COLLECTOR_OTLP_ENABLED
              value: "true"
            - name: SPAN_STORAGE_TYPE
              value: elasticsearch
            - name: ES_SERVER_URLS
              value: http://elasticsearch:9200

# OpenTelemetry Collector
---
apiVersion: v1
kind: ConfigMap
metadata:
  name: otel-collector-config
data:
  config.yaml: |
    receivers:
      otlp:
        protocols:
          grpc:
            endpoint: 0.0.0.0:4317
          http:
            endpoint: 0.0.0.0:4318
    
    processors:
      batch:
        timeout: 1s
        send_batch_size: 1000
      
      memory_limiter:
        check_interval: 1s
        limit_mib: 1000
      
      # Tail-based sampling
      tail_sampling:
        decision_wait: 10s
        policies:
          - name: error-policy
            type: status_code
            status_code: { status_codes: [ERROR] }
          - name: slow-policy
            type: latency
            latency: { threshold_ms: 500 }
          - name: probabilistic
            type: probabilistic
            probabilistic: { sampling_percentage: 10 }
    
    exporters:
      jaeger:
        endpoint: jaeger:14250
        tls:
          insecure: true
      
      prometheus:
        endpoint: 0.0.0.0:8889
    
    service:
      pipelines:
        traces:
          receivers: [otlp]
          processors: [memory_limiter, batch, tail_sampling]
          exporters: [jaeger]`;

const tracingPatternsCode = `// Common Tracing Patterns

// 1. Database query tracing
const dbSpan = tracer.startSpan('db.query', {
  kind: SpanKind.CLIENT,
  attributes: {
    'db.system': 'postgresql',
    'db.name': 'orders',
    'db.statement': 'SELECT * FROM orders WHERE id = $1',
    'db.operation': 'SELECT',
  },
});

// 2. Message queue tracing
const mqSpan = tracer.startSpan('mq.send', {
  kind: SpanKind.PRODUCER,
  attributes: {
    'messaging.system': 'rabbitmq',
    'messaging.destination': 'order.created',
    'messaging.message_id': messageId,
  },
});

// 3. Cache operations
const cacheSpan = tracer.startSpan('cache.get', {
  attributes: {
    'cache.type': 'redis',
    'cache.key': 'user:123',
    'cache.hit': true,
  },
});

// 4. Custom business metrics
span.setAttribute('order.total', 99.99);
span.setAttribute('order.items_count', 3);
span.setAttribute('user.tier', 'premium');

// 5. Error handling with context
try {
  await riskyOperation();
} catch (error) {
  span.recordException(error);
  span.setStatus({
    code: SpanStatusCode.ERROR,
    message: error.message,
  });
  
  // Add debug info
  span.setAttribute('error.type', error.constructor.name);
  span.setAttribute('error.stack', error.stack);
}

// 6. Trace correlation with logs
logger.info({
  traceId: span.spanContext().traceId,
  spanId: span.spanContext().spanId,
  message: 'Operation completed',
});`;

export default function Slide114({ isActive }: { isActive: boolean }) {
  const [traceProgress, setTraceProgress] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setTraceProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setTraceProgress(prev => (prev + 1) % 6);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  const spans = [
    { name: 'order-service', operation: 'processOrder', duration: 450, start: 0 },
    { name: 'order-service', operation: 'validateOrder', duration: 50, start: 10 },
    { name: 'auth-service', operation: 'checkPermissions', duration: 30, start: 15 },
    { name: 'order-service', operation: 'chargePayment', duration: 200, start: 70 },
    { name: 'payment-service', operation: 'processCard', duration: 180, start: 75 },
    { name: 'order-service', operation: 'fulfillOrder', duration: 100, start: 280 },
    { name: 'inventory-service', operation: 'reserveItems', duration: 80, start: 285 },
    { name: 'notification-service', operation: 'sendEmail', duration: 50, start: 390 },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="OpenTelemetry, Jaeger & Zipkin"
      >
        Distributed Tracing Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* OpenTelemetry */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-blue-400" />
            OpenTelemetry SDK
          </h4>
          <CodeBlock 
            code={openTelemetryTracingCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Jaeger/Zipkin */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-orange-400" />
            Jaeger & OTEL Collector
          </h4>
          <CodeBlock 
            code={jaegerZipkinCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Patterns */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            Tracing Patterns
          </h4>
          <CodeBlock 
            code={tracingPatternsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Trace Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Trace Waterfall: processOrder
          </h4>

          <div className="grid grid-cols-2 gap-6">
            {/* Trace waterfall */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs text-white/60 mb-2">
                <span>Span</span>
                <span>0ms          225ms         450ms</span>
              </div>
              
              {spans.map((span, i) => {
                const isActive = i <= traceProgress;
                const barWidth = (span.duration / 450) * 100;
                const barStart = (span.start / 450) * 100;
                
                const colors: Record<string, string> = {
                  'order-service': '#8B5CF6',
                  'auth-service': '#10b981',
                  'payment-service': '#f59e0b',
                  'inventory-service': '#3b82f6',
                  'notification-service': '#ec4899',
                };
                
                return (
                  <motion.div
                    key={i}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: isActive ? 1 : 0.3, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-32 text-[10px] text-white/60 truncate">
                      {span.operation}
                    </div>
                    <div className="flex-1 h-5 bg-white/5 rounded relative">
                      <motion.div
                        className="absolute h-full rounded"
                        style={{ 
                          left: `${barStart}%`,
                          width: `${barWidth}%`,
                          backgroundColor: colors[span.name] || '#6b7280'
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isActive ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                      />
                      {isActive && (
                        <span 
                          className="absolute text-[9px] text-white font-medium"
                          style={{ left: `${barStart + barWidth / 2}%`, top: '2px', transform: 'translateX(-50%)' }}
                        >
                          {span.duration}ms
                        </span>
                      )}
                    </div>
                    <div 
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: colors[span.name] || '#6b7280' }}
                    />
                  </motion.div>
                );
              })}

              {/* Legend */}
              <div className="flex flex-wrap gap-2 mt-4 pt-2 border-t border-white/10">
                {[
                  { name: 'order-service', color: '#8B5CF6' },
                  { name: 'auth-service', color: '#10b981' },
                  { name: 'payment-service', color: '#f59e0b' },
                  { name: 'inventory-service', color: '#3b82f6' },
                  { name: 'notification-service', color: '#ec4899' },
                ].map(svc => (
                  <div key={svc.name} className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: svc.color }} />
                    <span className="text-[9px] text-white/60">{svc.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trace details */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Trace Context</h5>
              <div className="space-y-2">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-[10px] text-white/40 mb-1">Trace ID</div>
                  <div className="font-mono text-xs text-primary-400">
                    8a3c60f7d188f8fa79d48d70ca8ca9b5
                  </div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-[10px] text-white/40 mb-1">Root Span ID</div>
                  <div className="font-mono text-xs text-matrix-green-400">
                    b9c7c989f97918e1
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2 bg-white/5 rounded-lg text-center">
                    <div className="text-xl font-bold text-yellow-400">450ms</div>
                    <div className="text-[10px] text-white/40">Total Duration</div>
                  </div>
                  <div className="p-2 bg-white/5 rounded-lg text-center">
                    <div className="text-xl font-bold text-blue-400">8</div>
                    <div className="text-[10px] text-white/40">Spans</div>
                  </div>
                </div>

                <div className="p-3 bg-matrix-green-500/10 rounded-lg border border-matrix-green-500/30 mt-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-matrix-green-400" />
                    <div>
                      <div className="text-xs font-semibold text-matrix-green-400">Critical Path</div>
                      <div className="text-[10px] text-white/60">
                        payment-service → processCard (180ms)
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Key concepts */}
          <div className="grid grid-cols-4 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Context Propagation', desc: 'W3C TraceContext' },
              { label: 'Sampling', desc: 'Head/Tail-based' },
              { label: 'Correlation', desc: 'Logs ↔ Traces' },
              { label: 'Service Maps', desc: 'Auto-generated' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
              >
                <div className="text-xs font-semibold text-blue-400">{item.label}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
