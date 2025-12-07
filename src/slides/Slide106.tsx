import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Cloud, Layers, Globe, Zap, Shield, DollarSign } from 'lucide-react';

const awsInfraCode = `# AWS CDK - TypeScript
import * as cdk from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as ecs from 'aws-cdk-lib/aws-ecs';
import * as elbv2 from 'aws-cdk-lib/aws-elasticloadbalancingv2';

export class AppStack extends cdk.Stack {
  constructor(scope: cdk.App, id: string) {
    super(scope, id);

    // VPC with public/private subnets
    const vpc = new ec2.Vpc(this, 'AppVpc', {
      maxAzs: 3,
      natGateways: 1,
    });

    // ECS Cluster with Fargate
    const cluster = new ecs.Cluster(this, 'Cluster', {
      vpc,
      containerInsights: true,
    });

    // Fargate Service
    const taskDef = new ecs.FargateTaskDefinition(this, 'TaskDef', {
      memoryLimitMiB: 512,
      cpu: 256,
    });

    taskDef.addContainer('app', {
      image: ecs.ContainerImage.fromRegistry('app:latest'),
      portMappings: [{ containerPort: 3000 }],
      logging: ecs.LogDrivers.awsLogs({
        streamPrefix: 'app',
      }),
    });

    const service = new ecs.FargateService(this, 'Service', {
      cluster,
      taskDefinition: taskDef,
      desiredCount: 3,
      assignPublicIp: false,
    });

    // Application Load Balancer
    const alb = new elbv2.ApplicationLoadBalancer(this, 'ALB', {
      vpc,
      internetFacing: true,
    });

    alb.addListener('Listener', {
      port: 443,
      certificates: [cert],
      defaultTargetGroups: [service],
    });
  }
}`;

const gcpPulumiCode = `# Pulumi - GCP with Python
import pulumi
import pulumi_gcp as gcp

# Cloud Run Service
service = gcp.cloudrun.Service("app",
    location="us-central1",
    template=gcp.cloudrun.ServiceTemplateArgs(
        spec=gcp.cloudrun.ServiceTemplateSpecArgs(
            containers=[
                gcp.cloudrun.ServiceTemplateSpecContainerArgs(
                    image="gcr.io/myproject/app:latest",
                    ports=[gcp.cloudrun.ServiceTemplateSpecContainerPortArgs(
                        container_port=8080
                    )],
                    resources=gcp.cloudrun.ServiceTemplateSpecContainerResourcesArgs(
                        limits={
                            "cpu": "2",
                            "memory": "1Gi"
                        }
                    ),
                    envs=[
                        gcp.cloudrun.ServiceTemplateSpecContainerEnvArgs(
                            name="DATABASE_URL",
                            value_from=gcp.cloudrun.ServiceTemplateSpecContainerEnvValueFromArgs(
                                secret_key_ref=gcp.cloudrun.ServiceTemplateSpecContainerEnvValueFromSecretKeyRefArgs(
                                    name="db-url",
                                    key="latest"
                                )
                            )
                        )
                    ]
                )
            ],
            container_concurrency=80
        ),
        metadata=gcp.cloudrun.ServiceTemplateMetadataArgs(
            annotations={
                "autoscaling.knative.dev/maxScale": "10",
                "run.googleapis.com/cloudsql-instances": sql_instance
            }
        )
    ),
    traffics=[gcp.cloudrun.ServiceTrafficArgs(
        percent=100,
        latest_revision=True
    )]
)

# IAM for public access
invoker = gcp.cloudrun.IamMember("invoker",
    service=service.name,
    location=service.location,
    role="roles/run.invoker",
    member="allUsers"
)`;

const azureBicepCode = `// Azure Bicep - Container Apps
param location string = resourceGroup().location
param appName string = 'myapp'

// Container Registry
resource acr 'Microsoft.ContainerRegistry/registries@2023-01-01-preview' = {
  name: '\${appName}acr'
  location: location
  sku: { name: 'Basic' }
  properties: { adminUserEnabled: true }
}

// Container App Environment
resource env 'Microsoft.App/managedEnvironments@2023-05-01' = {
  name: '\${appName}-env'
  location: location
  properties: {
    appLogsConfiguration: {
      destination: 'log-analytics'
      logAnalyticsConfiguration: {
        customerId: logAnalytics.properties.customerId
        sharedKey: logAnalytics.listKeys().primarySharedKey
      }
    }
  }
}

// Container App
resource app 'Microsoft.App/containerApps@2023-05-01' = {
  name: appName
  location: location
  properties: {
    managedEnvironmentId: env.id
    configuration: {
      ingress: {
        external: true
        targetPort: 3000
        transport: 'auto'
      }
      secrets: [
        { name: 'db-connection', value: dbConnection }
      ]
    }
    template: {
      containers: [{
        image: '\${acr.properties.loginServer}/app:latest'
        name: 'app'
        resources: {
          cpu: json('0.5')
          memory: '1Gi'
        }
        env: [{
          name: 'DATABASE_URL'
          secretRef: 'db-connection'
        }]
      }]
      scale: {
        minReplicas: 1
        maxReplicas: 10
        rules: [{
          name: 'http-rule'
          http: { metadata: { concurrentRequests: '100' } }
        }]
      }
    }
  }
}`;

