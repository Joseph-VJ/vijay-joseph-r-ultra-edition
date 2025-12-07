import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Brain, Cpu, BarChart, ArrowRight, Database, Layers, Settings, Upload, Server, Play } from 'lucide-react';

const fineTuningCode = `// Fine-Tuning LLMs with OpenAI

import OpenAI from 'openai';
import fs from 'fs';

const openai = new OpenAI();

// 1. Prepare training data (JSONL format)
const trainingData = [
  {
    messages: [
      { role: "system", content: "You are a coding assistant" },
      { role: "user", content: "How do I create a React hook?" },
      { role: "assistant", content: "Here's how to create a custom React hook..." }
    ]
  },
  // ... more examples (minimum 10, recommended 50-100)
];

// Write to JSONL file
fs.writeFileSync(
  'training_data.jsonl',
  trainingData.map(d => JSON.stringify(d)).join('\\n')
);

// 2. Upload training file
const file = await openai.files.create({
  file: fs.createReadStream('training_data.jsonl'),
  purpose: 'fine-tune',
});

// 3. Create fine-tuning job
const fineTune = await openai.fineTuning.jobs.create({
  training_file: file.id,
  model: 'gpt-3.5-turbo',
  hyperparameters: {
    n_epochs: 3, // Number of training epochs
  },
  suffix: 'my-custom-model', // Optional custom name
});

// 4. Monitor training progress
const job = await openai.fineTuning.jobs.retrieve(fineTune.id);
console.log('Status:', job.status);
console.log('Fine-tuned model:', job.fine_tuned_model);

// 5. Use fine-tuned model
const response = await openai.chat.completions.create({
  model: job.fine_tuned_model!, // ft:gpt-3.5-turbo:org:my-custom-model:id
  messages: [{ role: 'user', content: 'How do I create a React hook?' }],
});`;

const llamaFineTuneCode = `// Fine-Tuning Open Source Models (Llama, Mistral)

import torch
from transformers import (
    AutoModelForCausalLM,
    AutoTokenizer,
    TrainingArguments,
    Trainer,
    BitsAndBytesConfig
)
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
from datasets import load_dataset

# 1. Load base model with quantization (4-bit for memory efficiency)
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16,
)

model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-2-7b-hf",
    quantization_config=bnb_config,
    device_map="auto",
)

tokenizer = AutoTokenizer.from_pretrained("meta-llama/Llama-2-7b-hf")

# 2. Configure LoRA (Low-Rank Adaptation) for efficient fine-tuning
lora_config = LoraConfig(
    r=16,                    # Rank of low-rank matrices
    lora_alpha=32,           # Scaling factor
    target_modules=["q_proj", "v_proj"],  # Attention layers
    lora_dropout=0.05,
    bias="none",
    task_type="CAUSAL_LM",
)

model = prepare_model_for_kbit_training(model)
model = get_peft_model(model, lora_config)

# 3. Prepare dataset
dataset = load_dataset("json", data_files="training_data.jsonl")

# 4. Training arguments
training_args = TrainingArguments(
    output_dir="./llama-finetuned",
    num_train_epochs=3,
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,
    learning_rate=2e-4,
    fp16=True,
    save_steps=100,
    logging_steps=10,
)

# 5. Train
trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=dataset["train"],
)
trainer.train()

# 6. Merge LoRA weights and save
model.merge_and_unload()
model.save_pretrained("./llama-finetuned-merged")`;

interface TrainingStep {
  name: string;
  progress: number;
  icon: React.ReactNode;
  description: string;
}

