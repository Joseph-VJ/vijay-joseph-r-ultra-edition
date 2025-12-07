import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Bot, Brain, Sparkles, MessageSquare, Code2, Image, Music, Video, ArrowRight, CheckCircle, Trophy, Star } from 'lucide-react';

const agentCode = `// AI Agent with Tool Use

import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic();

// Define tools the agent can use
const tools = [
  {
    name: 'search_web',
    description: 'Search the web for information',
    input_schema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Search query' },
      },
      required: ['query'],
    },
  },
  {
    name: 'run_code',
    description: 'Execute Python code',
    input_schema: {
      type: 'object',
      properties: {
        code: { type: 'string', description: 'Python code to execute' },
      },
      required: ['code'],
    },
  },
  {
    name: 'create_file',
    description: 'Create a file with content',
    input_schema: {
      type: 'object',
      properties: {
        path: { type: 'string' },
        content: { type: 'string' },
      },
      required: ['path', 'content'],
    },
  },
];

// Agentic loop
async function runAgent(task: string) {
  const messages: Message[] = [{ role: 'user', content: task }];
  
  while (true) {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      tools,
      messages,
    });
    
    // Check if agent is done
    if (response.stop_reason === 'end_turn') {
      return response.content;
    }
    
    // Process tool calls
    for (const block of response.content) {
      if (block.type === 'tool_use') {
        const result = await executeTool(block.name, block.input);
        messages.push({
          role: 'assistant',
          content: response.content
        });
        messages.push({
          role: 'user',
          content: [{
            type: 'tool_result',
            tool_use_id: block.id,
            content: result,
          }],
        });
      }
    }
  }
}`;

const multimodalCode = `// Multimodal AI - Vision + Language

// 1. Image Understanding with GPT-4V
async function analyzeImage(imageUrl: string, question: string) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-vision-preview',
    messages: [{
      role: 'user',
      content: [
        { type: 'text', text: question },
        { type: 'image_url', image_url: { url: imageUrl } },
      ],
    }],
    max_tokens: 500,
  });
  
  return response.choices[0].message.content;
}

// 2. Image Generation with DALL-E 3
async function generateImage(prompt: string) {
  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt,
    size: '1024x1024',
    quality: 'hd',
    style: 'vivid',
  });
  
  return response.data[0].url;
}

// 3. Audio Transcription with Whisper
async function transcribeAudio(audioFile: File) {
  const response = await openai.audio.transcriptions.create({
    model: 'whisper-1',
    file: audioFile,
    response_format: 'verbose_json',
    timestamp_granularities: ['word'],
  });
  
  return {
    text: response.text,
    words: response.words, // With timestamps
  };
}

// 4. Text-to-Speech
async function synthesizeSpeech(text: string) {
  const response = await openai.audio.speech.create({
    model: 'tts-1-hd',
    voice: 'nova',
    input: text,
  });
  
  return response.arrayBuffer();
}`;

interface Strategy {
  name: string;
  score: number;
  features: string[];
  icon: React.ReactNode;
  borderActiveClass: string;
  bgActiveClass: string;
  textClass: string;
  progressClass: string;
}

