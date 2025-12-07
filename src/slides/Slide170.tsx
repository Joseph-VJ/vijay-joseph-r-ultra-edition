import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { GitBranch, Database, Cpu, Boxes, BarChart, Server, Play, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

const mlOpsCode = `// MLOps Pipeline with MLflow & Kubernetes

import mlflow
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, f1_score

# 1. Experiment Tracking
mlflow.set_experiment("fraud-detection")

with mlflow.start_run(run_name="rf-baseline"):
    # Log parameters
    params = {
        "n_estimators": 100,
        "max_depth": 10,
        "min_samples_split": 5,
    }
    mlflow.log_params(params)
    
    # Train model
    model = RandomForestClassifier(**params)
    model.fit(X_train, y_train)
    
    # Log metrics
    y_pred = model.predict(X_test)
    mlflow.log_metric("accuracy", accuracy_score(y_test, y_pred))
    mlflow.log_metric("f1_score", f1_score(y_test, y_pred))
    
    # Log model artifact
    mlflow.sklearn.log_model(model, "model")
    
    # Register model
    mlflow.register_model(
        f"runs:/{mlflow.active_run().info.run_id}/model",
        "fraud-detection-model"
    )

# 2. Model versioning
client = mlflow.tracking.MlflowClient()
client.transition_model_version_stage(
    name="fraud-detection-model",
    version=1,
    stage="Production"
)`;

const kubeflowCode = `# Kubeflow Pipeline for ML Workflows

from kfp import dsl
from kfp.components import create_component_from_func

@dsl.component
def preprocess_data(
    data_path: str, 
    output_path: str
) -> str:
    import pandas as pd
    
    df = pd.read_csv(data_path)
    # Data cleaning & feature engineering
    df_clean = df.dropna()
    df_clean = df_clean.drop_duplicates()
    
    # Feature scaling
    from sklearn.preprocessing import StandardScaler
    scaler = StandardScaler()
    df_clean[['amount', 'time']] = scaler.fit_transform(
        df_clean[['amount', 'time']]
    )
    
    df_clean.to_csv(output_path, index=False)
    return output_path

@dsl.component
def train_model(
    data_path: str,
    model_path: str
) -> str:
    import joblib
    from sklearn.ensemble import GradientBoostingClassifier
    
    # Load data
    df = pd.read_csv(data_path)
    X = df.drop('label', axis=1)
    y = df['label']
    
    # Train
    model = GradientBoostingClassifier()
    model.fit(X, y)
    
    # Save model
    joblib.dump(model, model_path)
    return model_path

@dsl.component  
def deploy_model(model_path: str) -> str:
    # Deploy to Kubernetes via Seldon/KServe
    from kubernetes import client, config
    
    deployment = {
        "apiVersion": "serving.kserve.io/v1beta1",
        "kind": "InferenceService",
        "metadata": {"name": "fraud-detector"},
        "spec": {
            "predictor": {
                "sklearn": {
                    "storageUri": model_path
                }
            }
        }
    }
    
    config.load_incluster_config()
    api = client.CustomObjectsApi()
    api.create_namespaced_custom_object(
        group="serving.kserve.io",
        version="v1beta1",
        namespace="ml-serving",
        plural="inferenceservices",
        body=deployment
    )
    
    return "deployed"

@dsl.pipeline(name="ml-training-pipeline")
def ml_pipeline(data_source: str):
    preprocess = preprocess_data(data_path=data_source)
    train = train_model(data_path=preprocess.output)
    deploy = deploy_model(model_path=train.output)`;

interface PipelineStage {
  name: string;
  status: 'pending' | 'running' | 'success' | 'failed';
  duration: string;
}

export default function Slide170({ isActive }: { isActive: boolean }) {
  const [stages, setStages] = useState<PipelineStage[]>([
    { name: 'Data Ingestion', status: 'pending', duration: '0s' },
    { name: 'Preprocessing', status: 'pending', duration: '0s' },
    { name: 'Feature Eng', status: 'pending', duration: '0s' },
    { name: 'Training', status: 'pending', duration: '0s' },
    { name: 'Validation', status: 'pending', duration: '0s' },
    { name: 'Deployment', status: 'pending', duration: '0s' },
  ]);
  const [currentStage, setCurrentStage] = useState(-1);

  useEffect(() => {
    if (!isActive) {
      setStages(s => s.map(stage => ({ ...stage, status: 'pending', duration: '0s' })));
      setCurrentStage(-1);
      return;
    }

    let stage = 0;
    const durations = ['2.3s', '5.1s', '3.8s', '45.2s', '8.7s', '12.4s'];
    
    const interval = setInterval(() => {
      if (stage < stages.length) {
        setStages(prev => {
          const updated = [...prev];
          if (stage > 0) {
            updated[stage - 1].status = 'success';
          }
          updated[stage].status = 'running';
          updated[stage].duration = durations[stage];
          return updated;
        });
        setCurrentStage(stage);
        stage++;
      } else if (stage === stages.length) {
        setStages(prev => {
          const updated = [...prev];
          updated[stage - 1].status = 'success';
          return updated;
        });
        clearInterval(interval);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [isActive, stages.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="MLflow, Kubeflow & Production Pipelines">
        MLOps Architecture
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* MLflow */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <BarChart className="w-4 h-4 text-blue-400" />
            MLflow Experiment Tracking
          </h4>
          <CodeBlock code={mlOpsCode} language="python" showLineNumbers={false} />
        </GlassCard>

        {/* Kubeflow */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Boxes className="w-4 h-4 text-orange-400" />
            Kubeflow Pipelines
          </h4>
          <CodeBlock code={kubeflowCode} language="python" showLineNumbers={false} />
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
            {/* Pipeline Visualization */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <GitBranch className="w-4 h-4 text-matrix-400" />
                ML Pipeline Execution
              </h5>

              <div className="flex items-center gap-2">
                {stages.map((stage, i) => (
                  <motion.div
                    key={stage.name}
                    className="flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.div
                      className={`p-3 rounded-lg border-2 text-center ${
                        stage.status === 'success'
                          ? 'bg-green-500/20 border-green-500'
                          : stage.status === 'running'
                          ? 'bg-blue-500/20 border-blue-500'
                          : stage.status === 'failed'
                          ? 'bg-red-500/20 border-red-500'
                          : 'bg-white/5 border-white/20'
                      }`}
                      animate={stage.status === 'running' ? {
                        boxShadow: ['0 0 10px rgba(59, 130, 246, 0.3)', '0 0 20px rgba(59, 130, 246, 0.5)', '0 0 10px rgba(59, 130, 246, 0.3)'],
                      } : {}}
                      transition={{ duration: 0.5, repeat: stage.status === 'running' ? Infinity : 0 }}
                    >
                      <div className="flex justify-center mb-1">
                        {stage.status === 'success' ? (
                          <CheckCircle className="w-4 h-4 text-green-400" />
                        ) : stage.status === 'running' ? (
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                          >
                            <Play className="w-4 h-4 text-blue-400" />
                          </motion.div>
                        ) : stage.status === 'failed' ? (
                          <AlertTriangle className="w-4 h-4 text-red-400" />
                        ) : (
                          <Clock className="w-4 h-4 text-white/40" />
                        )}
                      </div>
                      <div className={`text-[9px] font-semibold ${
                        stage.status === 'success' ? 'text-green-400' :
                        stage.status === 'running' ? 'text-blue-400' :
                        stage.status === 'failed' ? 'text-red-400' : 'text-white/40'
                      }`}>
                        {stage.name}
                      </div>
                      <div className="text-[8px] text-white/30">{stage.duration}</div>
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* MLOps Components */}
              <div className="mt-4 grid grid-cols-4 gap-3">
                {[
                  { name: 'Data Store', icon: <Database className="w-4 h-4" />, iconClass: 'text-blue-400', items: ['S3', 'GCS', 'DVC'] },
                  { name: 'Compute', icon: <Cpu className="w-4 h-4" />, iconClass: 'text-orange-400', items: ['GPU Cluster', 'Spot', 'TPU'] },
                  { name: 'Tracking', icon: <BarChart className="w-4 h-4" />, iconClass: 'text-green-400', items: ['MLflow', 'W&B', 'Neptune'] },
                  { name: 'Serving', icon: <Server className="w-4 h-4" />, iconClass: 'text-violet-400', items: ['KServe', 'Seldon', 'TFServing'] },
                ].map((component, i) => (
                  <motion.div
                    key={component.name}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className={`flex items-center gap-2 mb-1 ${component.iconClass}`}>
                      {component.icon}
                      <span className="text-[10px] font-semibold">{component.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {component.items.map(item => (
                        <span key={item} className="text-[8px] px-1 py-0.5 rounded bg-white/10 text-white/50">
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* MLOps Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Boxes className="w-4 h-4 text-pink-400" />
                MLOps Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { practice: 'Version Control', desc: 'Data, code, models', status: 'essential' },
                  { practice: 'Experiment Tracking', desc: 'Params, metrics, artifacts', status: 'essential' },
                  { practice: 'Automated Testing', desc: 'Unit, integration, model tests', status: 'essential' },
                  { practice: 'CI/CD for ML', desc: 'Automated retraining', status: 'advanced' },
                  { practice: 'Model Monitoring', desc: 'Drift detection, alerts', status: 'advanced' },
                  { practice: 'Feature Store', desc: 'Reusable features', status: 'optional' },
                ].map((item, i) => (
                  <motion.div
                    key={item.practice}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div>
                      <div className="text-[10px] font-semibold text-white/80">{item.practice}</div>
                      <div className="text-[8px] text-white/40">{item.desc}</div>
                    </div>
                    <span className={`text-[7px] px-1 py-0.5 rounded ${
                      item.status === 'essential' ? 'bg-green-500/20 text-green-400' :
                      item.status === 'advanced' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-white/10 text-white/50'
                    }`}>
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-orange-500/10 border border-orange-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-orange-400 font-semibold mb-1">ML System Debt</div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Only ~5% is ML code</li>
                  <li>• 95% is infrastructure</li>
                  <li>• Data quality is critical</li>
                  <li>• Monitoring is essential</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
