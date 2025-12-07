import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { FileCode, Layers, RefreshCw, Shield, Check, AlertTriangle } from 'lucide-react';

const terraformMainCode = `# main.tf - Infrastructure as Code
terraform {
  required_version = ">= 1.5"
  
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  
  backend "s3" {
    bucket         = "terraform-state-prod"
    key            = "app/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-locks"
  }
}

provider "aws" {
  region = var.aws_region
  
  default_tags {
    tags = {
      Environment = var.environment
      ManagedBy   = "Terraform"
      Project     = var.project_name
    }
  }
}

# VPC Module
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "5.1.0"
  
  name = "\${var.project_name}-vpc"
  cidr = var.vpc_cidr
  
  azs             = var.availability_zones
  private_subnets = var.private_subnets
  public_subnets  = var.public_subnets
  
  enable_nat_gateway = true
  single_nat_gateway = var.environment != "production"
  
  enable_dns_hostnames = true
  enable_dns_support   = true
}

# ECS Cluster
resource "aws_ecs_cluster" "main" {
  name = "\${var.project_name}-cluster"
  
  setting {
    name  = "containerInsights"
    value = "enabled"
  }
}`;

const terraformModuleCode = `# modules/app/main.tf
variable "app_name" {}
variable "image_tag" {}
variable "cpu" { default = 256 }
variable "memory" { default = 512 }

resource "aws_ecs_task_definition" "app" {
  family                   = var.app_name
  network_mode             = "awsvpc"
  requires_compatibilities = ["FARGATE"]
  cpu                      = var.cpu
  memory                   = var.memory
  execution_role_arn       = aws_iam_role.execution.arn
  task_role_arn           = aws_iam_role.task.arn

  container_definitions = jsonencode([{
    name  = var.app_name
    image = "\${var.ecr_url}:\${var.image_tag}"
    
    portMappings = [{
      containerPort = 3000
      protocol      = "tcp"
    }]
    
    environment = [
      { name = "NODE_ENV", value = "production" }
    ]
    
    secrets = [
      {
        name      = "DATABASE_URL"
        valueFrom = aws_secretsmanager_secret.db_url.arn
      }
    ]
    
    logConfiguration = {
      logDriver = "awslogs"
      options = {
        "awslogs-group"         = aws_cloudwatch_log_group.app.name
        "awslogs-region"        = var.region
        "awslogs-stream-prefix" = var.app_name
      }
    }
    
    healthCheck = {
      command     = ["CMD-SHELL", "curl -f http://localhost:3000/health || exit 1"]
      interval    = 30
      timeout     = 5
      retries     = 3
      startPeriod = 60
    }
  }])
}

resource "aws_ecs_service" "app" {
  name            = var.app_name
  cluster         = var.cluster_id
  task_definition = aws_ecs_task_definition.app.arn
  desired_count   = var.desired_count
  launch_type     = "FARGATE"

  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }

  network_configuration {
    subnets          = var.private_subnets
    security_groups  = [aws_security_group.app.id]
    assign_public_ip = false
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.app.arn
    container_name   = var.app_name
    container_port   = 3000
  }

  lifecycle {
    ignore_changes = [desired_count]  # Managed by autoscaling
  }
}`;

const terraformWorkflowCode = `# Terraform Workflow Commands

# Initialize working directory
terraform init

# Format code
terraform fmt -recursive

# Validate configuration
terraform validate

# Plan changes (preview)
terraform plan -out=tfplan

# Apply changes
terraform apply tfplan

# Destroy infrastructure
terraform destroy

# Workspace management
terraform workspace new staging
terraform workspace select production
terraform workspace list

# Import existing resources
terraform import aws_s3_bucket.existing bucket-name

# State management
terraform state list
terraform state show aws_ecs_service.app
terraform state mv old.name new.name

# Terragrunt for DRY configs
# terragrunt.hcl
terraform {
  source = "../../modules//app"
}

inputs = {
  environment = "production"
  app_name    = "myapp"
  image_tag   = "v1.2.3"
}

include "root" {
  path = find_in_parent_folders()
}`;

