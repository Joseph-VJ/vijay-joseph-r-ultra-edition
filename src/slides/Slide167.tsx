import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { MessageSquare, Bot, Sparkles, Send, User, Loader2, Zap } from 'lucide-react';

const openaiCode = `// OpenAI API Integration

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Chat Completions API
async function chat(messages: Message[]): Promise<string> {
  const completion = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      { role: 'system', content: 'You are a helpful coding assistant.' },
      ...messages,
    ],
    temperature: 0.7,
    max_tokens: 1000,
  });
  
  return completion.choices[0].message.content;
}

// Streaming responses
async function* streamChat(messages: Message[]) {
  const stream = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages,
    stream: true,
  });
  
  for await (const chunk of stream) {
    const content = chunk.choices[0]?.delta?.content;
    if (content) yield content;
  }
}

// Function calling
const tools = [
  {
    type: 'function',
    function: {
      name: 'get_weather',
      description: 'Get current weather for a location',
      parameters: {
        type: 'object',
        properties: {
          location: { type: 'string' },
        },
        required: ['location'],
      },
    },
  },
];

const response = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',
  messages: [{ role: 'user', content: "What's the weather in Tokyo?" }],
  tools,
  tool_choice: 'auto',
});`;

const anthropicCode = `// Anthropic Claude Integration

import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Claude Messages API
async function askClaude(prompt: string): Promise<string> {
  const message = await anthropic.messages.create({
    model: 'claude-3-opus-20240229',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
    system: 'You are an expert software engineer.',
  });
  
  return message.content[0].text;
}

// Streaming with Claude
async function* streamClaude(prompt: string) {
  const stream = await anthropic.messages.stream({
    model: 'claude-3-sonnet-20240229',
    max_tokens: 1024,
    messages: [{ role: 'user', content: prompt }],
  });
  
  for await (const event of stream) {
    if (event.type === 'content_block_delta') {
      yield event.delta.text;
    }
  }
}

// Vision capabilities
const response = await anthropic.messages.create({
  model: 'claude-3-opus-20240229',
  max_tokens: 1024,
  messages: [{
    role: 'user',
    content: [
      {
        type: 'image',
        source: {
          type: 'base64',
          media_type: 'image/png',
          data: imageBase64,
        },
      },
      { type: 'text', text: 'What is in this image?' },
    ],
  }],
});`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function Slide167({ isActive }: { isActive: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');

  const demoConversation: ChatMessage[] = [
    { role: 'user', content: 'Write a function to validate an email address' },
    { role: 'assistant', content: 'Here\'s a TypeScript function to validate email:\n\nfunction isValidEmail(email: string): boolean {\n  const regex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n  return regex.test(email);\n}' },
  ];

  useEffect(() => {
    if (!isActive) {
      setMessages([]);
      setIsTyping(false);
      setCurrentResponse('');
      return;
    }

    // Simulate conversation
    const timer1 = setTimeout(() => {
      setMessages([demoConversation[0]]);
      setIsTyping(true);
    }, 500);

    const timer2 = setTimeout(() => {
      setIsTyping(false);
      // Stream the response
      let index = 0;
      const response = demoConversation[1].content;
      const streamInterval = setInterval(() => {
        if (index < response.length) {
          setCurrentResponse(response.substring(0, index + 1));
          index++;
        } else {
          clearInterval(streamInterval);
          setMessages(demoConversation);
          setCurrentResponse('');
        }
      }, 20);
    }, 1500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="OpenAI GPT, Anthropic Claude & More">
        LLM API Integration
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* OpenAI */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-green-400" />
            OpenAI GPT Integration
          </h4>
          <CodeBlock code={openaiCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Anthropic */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Bot className="w-4 h-4 text-orange-400" />
            Anthropic Claude Integration
          </h4>
          <CodeBlock code={anthropicCode} language="typescript" showLineNumbers={false} />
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
            {/* Chat Demo */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-matrix-400" />
                Live Chat Demo
              </h5>

              <div className="bg-gray-900 rounded-lg p-3 h-[200px] overflow-auto">
                <div className="space-y-3">
                  {messages.slice(0, 1).map((msg, i) => (
                    <motion.div
                      key={i}
                      className={`flex gap-2 ${msg.role === 'user' ? '' : 'flex-row-reverse'}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        msg.role === 'user' ? 'bg-blue-500' : 'bg-violet-500'
                      }`}>
                        {msg.role === 'user' ? <User className="w-3 h-3 text-white" /> : <Bot className="w-3 h-3 text-white" />}
                      </div>
                      <div className={`flex-1 p-2 rounded-lg text-[10px] ${
                        msg.role === 'user' ? 'bg-blue-500/20' : 'bg-violet-500/20'
                      }`}>
                        <pre className="whitespace-pre-wrap font-mono text-white/80">
                          {msg.content}
                        </pre>
                      </div>
                    </motion.div>
                  ))}

                  {/* Streaming response */}
                  {(isTyping || currentResponse) && (
                    <motion.div
                      className="flex gap-2 flex-row-reverse"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center">
                        <Bot className="w-3 h-3 text-white" />
                      </div>
                      <div className="flex-1 p-2 rounded-lg bg-violet-500/20 text-[10px]">
                        {isTyping ? (
                          <div className="flex items-center gap-1">
                            <Loader2 className="w-3 h-3 animate-spin text-violet-400" />
                            <span className="text-violet-400">Thinking...</span>
                          </div>
                        ) : (
                          <pre className="whitespace-pre-wrap font-mono text-white/80">
                            {currentResponse}
                            <motion.span
                              className="inline-block w-1.5 h-3 bg-violet-400 ml-0.5"
                              animate={{ opacity: [1, 0, 1] }}
                              transition={{ duration: 0.5, repeat: Infinity }}
                            />
                          </pre>
                        )}
                      </div>
                    </motion.div>
                  )}

                  {messages.length > 1 && !currentResponse && (
                    <motion.div
                      className="flex gap-2 flex-row-reverse"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center">
                        <Bot className="w-3 h-3 text-white" />
                      </div>
                      <div className="flex-1 p-2 rounded-lg bg-violet-500/20 text-[10px]">
                        <pre className="whitespace-pre-wrap font-mono text-white/80">
                          {messages[1].content}
                        </pre>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Input */}
              <div className="mt-2 flex gap-2">
                <input
                  type="text"
                  placeholder="Ask the AI..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-[10px] text-white/70"
                  disabled
                />
                <button className="p-2 bg-violet-500 rounded-lg">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Model Comparison */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                Model Comparison
              </h5>

              <div className="space-y-2">
                {[
                  { model: 'GPT-4 Turbo', provider: 'OpenAI', strength: 'Reasoning', tokens: '128K' },
                  { model: 'Claude 3 Opus', provider: 'Anthropic', strength: 'Analysis', tokens: '200K' },
                  { model: 'Gemini Pro', provider: 'Google', strength: 'Multimodal', tokens: '32K' },
                  { model: 'Llama 3', provider: 'Meta', strength: 'Open Source', tokens: '8K' },
                  { model: 'Mistral', provider: 'Mistral AI', strength: 'Efficiency', tokens: '32K' },
                ].map((model, i) => (
                  <motion.div
                    key={model.model}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div>
                      <div className="text-[10px] font-semibold text-white/80">{model.model}</div>
                      <div className="text-[9px] text-white/40">{model.provider}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] text-violet-400">{model.strength}</div>
                      <div className="text-[8px] text-white/30">{model.tokens} context</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-green-400" />
                LLM Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Use streaming for better UX', icon: '⚡' },
                  { text: 'Implement retry with backoff', icon: '🔄' },
                  { text: 'Cache common responses', icon: '💾' },
                  { text: 'Set appropriate temperature', icon: '🌡️' },
                  { text: 'Use system prompts wisely', icon: '📝' },
                  { text: 'Handle rate limits gracefully', icon: '⏱️' },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className="p-2 rounded bg-green-500/10 flex items-center gap-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <span className="text-sm">{practice.icon}</span>
                    <span className="text-[10px] text-white/70">{practice.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-violet-500/10 border border-violet-500/30 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-violet-400">
                  💡 Pro Tip: Use function calling for structured outputs
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
