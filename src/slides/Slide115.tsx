import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Bell, AlertTriangle, CheckCircle, XCircle, Clock, Shield, Zap } from 'lucide-react';

const prometheusAlertsCode = `# Prometheus Alerting Rules
groups:
  - name: application
    rules:
      # High Error Rate
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
          /
          sum(rate(http_requests_total[5m])) > 0.05
        for: 5m
        labels:
          severity: critical
          team: backend
        annotations:
          summary: "High error rate ({{ $value | humanizePercentage }})"
          description: "Error rate is above 5% for 5 minutes"
          runbook_url: "https://runbooks.example.com/high-error-rate"
          dashboard: "https://grafana/d/errors"
      
      # High Latency
      - alert: HighLatencyP95
        expr: |
          histogram_quantile(0.95,
            sum(rate(http_request_duration_seconds_bucket[5m])) by (le, service)
          ) > 0.5
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "High P95 latency for {{ $labels.service }}"
          description: "P95 latency is {{ $value }}s"
      
      # Pod Memory
      - alert: PodMemoryHigh
        expr: |
          container_memory_usage_bytes / container_spec_memory_limit_bytes > 0.85
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "Pod {{ $labels.pod }} memory at {{ $value | humanizePercentage }}"
      
      # Certificate Expiry
      - alert: CertificateExpiringSoon
        expr: |
          probe_ssl_earliest_cert_expiry - time() < 86400 * 14
        labels:
          severity: warning
        annotations:
          summary: "Certificate expiring in {{ $value | humanizeDuration }}"`;

const alertmanagerCode = `# Alertmanager Configuration
global:
  resolve_timeout: 5m
  smtp_smarthost: 'smtp.example.com:587'
  smtp_from: 'alerts@example.com'
  slack_api_url: 'https://hooks.slack.com/services/xxx'
  pagerduty_url: 'https://events.pagerduty.com/v2/enqueue'

route:
  receiver: 'default'
  group_by: ['alertname', 'severity', 'service']
  group_wait: 30s
  group_interval: 5m
  repeat_interval: 4h
  
  routes:
    # Critical alerts → PagerDuty + Slack
    - match:
        severity: critical
      receiver: 'pagerduty-critical'
      continue: true
    
    - match:
        severity: critical
      receiver: 'slack-critical'
    
    # Warnings → Slack only
    - match:
        severity: warning
      receiver: 'slack-warnings'
      group_wait: 10m
    
    # Team-specific routing
    - match_re:
        team: (frontend|backend)
      receiver: 'team-{{ .Labels.team }}'

receivers:
  - name: 'pagerduty-critical'
    pagerduty_configs:
      - service_key: 'xxx'
        severity: critical
        details:
          firing: '{{ template "pagerduty.default.instances" .Alerts.Firing }}'
  
  - name: 'slack-critical'
    slack_configs:
      - channel: '#alerts-critical'
        color: 'danger'
        title: '🚨 {{ .GroupLabels.alertname }}'
        text: '{{ range .Alerts }}{{ .Annotations.description }}{{ end }}'
        actions:
          - type: button
            text: 'View Dashboard'
            url: '{{ (index .Alerts 0).Annotations.dashboard }}'
  
  - name: 'slack-warnings'
    slack_configs:
      - channel: '#alerts-warnings'
        color: 'warning'

inhibit_rules:
  - source_match:
      severity: 'critical'
    target_match:
      severity: 'warning'
    equal: ['alertname', 'service']`;

const oncallCode = `// On-Call Best Practices

// PagerDuty Integration
import { PagerDuty } from '@pagerduty/client';

const pd = new PagerDuty({ apiKey: process.env.PD_API_KEY });

async function triggerIncident(alert: Alert) {
  await pd.events.enqueue({
    routing_key: process.env.PD_ROUTING_KEY,
    event_action: 'trigger',
    dedup_key: alert.fingerprint, // Prevents duplicates
    payload: {
      summary: alert.summary,
      severity: alert.severity as 'critical' | 'error' | 'warning',
      source: alert.source,
      component: alert.service,
      custom_details: {
        runbook_url: alert.runbookUrl,
        dashboard_url: alert.dashboardUrl,
        affected_users: alert.affectedUsers,
      },
    },
    links: [
      { href: alert.dashboardUrl, text: 'Dashboard' },
      { href: alert.runbookUrl, text: 'Runbook' },
    ],
  });
}

// Escalation Policy Example
// 1. 0-5 min: Primary on-call (push + SMS)
// 2. 5-15 min: Secondary on-call
// 3. 15-30 min: Team lead + call
// 4. 30+ min: Engineering manager

// Post-Incident Review Checklist
// ✓ Timeline of events
// ✓ Root cause analysis
// ✓ Impact assessment
// ✓ Detection time (MTTD)
// ✓ Resolution time (MTTR)
// ✓ Action items with owners
// ✓ What went well
// ✓ What could be improved`;

