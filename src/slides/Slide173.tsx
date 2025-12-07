import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Scale, Shield, AlertTriangle, Users, Eye, Brain, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

const biasDetectionCode = `// AI Bias Detection & Mitigation

import numpy as np
from aif360.datasets import BinaryLabelDataset
from aif360.metrics import BinaryLabelDatasetMetric
from aif360.algorithms.preprocessing import Reweighing

# 1. Load and analyze dataset for bias
dataset = BinaryLabelDataset(
    df=credit_df,
    label_names=['approved'],
    protected_attribute_names=['gender', 'race']
)

# 2. Measure fairness metrics
metric = BinaryLabelDatasetMetric(
    dataset,
    unprivileged_groups=[{'gender': 0}],  # Female
    privileged_groups=[{'gender': 1}]       # Male
)

print(f"Disparate Impact: {metric.disparate_impact():.3f}")
print(f"Statistical Parity: {metric.statistical_parity_difference():.3f}")
# Goal: Disparate Impact ≈ 1.0, Statistical Parity ≈ 0

# 3. Mitigate bias with reweighing
reweigh = Reweighing(
    unprivileged_groups=[{'gender': 0}],
    privileged_groups=[{'gender': 1}]
)
dataset_fair = reweigh.fit_transform(dataset)

# 4. Post-processing: Calibrated equalized odds
from aif360.algorithms.postprocessing import CalibratedEqOddsPostprocessing

cpp = CalibratedEqOddsPostprocessing(
    unprivileged_groups=[{'gender': 0}],
    privileged_groups=[{'gender': 1}]
)
dataset_pred_fair = cpp.fit_predict(dataset_true, dataset_pred)`;

const responsibleAICode = `// Responsible AI Implementation

interface AIDecision {
  prediction: string;
  confidence: number;
  explanation: string[];
  riskFactors: string[];
}

// 1. Explainable AI with SHAP values
async function explainDecision(
  model: Model,
  input: Features
): Promise<AIDecision> {
  const prediction = await model.predict(input);
  
  // Calculate feature importance
  const shap = await calculateSHAPValues(model, input);
  const topFactors = shap
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))
    .slice(0, 5);
  
  return {
    prediction: prediction.label,
    confidence: prediction.probability,
    explanation: topFactors.map(f => 
      \`\${f.feature}: \${f.value > 0 ? '+' : ''}\${f.value.toFixed(2)}\`
    ),
    riskFactors: identifyRisks(prediction, input),
  };
}

// 2. Human-in-the-loop for high-stakes decisions
async function makeDecision(input: Features): Promise<Decision> {
  const aiDecision = await explainDecision(model, input);
  
  // Flag for human review if:
  // - Low confidence
  // - High-stakes decision  
  // - Edge case detected
  if (
    aiDecision.confidence < 0.85 ||
    aiDecision.riskFactors.length > 0 ||
    isHighStakes(input)
  ) {
    return {
      ...aiDecision,
      requiresHumanReview: true,
      reviewReason: 'Confidence below threshold',
    };
  }
  
  return { ...aiDecision, requiresHumanReview: false };
}

// 3. Audit logging for accountability
async function logDecision(decision: AIDecision, context: Context) {
  await auditLog.create({
    timestamp: new Date(),
    modelVersion: model.version,
    input: sanitize(context.input),
    output: decision,
    userId: context.userId,
    explanationHash: hash(decision.explanation),
  });
}`;

interface EthicsItem {
  principle: string;
  status: 'good' | 'warning' | 'critical';
  description: string;
}