export default function Slide174({ isActive }: { isActive: boolean }) {
  const [selectedStrategy, setSelectedStrategy] = useState<number | null>(null);
  const [showWinner, setShowWinner] = useState(false);

  const strategies: Strategy[] = [
    {
      name: 'AI Agents',
      score: 95,
      features: ['Autonomous tasks', 'Tool use', 'Multi-step reasoning', 'Self-correction'],
      icon: <Bot className="w-5 h-5" />,
      borderActiveClass: 'border-violet-500',
      bgActiveClass: 'bg-violet-500/10',
      textClass: 'text-violet-400',
      progressClass: 'bg-violet-500',
    },
    {
      name: 'Multimodal AI',
      score: 92,
      features: ['Vision + Language', 'Audio processing', 'Video understanding', 'Cross-modal'],
      icon: <Sparkles className="w-5 h-5" />,
      borderActiveClass: 'border-matrix-green-500',
      bgActiveClass: 'bg-matrix-green-500/10',
      textClass: 'text-matrix-green-400',
      progressClass: 'bg-matrix-green-500',
    },
    {
      name: 'Prompt Engineering',
      score: 88,
      features: ['Chain of thought', 'Few-shot learning', 'System prompts', 'Templates'],
      icon: <MessageSquare className="w-5 h-5" />,
      borderActiveClass: 'border-blue-500',
      bgActiveClass: 'bg-blue-500/10',
      textClass: 'text-blue-400',
      progressClass: 'bg-blue-500',
    },
    {
      name: 'Fine-Tuning',
      score: 85,
      features: ['Domain expertise', 'Custom behavior', 'Lower latency', 'Consistent output'],
      icon: <Brain className="w-5 h-5" />,
      borderActiveClass: 'border-orange-500',
      bgActiveClass: 'bg-orange-500/10',
      textClass: 'text-orange-400',
      progressClass: 'bg-orange-500',
    },
  ];

  useEffect(() => {
    if (!isActive) {
      setSelectedStrategy(null);
      setShowWinner(false);
      return;
    }

    let index = 0;
    const interval = setInterval(() => {
      if (index < strategies.length) {
        setSelectedStrategy(index);
        index++;
      } else {
        setShowWinner(true);
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive, strategies.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="AI Agents, Multimodal Systems & Advanced Patterns">
        AI Integration Showdown
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* AI Agents */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Bot className="w-4 h-4 text-violet-400" />
            AI Agents with Tool Use
          </h4>
          <CodeBlock code={agentCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Multimodal */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-400" />
            Multimodal AI
          </h4>
          <CodeBlock code={multimodalCode} language="typescript" showLineNumbers={false} />
        </GlassCard>
      </div>

      {/* Showdown */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GlassCard className="p-4">
          <h5 className="text-xs font-semibold mb-4 flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4 text-yellow-400" />
            AI Integration Strategy Showdown
          </h5>

          <div className="grid grid-cols-4 gap-4">
            {strategies.map((strategy, i) => (
              <motion.div
                key={strategy.name}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedStrategy === i || showWinner
                    ? `${strategy.borderActiveClass} ${strategy.bgActiveClass}`
                    : 'border-white/10 bg-white/5'
                }`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: selectedStrategy === i ? 1.05 : 1,
                  y: selectedStrategy === i ? -5 : 0,
                }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={strategy.textClass}>
                    {strategy.icon}
                  </div>
                  {showWinner && i === 0 && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200 }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    </motion.div>
                  )}
                </div>

                <h6 className="text-sm font-bold text-white/90 mb-2">{strategy.name}</h6>

                {/* Score */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className="text-white/40">Score</span>
                    <span className={`font-bold ${strategy.textClass}`}>{strategy.score}/100</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full ${strategy.progressClass}`}
                      initial={{ width: 0 }}
                      animate={{ width: selectedStrategy !== null && i <= selectedStrategy ? `${strategy.score}%` : '0%' }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>

                {/* Features */}
                <div className="space-y-1">
                  {strategy.features.map((feature, j) => (
                    <motion.div
                      key={feature}
                      className="flex items-center gap-1 text-[9px] text-white/60"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{
                        opacity: selectedStrategy !== null && i <= selectedStrategy ? 1 : 0.3,
                        x: 0,
                      }}
                      transition={{ delay: 0.3 + j * 0.05 }}
                    >
                      <CheckCircle className="w-2.5 h-2.5 text-green-400" />
                      {feature}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Verdict */}
          {showWinner && (
            <motion.div
              className="mt-4 p-4 rounded-lg bg-gradient-to-r from-violet-500/20 via-pink-500/20 to-matrix-500/20 border border-violet-500/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <div>
                    <div className="text-sm font-bold text-white">Winner: Combine Strategies!</div>
                    <div className="text-[10px] text-white/60">
                      Agents for complex tasks • RAG for knowledge • Fine-tuning for specialization
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  {[
                    { icon: <Image className="w-4 h-4" />, label: 'Vision' },
                    { icon: <MessageSquare className="w-4 h-4" />, label: 'Chat' },
                    { icon: <Code2 className="w-4 h-4" />, label: 'Code' },
                    { icon: <Music className="w-4 h-4" />, label: 'Audio' },
                  ].map((cap, i) => (
                    <motion.div
                      key={cap.label}
                      className="flex flex-col items-center gap-1 text-white/60"
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + i * 0.1, type: 'spring' }}
                    >
                      {cap.icon}
                      <span className="text-[8px]">{cap.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
