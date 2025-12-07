import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { DollarSign, TrendingUp, Cloud, Zap, AlertTriangle, BarChart } from 'lucide-react';

const costOptimizationCode = `// AWS Cost Optimization Strategies

// 1. Right-sizing instances
// Use AWS Compute Optimizer recommendations
aws compute-optimizer get-ec2-instance-recommendations

// 2. Reserved Instances / Savings Plans
// 1-year No Upfront: ~40% savings
// 3-year All Upfront: ~70% savings
{
  "SavingsPlansPurchaseRecommendation": {
    "PaymentOption": "No Upfront",
    "TermInYears": "1",
    "SavingsPlansType": "Compute",
    "AccountScope": "Linked",
    "LookbackPeriodInDays": "SIXTY_DAYS"
  }
}

// 3. Spot Instances for non-critical workloads
// Up to 90% cost reduction
{
  "LaunchTemplateConfig": {
    "LaunchTemplateSpecification": {
      "LaunchTemplateName": "worker-template"
    },
    "Overrides": [
      { "InstanceType": "m5.large" },
      { "InstanceType": "m5a.large" },
      { "InstanceType": "m4.large" }
    ]
  },
  "SpotOptions": {
    "AllocationStrategy": "capacity-optimized",
    "InstanceInterruptionBehavior": "terminate"
  }
}

// 4. Auto-scaling based on demand
{
  "PolicyType": "TargetTrackingScaling",
  "TargetTrackingConfiguration": {
    "TargetValue": 70.0,
    "PredefinedMetricSpecification": {
      "PredefinedMetricType": "ASGAverageCPUUtilization"
    },
    "ScaleInCooldown": 300,
    "ScaleOutCooldown": 60
  }
}`;

const finopsCode = `// FinOps Cloud Cost Management

import { CostExplorer } from '@aws-sdk/client-cost-explorer';

const ce = new CostExplorer({ region: 'us-east-1' });

// Get cost breakdown by service
async function getServiceCosts(startDate: string, endDate: string) {
  const response = await ce.getCostAndUsage({
    TimePeriod: { Start: startDate, End: endDate },
    Granularity: 'MONTHLY',
    Metrics: ['BlendedCost', 'UnblendedCost', 'UsageQuantity'],
    GroupBy: [
      { Type: 'DIMENSION', Key: 'SERVICE' },
      { Type: 'TAG', Key: 'Environment' },
    ],
    Filter: {
      Not: {
        Dimensions: {
          Key: 'RECORD_TYPE',
          Values: ['Credit', 'Refund'],
        },
      },
    },
  });
  
  return response.ResultsByTime;
}

// Cost anomaly detection
async function getCostAnomalies() {
  const response = await ce.getAnomalies({
    DateInterval: {
      StartDate: '2024-01-01',
      EndDate: '2024-12-31',
    },
    TotalImpact: {
      NumericOperator: 'GREATER_THAN',
      StartValue: 100, // Alert if impact > $100
    },
  });
  
  return response.Anomalies;
}

// Budget alerts
const budget = {
  BudgetName: 'MonthlySpend',
  BudgetLimit: { Amount: '10000', Unit: 'USD' },
  BudgetType: 'COST',
  TimeUnit: 'MONTHLY',
  CostFilters: {
    TagKeyValue: ['Environment$production'],
  },
  NotificationsWithSubscribers: [{
    Notification: {
      NotificationType: 'ACTUAL',
      ComparisonOperator: 'GREATER_THAN',
      Threshold: 80, // Alert at 80% of budget
    },
    Subscribers: [{
      SubscriptionType: 'EMAIL',
      Address: 'team@example.com',
    }],
  }],
};`;

const resourceTaggingCode = `# Resource Tagging Strategy
# Enables cost allocation and governance

# Required tags for all resources
required_tags:
  - Environment: production | staging | development
  - Team: backend | frontend | devops | data
  - Project: project-name
  - CostCenter: CC-12345
  - Owner: email@company.com
  - ManagedBy: terraform | manual | cdk

# Terraform tagging
resource "aws_instance" "app" {
  ami           = "ami-12345"
  instance_type = "t3.medium"

  tags = merge(local.common_tags, {
    Name        = "app-server"
    Application = "api"
  })
}

locals {
  common_tags = {
    Environment = var.environment
    Team        = "backend"
    Project     = "ecommerce"
    CostCenter  = "CC-12345"
    ManagedBy   = "terraform"
  }
}

# Tag enforcement with AWS Config
resource "aws_config_config_rule" "required_tags" {
  name = "required-tags"

  source {
    owner             = "AWS"
    source_identifier = "REQUIRED_TAGS"
  }

  input_parameters = jsonencode({
    tag1Key   = "Environment"
    tag2Key   = "Team"
    tag3Key   = "CostCenter"
  })
}

# Cost allocation report by tag
# AWS Cost Explorer > Cost allocation tags
# Enable: Environment, Team, Project`;