export default function Slide173({ isActive }: { isActive: boolean }) {
  const [biasScore, setBiasScore] = useState(0.65);
  const [fairnessScore, setFairnessScore] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setBiasScore(0.65);
      setFairnessScore(0);
      return;
    }

    // Animate bias mitigation
    const biasInterval = setInterval(() => {
      setBiasScore(prev => {
        const target = 0.98;
        const next = prev + (target - prev) * 0.1;
        if (Math.abs(next - target) < 0.01) {
          clearInterval(biasInterval);
          return target;
        }
        return next;
      });
    }, 100);

    const fairnessInterval = setInterval(() => {
      setFairnessScore(prev => {
        if (prev >= 100) {
          clearInterval(fairnessInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => {
      clearInterval(biasInterval);
      clearInterval(fairnessInterval);
    };
  }, [isActive]);

  const ethicsItems: EthicsItem[] = [
    { principle: 'Transparency', status: 'good', description: 'Explainable decisions' },
    { principle: 'Fairness', status: 'warning', description: 'Equal treatment across groups' },
    { principle: 'Accountability', status: 'good', description: 'Clear responsibility chain' },
    { principle: 'Privacy', status: 'good', description: 'Data protection compliance' },
    { principle: 'Safety', status: 'warning', description: 'Harm prevention measures' },
    { principle: 'Human Control', status: 'good', description: 'Override capabilities' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Responsible AI, Bias Detection & Mitigation">
        AI Ethics & Fairness
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Bias Detection */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Scale className="w-4 h-4 text-yellow-400" />
            Bias Detection & Mitigation
          </h4>
          <CodeBlock code={biasDetectionCode} language="python" showLineNumbers={false} />
        </GlassCard>

        {/* Responsible AI */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Shield className="w-4 h-4 text-green-400" />
            Responsible AI Implementation
          </h4>
          <CodeBlock code={responsibleAICode} language="typescript" showLineNumbers={false} />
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
            {/* Bias Metrics */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Scale className="w-4 h-4 text-violet-400" />
                Fairness Metrics Dashboard
              </h5>

              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Disparate Impact */}
                <div className="p-3 rounded-lg bg-gray-900/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-white/60">Disparate Impact</span>
                    <span className={`text-sm font-bold ${biasScore > 0.8 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {biasScore.toFixed(2)}
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${biasScore > 0.8 ? 'bg-green-500' : 'bg-yellow-500'}`}
                      animate={{ width: `${biasScore * 100}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[8px] text-white/40">
                    <span>Biased (0)</span>
                    <span>Fair (1.0)</span>
                  </div>
                </div>

                {/* Fairness Score */}
                <div className="p-3 rounded-lg bg-gray-900/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] text-white/60">Overall Fairness</span>
                    <span className={`text-sm font-bold ${fairnessScore > 80 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {fairnessScore}%
                    </span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${fairnessScore > 80 ? 'bg-green-500' : 'bg-yellow-500'}`}
                      animate={{ width: `${fairnessScore}%` }}
                    />
                  </div>
                  <div className="mt-1 flex justify-between text-[8px] text-white/40">
                    <span>0%</span>
                    <span>100%</span>
                  </div>
                </div>
              </div>

              {/* Group Comparison */}
              <div className="p-3 rounded-lg bg-gray-900/50">
                <div className="text-[9px] text-white/40 mb-3">Prediction Rate by Protected Group</div>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { group: 'Group A', before: 78, after: 72 },
                    { group: 'Group B', before: 45, after: 68 },
                    { group: 'Group C', before: 82, after: 74 },
                    { group: 'Group D', before: 52, after: 70 },
                  ].map((item, i) => (
                    <motion.div
                      key={item.group}
                      className="text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                    >
                      <div className="text-[10px] text-white/60 mb-2">{item.group}</div>
                      <div className="flex justify-center gap-2 h-[60px] items-end">
                        <motion.div
                          className="w-6 bg-red-500/50 rounded-t"
                          initial={{ height: 0 }}
                          animate={{ height: `${item.before * 0.6}px` }}
                          transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
                        />
                        <motion.div
                          className="w-6 bg-green-500/50 rounded-t"
                          initial={{ height: 0 }}
                          animate={{ height: `${item.after * 0.6}px` }}
                          transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                        />
                      </div>
                      <div className="flex justify-center gap-2 mt-1">
                        <span className="text-[7px] text-red-400">{item.before}%</span>
                        <span className="text-[7px] text-green-400">{item.after}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="flex justify-center gap-4 mt-2 text-[8px]">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-red-500/50 rounded" /> Before</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 bg-green-500/50 rounded" /> After Mitigation</span>
                </div>
              </div>
            </div>

            {/* Ethics Checklist */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Brain className="w-4 h-4 text-pink-400" />
                AI Ethics Checklist
              </h5>

              <div className="space-y-2">
                {ethicsItems.map((item, i) => (
                  <motion.div
                    key={item.principle}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      {item.status === 'good' ? (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      ) : item.status === 'warning' ? (
                        <AlertTriangle className="w-3 h-3 text-yellow-400" />
                      ) : (
                        <XCircle className="w-3 h-3 text-red-400" />
                      )}
                      <div>
                        <div className="text-[10px] font-semibold text-white/80">{item.principle}</div>
                        <div className="text-[8px] text-white/40">{item.description}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-yellow-500/10 border border-yellow-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-yellow-400 font-semibold mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Key Considerations
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Always include human oversight</li>
                  <li>• Document model limitations</li>
                  <li>• Regular bias audits</li>
                  <li>• Clear appeal processes</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
