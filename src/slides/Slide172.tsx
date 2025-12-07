import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { MessageSquare, Type, Languages, FileSearch, Brain, Sparkles, ArrowRight, Cpu, Tag } from 'lucide-react';

const nlpTransformersCode = `// NLP with Hugging Face Transformers

from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
import torch

# 1. Sentiment Analysis
sentiment = pipeline("sentiment-analysis")
result = sentiment("I love using this amazing library!")
# [{'label': 'POSITIVE', 'score': 0.9998}]

# 2. Named Entity Recognition (NER)
ner = pipeline("ner", aggregation_strategy="simple")
entities = ner("Apple CEO Tim Cook announced the new iPhone in California")
# [{'entity': 'ORG', 'word': 'Apple', 'score': 0.99},
#  {'entity': 'PER', 'word': 'Tim Cook', 'score': 0.98},
#  {'entity': 'LOC', 'word': 'California', 'score': 0.97}]

# 3. Text Classification with custom model
model_name = "distilbert-base-uncased-finetuned-sst-2-english"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSequenceClassification.from_pretrained(model_name)

def classify_text(text: str) -> dict:
    inputs = tokenizer(text, return_tensors="pt", truncation=True)
    
    with torch.no_grad():
        outputs = model(**inputs)
    
    probabilities = torch.nn.functional.softmax(outputs.logits, dim=-1)
    predicted_class = probabilities.argmax().item()
    
    return {
        "label": model.config.id2label[predicted_class],
        "confidence": probabilities[0][predicted_class].item()
    }

# 4. Question Answering
qa = pipeline("question-answering")
context = "The quick brown fox jumps over the lazy dog."
question = "What does the fox do?"
answer = qa(question=question, context=context)
# {'answer': 'jumps over the lazy dog', 'score': 0.95}`;

const textProcessingCode = `// Text Processing in JavaScript/TypeScript

import { OpenAI } from 'openai';
import nlp from 'compromise';

// 1. Basic NLP with Compromise.js
function processText(text: string) {
  const doc = nlp(text);
  
  return {
    // Extract entities
    people: doc.people().out('array'),
    places: doc.places().out('array'),
    organizations: doc.organizations().out('array'),
    
    // Sentence parsing
    sentences: doc.sentences().out('array'),
    
    // Part of speech
    nouns: doc.nouns().out('array'),
    verbs: doc.verbs().out('array'),
    adjectives: doc.adjectives().out('array'),
    
    // Text normalization
    normalized: doc.normalize().out('text'),
  };
}

// 2. Embeddings for semantic similarity
const openai = new OpenAI();

async function getEmbeddings(texts: string[]): Promise<number[][]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: texts,
  });
  
  return response.data.map(d => d.embedding);
}

function cosineSimilarity(a: number[], b: number[]): number {
  const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
  const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val ** 2, 0));
  const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val ** 2, 0));
  return dotProduct / (magnitudeA * magnitudeB);
}

// 3. Text summarization with LLM
async function summarize(text: string, maxLength = 100): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [{
      role: 'user',
      content: \`Summarize in \${maxLength} words:\\n\\n\${text}\`
    }],
    max_tokens: maxLength * 2,
  });
  
  return response.choices[0].message.content!;
}`;

interface NLPTask {
  name: string;
  progress: number;
  result: string;
}