export default function Slide115({ isActive }: { isActive: boolean }) {
  const [alerts, setAlerts] = useState<Array<{
    name: string;
    severity: 'critical' | 'warning' | 'info';
    status: 'firing' | 'resolved';
    time: string;
  }>>([]);

  useEffect(() => {
    if (!isActive) {
      setAlerts([]);
      return;
    }

    const alertTypes = [
      { name: 'HighErrorRate', severity: 'critical' as const },
      { name: 'HighLatencyP95', severity: 'warning' as const },
      { name: 'PodMemoryHigh', severity: 'warning' as const },
      { name: 'DiskSpaceLow', severity: 'info' as const },
    ];

    const interval = setInterval(() => {
      const type = alertTypes[Math.floor(Math.random() * alertTypes.length)];
      const status = Math.random() > 0.3 ? 'firing' : 'resolved';
      
      setAlerts(prev => [...prev.slice(-4), {
        name: type.name,
        severity: type.severity,
        status: status as 'firing' | 'resolved',
        time: new Date().toLocaleTimeString(),
      }]);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'warning': return '#f59e0b';
      case 'info': return '#3b82f6';
      default: return '#6b7280';
    }
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Prometheus Alerts, PagerDuty & On-Call"
      >
        Alerting & Incident Response
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Prometheus Rules */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-red-400" />
            Prometheus Alert Rules
          </h4>
          <CodeBlock 
            code={prometheusAlertsCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Alertmanager */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-orange-400" />
            Alertmanager Config
          </h4>
          <CodeBlock 
            code={alertmanagerCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* On-Call */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            On-Call & Incidents
          </h4>
          <CodeBlock 
            code={oncallCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Alert Dashboard */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Alert feed */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 text-neon-pink-400" />
                Live Alert Feed
              </h4>

              <div className="space-y-2 h-[140px] overflow-hidden">
                {alerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      alert.status === 'firing' ? 'bg-red-500/10 border border-red-500/30' : 'bg-matrix-green-500/10 border border-matrix-green-500/30'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="flex items-center gap-3">
                      {alert.status === 'firing' ? (
                        <XCircle className="w-5 h-5 text-red-400" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-matrix-green-400" />
                      )}
                      <div>
                        <div className="text-sm font-medium">{alert.name}</div>
                        <div className="text-xs text-white/50">{alert.time}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span 
                        className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase"
                        style={{ 
                          backgroundColor: `${getSeverityColor(alert.severity)}20`,
                          color: getSeverityColor(alert.severity)
                        }}
                      >
                        {alert.severity}
                      </span>
                      <span className={`text-xs font-semibold ${
                        alert.status === 'firing' ? 'text-red-400' : 'text-matrix-green-400'
                      }`}>
                        {alert.status}
                      </span>
                    </div>
                  </motion.div>
                ))}
                {alerts.length === 0 && (
                  <div className="text-center text-white/40 py-8">
                    <Bell className="w-8 h-8 mx-auto mb-2 animate-pulse" />
                    <div className="text-sm">Waiting for alerts...</div>
                  </div>
                )}
              </div>
            </div>

            {/* Escalation flow */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-400" />
                Escalation Policy
              </h4>

              <div className="space-y-2">
                {[
                  { time: '0-5 min', action: 'Primary On-Call', channels: ['Push', 'SMS'] },
                  { time: '5-15 min', action: 'Secondary On-Call', channels: ['Push', 'SMS', 'Call'] },
                  { time: '15-30 min', action: 'Team Lead', channels: ['Call'] },
                  { time: '30+ min', action: 'Engineering Manager', channels: ['Call'] },
                ].map((step, i) => (
                  <motion.div
                    key={step.time}
                    className="flex items-center gap-4 p-3 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="w-20 text-xs font-mono text-primary-400">{step.time}</div>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{step.action}</div>
                      <div className="flex gap-1 mt-1">
                        {step.channels.map(ch => (
                          <span key={ch} className="text-[9px] px-1.5 py-0.5 bg-white/10 rounded">
                            {ch}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'MTTD', value: '2.5 min', desc: 'Mean Time to Detect' },
              { label: 'MTTR', value: '15 min', desc: 'Mean Time to Resolve' },
              { label: 'Alert Rate', value: '12/day', desc: 'Daily average' },
              { label: 'False Positive', value: '8%', desc: 'Noise ratio' },
              { label: 'Coverage', value: '94%', desc: 'Services monitored' },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-lg font-bold text-orange-400">{metric.value}</div>
                <div className="text-xs font-semibold">{metric.label}</div>
                <div className="text-[9px] text-white/50">{metric.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