export default function Slide169({ isActive }: { isActive: boolean }) {
  const [trainingProgress, setTrainingProgress] = useState(0);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [loss, setLoss] = useState(2.5);

  useEffect(() => {
    if (!isActive) {
      setTrainingProgress(0);
      setCurrentEpoch(0);
      setLoss(2.5);
      return;
    }

    const interval = setInterval(() => {
      setTrainingProgress(prev => {
        const next = prev + 1;
        if (next >= 100) {
          clearInterval(interval);
          return 100;
        }
        return next;
      });

      setCurrentEpoch(prev => {
        const next = Math.floor(trainingProgress / 33) + 1;
        return Math.min(next, 3);
      });

      setLoss(prev => {
        const newLoss = 2.5 - (trainingProgress / 100) * 2.2;
        return Math.max(0.3, newLoss);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isActive, trainingProgress]);

  const trainingSteps: TrainingStep[] = [
    { name: 'Data Prep', progress: Math.min(100, trainingProgress * 4), icon: <Database className="w-3 h-3" />, description: 'Prepare JSONL dataset' },
    { name: 'Upload', progress: Math.min(100, Math.max(0, (trainingProgress - 20) * 5)), icon: <Upload className="w-3 h-3" />, description: 'Upload to provider' },
    { name: 'Training', progress: Math.min(100, Math.max(0, (trainingProgress - 40) * 2)), icon: <Cpu className="w-3 h-3" />, description: 'Fine-tune model' },
    { name: 'Deploy', progress: Math.min(100, Math.max(0, (trainingProgress - 90) * 10)), icon: <Server className="w-3 h-3" />, description: 'Deploy endpoint' },
  ];

  return (
    <SlideLayout>
      <SlideTitle subtitle="Customizing LLMs for Your Use Case">
        Fine-Tuning & Training
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* OpenAI Fine-Tuning */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Settings className="w-4 h-4 text-green-400" />
            OpenAI Fine-Tuning
          </h4>
          <CodeBlock code={fineTuningCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Open Source Fine-Tuning */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-orange-400" />
            LoRA Fine-Tuning (Llama/Mistral)
          </h4>
          <CodeBlock code={llamaFineTuneCode} language="python" showLineNumbers={false} />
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
            {/* Training Pipeline */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Play className="w-4 h-4 text-violet-400" />
                Fine-Tuning Pipeline
              </h5>

              <div className="flex items-center gap-4 mb-4">
                {trainingSteps.map((step, i) => (
                  <motion.div
                    key={step.name}
                    className="flex-1"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`p-1.5 rounded ${step.progress >= 100 ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-white/40'}`}>
                        {step.icon}
                      </div>
                      <div className="text-[10px] text-white/60">{step.name}</div>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-violet-500 to-green-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${step.progress}%` }}
                      />
                    </div>
                    <div className="text-[8px] text-white/40 mt-1">{step.description}</div>
                    
                    {i < trainingSteps.length - 1 && (
                      <ArrowRight className="absolute -right-2 top-1 w-3 h-3 text-white/20" />
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Training Stats */}
              <div className="p-3 rounded-lg bg-gray-900/50">
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-violet-400">{currentEpoch}/3</div>
                    <div className="text-[9px] text-white/40">Epoch</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-matrix-400">{trainingProgress}%</div>
                    <div className="text-[9px] text-white/40">Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-400">{loss.toFixed(3)}</div>
                    <div className="text-[9px] text-white/40">Loss</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-pink-400">2e-4</div>
                    <div className="text-[9px] text-white/40">LR</div>
                  </div>
                </div>

                {/* Loss Curve */}
                <div className="mt-3 h-[50px] relative">
                  <svg viewBox="0 0 200 50" className="w-full h-full">
                    <motion.path
                      d={`M 0 10 Q 50 ${10 + (2.5 - loss) * 10} 100 ${30 - loss * 5} T 200 45`}
                      fill="none"
                      stroke="#8B5CF6"
                      strokeWidth="2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: trainingProgress / 100 }}
                      transition={{ duration: 0.5 }}
                    />
                    <motion.circle
                      cx={trainingProgress * 2}
                      cy={10 + (2.5 - loss) * 15}
                      r="4"
                      fill="#8B5CF6"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  </svg>
                  <div className="absolute left-0 top-0 text-[8px] text-white/30">Loss</div>
                  <div className="absolute right-0 bottom-0 text-[8px] text-white/30">Steps</div>
                </div>
              </div>
            </div>

            {/* Fine-Tuning Methods */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <BarChart className="w-4 h-4 text-blue-400" />
                Fine-Tuning Methods
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'Full Fine-Tune', memory: '~140GB', desc: 'All parameters', badgeClass: 'bg-red-500/20 text-red-400' },
                  { name: 'LoRA', memory: '~16GB', desc: 'Low-rank adapters', badgeClass: 'bg-green-500/20 text-green-400' },
                  { name: 'QLoRA', memory: '~8GB', desc: 'Quantized LoRA', badgeClass: 'bg-blue-500/20 text-blue-400' },
                  { name: 'RLHF', memory: '~80GB', desc: 'Human feedback', badgeClass: 'bg-purple-500/20 text-purple-400' },
                  { name: 'DPO', memory: '~40GB', desc: 'Direct preference', badgeClass: 'bg-orange-500/20 text-orange-400' },
                ].map((method, i) => (
                  <motion.div
                    key={method.name}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-white/80">{method.name}</span>
                      <span className={`text-[8px] px-1 py-0.5 rounded ${method.badgeClass}`}>
                        {method.memory}
                      </span>
                    </div>
                    <div className="text-[8px] text-white/40">{method.desc}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-violet-400 font-semibold mb-1 flex items-center gap-1">
                  <Brain className="w-3 h-3" />
                  When to Fine-Tune
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Domain-specific language</li>
                  <li>• Consistent output format</li>
                  <li>• Reduce latency (vs RAG)</li>
                  <li>• Custom behavior patterns</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