export default function Slide116({ isActive }: { isActive: boolean }) {
  const [costs, setCosts] = useState({
    compute: 4200,
    storage: 1800,
    network: 950,
    database: 2100,
    other: 750,
  });

  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      setCosts({
        compute: 4000 + Math.random() * 500,
        storage: 1700 + Math.random() * 300,
        network: 850 + Math.random() * 200,
        database: 2000 + Math.random() * 300,
        other: 650 + Math.random() * 200,
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const totalCost = Object.values(costs).reduce((a, b) => a + b, 0);
  const budget = 12000;
  const budgetPercentage = (totalCost / budget) * 100;

  const costBreakdown = [
    { name: 'Compute (EC2/ECS)', value: costs.compute, color: '#8B5CF6' },
    { name: 'Storage (S3/EBS)', value: costs.storage, color: '#10b981' },
    { name: 'Database (RDS)', value: costs.database, color: '#3b82f6' },
    { name: 'Network (VPC/CF)', value: costs.network, color: '#f59e0b' },
    { name: 'Other', value: costs.other, color: '#6b7280' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="FinOps, Tagging & Cost Optimization"
      >
        Cloud Cost Management
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Cost Optimization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-green-400" />
            Cost Optimization
          </h4>
          <CodeBlock 
            code={costOptimizationCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* FinOps */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-yellow-400" />
            FinOps Practices
          </h4>
          <CodeBlock 
            code={finopsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Tagging */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-blue-400" />
            Resource Tagging
          </h4>
          <CodeBlock 
            code={resourceTaggingCode} 
            language="yaml" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Cost Dashboard */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <BarChart className="w-4 h-4 text-neon-pink-400" />
            Live Cost Dashboard
          </h4>

          <div className="grid grid-cols-3 gap-6">
            {/* Budget gauge */}
            <div className="flex flex-col items-center">
              <h5 className="text-xs font-medium text-white/60 mb-3">Monthly Budget</h5>
              <div className="relative">
                <svg width="140" height="140" viewBox="0 0 140 140">
                  <circle
                    cx="70"
                    cy="70"
                    r="60"
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="12"
                  />
                  <motion.circle
                    cx="70"
                    cy="70"
                    r="60"
                    fill="none"
                    stroke={budgetPercentage > 90 ? '#ef4444' : budgetPercentage > 75 ? '#f59e0b' : '#10b981'}
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * Math.min(budgetPercentage, 100)) / 100}
                    transform="rotate(-90 70 70)"
                  />
                  <text
                    x="70"
                    y="65"
                    textAnchor="middle"
                    className="fill-white text-2xl font-bold"
                  >
                    ${(totalCost / 1000).toFixed(1)}k
                  </text>
                  <text
                    x="70"
                    y="85"
                    textAnchor="middle"
                    className="fill-white/50 text-xs"
                  >
                    of ${budget / 1000}k budget
                  </text>
                </svg>
              </div>
              <div className={`mt-2 px-3 py-1 rounded-full text-xs font-semibold ${
                budgetPercentage > 90 ? 'bg-red-500/20 text-red-400' :
                budgetPercentage > 75 ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-matrix-green-500/20 text-matrix-green-400'
              }`}>
                {budgetPercentage.toFixed(0)}% utilized
              </div>
            </div>

            {/* Cost breakdown */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Cost by Service</h5>
              <div className="space-y-2">
                {costBreakdown.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-white/70">{item.name}</span>
                      <span className="font-mono" style={{ color: item.color }}>
                        ${item.value.toFixed(0)}
                      </span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ 
                          backgroundColor: item.color,
                          width: `${(item.value / totalCost) * 100}%`
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Savings opportunities */}
            <div>
              <h5 className="text-xs font-medium text-white/60 mb-3">Savings Opportunities</h5>
              <div className="space-y-2">
                {[
                  { action: 'Reserved Instances', savings: '$1,200/mo', impact: 'high' },
                  { action: 'Right-size EC2', savings: '$450/mo', impact: 'medium' },
                  { action: 'Spot for workers', savings: '$380/mo', impact: 'medium' },
                  { action: 'Delete unused EBS', savings: '$120/mo', impact: 'low' },
                  { action: 'S3 Lifecycle rules', savings: '$95/mo', impact: 'low' },
                ].map((opp, i) => (
                  <motion.div
                    key={opp.action}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-xs">{opp.action}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-matrix-green-400">{opp.savings}</span>
                      <span className={`w-2 h-2 rounded-full ${
                        opp.impact === 'high' ? 'bg-red-400' :
                        opp.impact === 'medium' ? 'bg-yellow-400' :
                        'bg-green-400'
                      }`} />
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 p-2 bg-matrix-green-500/10 rounded border border-matrix-green-500/30">
                <div className="text-xs text-matrix-green-400 font-semibold">
                  Potential Savings: $2,245/mo
                </div>
              </div>
            </div>
          </div>

          {/* Key practices */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Tag Everything', icon: '🏷️' },
              { label: 'Reserved Capacity', icon: '📅' },
              { label: 'Auto-scaling', icon: '📈' },
              { label: 'Budget Alerts', icon: '🔔' },
              { label: 'Regular Review', icon: '📊' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-lg mb-1">{item.icon}</div>
                <div className="text-[10px] font-semibold text-green-400">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