export default function Slide172({ isActive }: { isActive: boolean }) {
  const [currentWord, setCurrentWord] = useState(0);
  const [tasks, setTasks] = useState<NLPTask[]>([
    { name: 'Tokenization', progress: 0, result: '' },
    { name: 'POS Tagging', progress: 0, result: '' },
    { name: 'NER', progress: 0, result: '' },
    { name: 'Sentiment', progress: 0, result: '' },
  ]);

  const sentence = ['The', 'quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog'];
  const posTags = ['DET', 'ADJ', 'ADJ', 'NOUN', 'VERB', 'ADP', 'DET', 'ADJ', 'NOUN'];
  const nerTags = ['O', 'O', 'O', 'B-ANIMAL', 'O', 'O', 'O', 'O', 'B-ANIMAL'];

  useEffect(() => {
    if (!isActive) {
      setCurrentWord(0);
      setTasks(t => t.map(task => ({ ...task, progress: 0, result: '' })));
      return;
    }

    let word = 0;
    const wordInterval = setInterval(() => {
      if (word < sentence.length) {
        setCurrentWord(word + 1);
        word++;
      } else {
        clearInterval(wordInterval);
      }
    }, 200);

    const taskResults = ['9 tokens', '9 tags', '2 entities', 'POSITIVE 0.82'];
    let taskIndex = 0;
    const taskInterval = setInterval(() => {
      if (taskIndex < tasks.length) {
        setTasks(prev => {
          const updated = [...prev];
          updated[taskIndex] = { ...updated[taskIndex], progress: 100, result: taskResults[taskIndex] };
          return updated;
        });
        taskIndex++;
      } else {
        clearInterval(taskInterval);
      }
    }, 600);

    return () => {
      clearInterval(wordInterval);
      clearInterval(taskInterval);
    };
  }, [isActive, tasks.length, sentence.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Transformers, NER, Sentiment Analysis & Text Processing">
        NLP & Text Processing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Python NLP */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Brain className="w-4 h-4 text-orange-400" />
            Hugging Face Transformers
          </h4>
          <CodeBlock code={nlpTransformersCode} language="python" showLineNumbers={false} />
        </GlassCard>

        {/* JavaScript NLP */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Type className="w-4 h-4 text-blue-400" />
            JavaScript Text Processing
          </h4>
          <CodeBlock code={textProcessingCode} language="typescript" showLineNumbers={false} />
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
            {/* Pipeline Demo */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-violet-400" />
                NLP Pipeline Visualization
              </h5>

              {/* Tokenization */}
              <div className="p-3 rounded-lg bg-gray-900/50 mb-3">
                <div className="text-[9px] text-white/40 mb-2">Tokenization & POS Tagging</div>
                <div className="flex flex-wrap gap-2">
                  {sentence.map((word, i) => (
                    <motion.div
                      key={i}
                      className="relative"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ 
                        opacity: i < currentWord ? 1 : 0.3, 
                        y: 0,
                        scale: i < currentWord ? 1 : 0.9,
                      }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <div className={`px-2 py-1 rounded ${
                        nerTags[i].startsWith('B-') ? 'bg-green-500/20 border border-green-500' : 'bg-white/10'
                      }`}>
                        <span className="text-sm text-white/80">{word}</span>
                      </div>
                      {i < currentWord && (
                        <motion.span
                          className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 text-[8px] text-violet-400"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          {posTags[i]}
                        </motion.span>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Task Progress */}
              <div className="grid grid-cols-4 gap-3">
                {tasks.map((task, i) => (
                  <motion.div
                    key={task.name}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-semibold text-white/60">{task.name}</span>
                      {task.progress === 100 && (
                        <span className="text-[8px] text-green-400">{task.result}</span>
                      )}
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-violet-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${task.progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* NLP Tasks Grid */}
              <div className="mt-4 grid grid-cols-5 gap-2">
                {[
                  { task: 'Classification', icon: <Tag className="w-3 h-3" />, cardClass: 'bg-blue-500/10 border-blue-500/30', iconClass: 'text-blue-400' },
                  { task: 'NER', icon: <Sparkles className="w-3 h-3" />, cardClass: 'bg-green-500/10 border-green-500/30', iconClass: 'text-green-400' },
                  { task: 'QA', icon: <MessageSquare className="w-3 h-3" />, cardClass: 'bg-violet-500/10 border-violet-500/30', iconClass: 'text-violet-400' },
                  { task: 'Translation', icon: <Languages className="w-3 h-3" />, cardClass: 'bg-orange-500/10 border-orange-500/30', iconClass: 'text-orange-400' },
                  { task: 'Summarization', icon: <FileSearch className="w-3 h-3" />, cardClass: 'bg-pink-500/10 border-pink-500/30', iconClass: 'text-pink-400' },
                ].map((item, i) => (
                  <motion.div
                    key={item.task}
                    className={`p-2 rounded border text-center ${item.cardClass}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <div className={`flex justify-center mb-1 ${item.iconClass}`}>
                      {item.icon}
                    </div>
                    <div className="text-[9px] font-semibold text-white/70">{item.task}</div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Models & Libraries */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-matrix-400" />
                NLP Models & Tools
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'BERT', type: 'Encoder', use: 'Classification, NER' },
                  { name: 'GPT-4', type: 'Decoder', use: 'Generation, Chat' },
                  { name: 'T5', type: 'Encoder-Dec', use: 'Translation, Summary' },
                  { name: 'RoBERTa', type: 'Encoder', use: 'Understanding' },
                  { name: 'LLaMA 3', type: 'Decoder', use: 'Open-source LLM' },
                  { name: 'Mistral', type: 'Decoder', use: 'Efficient LLM' },
                ].map((model, i) => (
                  <motion.div
                    key={model.name}
                    className="p-2 rounded bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-white/80">{model.name}</span>
                      <span className="text-[8px] px-1 py-0.5 rounded bg-violet-500/20 text-violet-400">
                        {model.type}
                      </span>
                    </div>
                    <div className="text-[8px] text-white/40">{model.use}</div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-green-400 font-semibold mb-1">Libraries</div>
                <div className="flex flex-wrap gap-1">
                  {['spaCy', 'NLTK', 'Transformers', 'Compromise', 'LangChain'].map(lib => (
                    <span key={lib} className="text-[8px] px-1.5 py-0.5 rounded bg-white/10 text-white/50">
                      {lib}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