export default function Slide106({ isActive }: { isActive: boolean }) {
  const [activeCloud, setActiveCloud] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveCloud(0);
      return;
    }

    const interval = setInterval(() => {
      setActiveCloud(prev => (prev + 1) % 3);
    }, 2500);

    return () => clearInterval(interval);
  }, [isActive]);

  const clouds = [
    { name: 'AWS', color: '#FF9900', services: ['EC2', 'ECS', 'Lambda', 'S3', 'RDS', 'CloudFront'] },
    { name: 'GCP', color: '#4285F4', services: ['Cloud Run', 'GKE', 'Cloud Functions', 'BigQuery', 'Cloud SQL', 'CDN'] },
    { name: 'Azure', color: '#0078D4', services: ['Container Apps', 'AKS', 'Functions', 'Blob', 'Cosmos DB', 'Front Door'] },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="AWS, GCP, Azure - Infrastructure as Code"
      >
        Cloud Platform Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* AWS CDK */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4" style={{ color: '#FF9900' }} />
            AWS CDK (TypeScript)
          </h4>
          <CodeBlock 
            code={awsInfraCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* GCP Pulumi */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4" style={{ color: '#4285F4' }} />
            GCP Pulumi (Python)
          </h4>
          <CodeBlock 
            code={gcpPulumiCode} 
            language="python" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Azure Bicep */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4" style={{ color: '#0078D4' }} />
            Azure Bicep
          </h4>
          <CodeBlock 
            code={azureBicepCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Cloud Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-neon-pink-400" />
            Cloud Provider Comparison
          </h4>

          <div className="grid grid-cols-3 gap-4">
            {clouds.map((cloud, i) => {
              const isActive = i === activeCloud;
              
              return (
                <motion.div
                  key={cloud.name}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isActive 
                      ? 'border-opacity-100 scale-105 shadow-lg' 
                      : 'border-opacity-30 opacity-70'
                  }`}
                  style={{ 
                    borderColor: cloud.color,
                    boxShadow: isActive ? `0 0 30px ${cloud.color}40` : 'none'
                  }}
                  animate={{ scale: isActive ? 1.02 : 1 }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white"
                      style={{ backgroundColor: cloud.color }}
                    >
                      {cloud.name[0]}
                    </div>
                    <div>
                      <div className="font-bold">{cloud.name}</div>
                      <div className="text-xs text-white/60">
                        {cloud.name === 'AWS' ? 'Market Leader' :
                         cloud.name === 'GCP' ? 'Developer Friendly' :
                         'Enterprise Focus'}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1">
                    {cloud.services.map((service, j) => (
                      <motion.span
                        key={service}
                        className="px-2 py-0.5 text-xs rounded-full"
                        style={{ 
                          backgroundColor: `${cloud.color}20`,
                          color: cloud.color
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + j * 0.05 }}
                      >
                        {service}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Feature comparison */}
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-white/10">
            {[
              { icon: Globe, label: 'Global CDN', aws: 'CloudFront', gcp: 'Cloud CDN', azure: 'Front Door' },
              { icon: Zap, label: 'Serverless', aws: 'Lambda', gcp: 'Cloud Functions', azure: 'Functions' },
              { icon: Shield, label: 'Container', aws: 'ECS/EKS', gcp: 'Cloud Run/GKE', azure: 'AKS/ACA' },
              { icon: DollarSign, label: 'Pricing', aws: 'Pay per use', gcp: 'Sustained use', azure: 'Reserved' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  className="p-3 rounded-lg bg-white/5"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-primary-400" />
                    <span className="text-xs font-semibold">{item.label}</span>
                  </div>
                  <div className="space-y-1 text-[10px]">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FF9900' }} />
                      <span className="text-white/70">{item.aws}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#4285F4' }} />
                      <span className="text-white/70">{item.gcp}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#0078D4' }} />
                      <span className="text-white/70">{item.azure}</span>
                    </div>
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