export default function Slide107({ isActive }: { isActive: boolean }) {
  const [planStep, setPlanStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setPlanStep(0);
      return;
    }

    const interval = setInterval(() => {
      setPlanStep(prev => (prev + 1) % 5);
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const planSteps = [
    { name: 'Init', desc: 'Download providers', status: 'complete' },
    { name: 'Validate', desc: 'Check syntax', status: 'complete' },
    { name: 'Plan', desc: 'Preview changes', status: 'running' },
    { name: 'Apply', desc: 'Create resources', status: 'pending' },
    { name: 'Verify', desc: 'Health checks', status: 'pending' },
  ];

  const resources = [
    { type: 'aws_vpc', name: 'main', action: 'create', color: '#10b981' },
    { type: 'aws_ecs_cluster', name: 'app', action: 'create', color: '#10b981' },
    { type: 'aws_ecs_service', name: 'web', action: 'update', color: '#f59e0b' },
    { type: 'aws_lb', name: 'alb', action: 'create', color: '#10b981' },
    { type: 'aws_security_group', name: 'app-sg', action: 'update', color: '#f59e0b' },
    { type: 'aws_route53_record', name: 'app', action: 'create', color: '#10b981' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Declarative Infrastructure Management"
      >
        Terraform Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Main Config */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <FileCode className="w-4 h-4 text-purple-400" />
            Main Configuration
          </h4>
          <CodeBlock 
            code={terraformMainCode} 
            language="hcl" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Module */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-blue-400" />
            Reusable Module
          </h4>
          <CodeBlock 
            code={terraformModuleCode} 
            language="hcl" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Workflow */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-green-400" />
            Workflow & Commands
          </h4>
          <CodeBlock 
            code={terraformWorkflowCode} 
            language="bash" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Terraform Plan Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-2 gap-6">
            {/* Workflow steps */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-neon-pink-400" />
                Terraform Workflow
              </h4>
              <div className="flex items-center justify-between">
                {planSteps.map((step, i) => {
                  const isComplete = i < planStep;
                  const isCurrent = i === planStep;
                  
                  return (
                    <div key={step.name} className="flex-1 relative">
                      <div className="flex flex-col items-center">
                        <motion.div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                            isComplete ? 'bg-matrix-green-500/30 border-2 border-matrix-green-400' :
                            isCurrent ? 'bg-purple-500/30 border-2 border-purple-400' :
                            'bg-white/5 border-2 border-white/20'
                          }`}
                          animate={isCurrent ? { scale: [1, 1.1, 1] } : {}}
                          transition={{ duration: 0.5, repeat: isCurrent ? Infinity : 0 }}
                        >
                          {isComplete ? (
                            <Check className="w-5 h-5 text-matrix-green-400" />
                          ) : isCurrent ? (
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                            >
                              <RefreshCw className="w-5 h-5 text-purple-400" />
                            </motion.div>
                          ) : (
                            <span className="text-white/40">{i + 1}</span>
                          )}
                        </motion.div>
                        <span className={`mt-2 text-xs font-semibold ${
                          isComplete ? 'text-matrix-green-400' :
                          isCurrent ? 'text-purple-400' :
                          'text-white/40'
                        }`}>
                          {step.name}
                        </span>
                        <span className="text-[10px] text-white/40">{step.desc}</span>
                      </div>

                      {i < planSteps.length - 1 && (
                        <div className="absolute top-6 left-1/2 w-full h-0.5 bg-white/10">
                          <motion.div
                            className="h-full bg-purple-400"
                            initial={{ width: 0 }}
                            animate={{ width: isComplete ? '100%' : '0%' }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resource changes */}
            <div>
              <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-yellow-400" />
                Plan: Resource Changes
              </h4>
              <div className="space-y-2 max-h-[120px] overflow-y-auto">
                {resources.map((resource, i) => (
                  <motion.div
                    key={resource.name}
                    className="flex items-center justify-between p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: resource.color }}
                      />
                      <span className="text-xs font-mono text-white/70">{resource.type}</span>
                      <span className="text-xs text-white/40">"{resource.name}"</span>
                    </div>
                    <span
                      className="text-xs px-2 py-0.5 rounded"
                      style={{ 
                        backgroundColor: `${resource.color}20`,
                        color: resource.color
                      }}
                    >
                      {resource.action === 'create' ? '+ create' : '~ update'}
                    </span>
                  </motion.div>
                ))}
              </div>
              <div className="mt-3 p-2 bg-matrix-green-500/10 rounded border border-matrix-green-500/30">
                <div className="text-xs text-matrix-green-400">
                  Plan: 4 to add, 2 to change, 0 to destroy
                </div>
              </div>
            </div>
          </div>

          {/* Key concepts */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'State', desc: 'Track resources', icon: '📊' },
              { label: 'Modules', desc: 'Reusable code', icon: '📦' },
              { label: 'Workspaces', desc: 'Multi-env', icon: '🔀' },
              { label: 'Providers', desc: 'Cloud APIs', icon: '☁️' },
              { label: 'Backends', desc: 'Remote state', icon: '💾' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-500/20"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-lg mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-purple-400">{item.label}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
