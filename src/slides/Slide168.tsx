import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Search, Database, FileText, Sparkles, ArrowRight, CheckCircle, Cpu, Zap } from 'lucide-react';

const embeddingsCode = `// Vector Embeddings Generation

import OpenAI from 'openai';
import { Pinecone } from '@pinecone-database/pinecone';

const openai = new OpenAI();
const pinecone = new Pinecone();

// Generate embeddings for text
async function getEmbedding(text: string): Promise<number[]> {
  const response = await openai.embeddings.create({
    model: 'text-embedding-3-small',
    input: text,
  });
  
  return response.data[0].embedding; // 1536 dimensions
}

// Store documents with embeddings
async function indexDocument(doc: Document) {
  const embedding = await getEmbedding(doc.content);
  
  const index = pinecone.Index('knowledge-base');
  await index.upsert([{
    id: doc.id,
    values: embedding,
    metadata: {
      title: doc.title,
      content: doc.content,
      source: doc.source,
    },
  }]);
}

// Chunk large documents
function chunkText(text: string, chunkSize = 500, overlap = 50): string[] {
  const chunks: string[] = [];
  let start = 0;
  
  while (start < text.length) {
    const end = Math.min(start + chunkSize, text.length);
    chunks.push(text.slice(start, end));
    start = end - overlap;
  }
  
  return chunks;
}

// Index a large document
async function indexLargeDocument(doc: Document) {
  const chunks = chunkText(doc.content);
  
  for (let i = 0; i < chunks.length; i++) {
    await indexDocument({
      id: \`\${doc.id}_chunk_\${i}\`,
      content: chunks[i],
      title: doc.title,
      source: doc.source,
    });
  }
}`;

const ragPipelineCode = `// RAG (Retrieval-Augmented Generation) Pipeline

// 1. Semantic Search - Find relevant documents
async function semanticSearch(query: string, topK = 5) {
  const queryEmbedding = await getEmbedding(query);
  
  const index = pinecone.Index('knowledge-base');
  const results = await index.query({
    vector: queryEmbedding,
    topK,
    includeMetadata: true,
  });
  
  return results.matches.map(match => ({
    content: match.metadata?.content,
    score: match.score,
    source: match.metadata?.source,
  }));
}

// 2. Build context from retrieved documents
function buildContext(documents: SearchResult[]): string {
  return documents
    .map((doc, i) => \`[Source \${i + 1}]: \${doc.content}\`)
    .join('\\n\\n');
}

// 3. Generate response with context
async function ragQuery(userQuery: string): Promise<RAGResponse> {
  // Retrieve relevant documents
  const relevantDocs = await semanticSearch(userQuery);
  const context = buildContext(relevantDocs);
  
  // Generate response with context
  const response = await openai.chat.completions.create({
    model: 'gpt-4-turbo-preview',
    messages: [
      {
        role: 'system',
        content: \`You are a helpful assistant. Answer questions based on the 
          provided context. If you don't know, say so. Cite sources.
          
          Context:
          \${context}\`
      },
      { role: 'user', content: userQuery }
    ],
  });
  
  return {
    answer: response.choices[0].message.content,
    sources: relevantDocs.map(d => d.source),
  };
}`;

interface RAGStep {
  step: string;
  status: 'pending' | 'active' | 'complete';
  description: string;
}

export default function Slide168({ isActive }: { isActive: boolean }) {
  const [ragSteps, setRagSteps] = useState<RAGStep[]>([
    { step: 'Query', status: 'pending', description: 'User asks a question' },
    { step: 'Embed', status: 'pending', description: 'Convert query to vector' },
    { step: 'Search', status: 'pending', description: 'Find similar documents' },
    { step: 'Retrieve', status: 'pending', description: 'Get relevant context' },
    { step: 'Augment', status: 'pending', description: 'Add context to prompt' },
    { step: 'Generate', status: 'pending', description: 'LLM generates answer' },
  ]);
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    if (!isActive) {
      setRagSteps(s => s.map(step => ({ ...step, status: 'pending' as const })));
      setCurrentStep(-1);
      return;
    }

    let step = 0;
    const interval = setInterval(() => {
      if (step < ragSteps.length) {
        setRagSteps(prev => {
          const updated = [...prev];
          if (step > 0) updated[step - 1].status = 'complete';
          updated[step].status = 'active';
          return updated;
        });
        setCurrentStep(step);
        step++;
      } else if (step === ragSteps.length) {
        setRagSteps(prev => {
          const updated = [...prev];
          updated[step - 1].status = 'complete';
          return updated;
        });
        step++;
      } else {
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive, ragSteps.length]);

  return (
    <SlideLayout>
      <SlideTitle subtitle="Vector Databases & Retrieval-Augmented Generation">
        Embeddings & RAG
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Embeddings */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-blue-400" />
            Vector Embeddings
          </h4>
          <CodeBlock code={embeddingsCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* RAG */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Search className="w-4 h-4 text-violet-400" />
            RAG Pipeline
          </h4>
          <CodeBlock code={ragPipelineCode} language="typescript" showLineNumbers={false} />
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
            {/* RAG Flow */}
            <div className="col-span-2">
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-matrix-400" />
                RAG Pipeline Visualization
              </h5>

              <div className="flex items-center justify-between gap-2">
                {ragSteps.map((step, i) => (
                  <motion.div
                    key={step.step}
                    className="flex-1 flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <motion.div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${
                        step.status === 'complete'
                          ? 'bg-green-500/20 border-2 border-green-500'
                          : step.status === 'active'
                          ? 'bg-violet-500/20 border-2 border-violet-500'
                          : 'bg-white/10 border-2 border-white/20'
                      }`}
                      animate={step.status === 'active' ? {
                        scale: [1, 1.1, 1],
                        boxShadow: ['0 0 20px rgba(139, 92, 246, 0.3)', '0 0 40px rgba(139, 92, 246, 0.5)', '0 0 20px rgba(139, 92, 246, 0.3)'],
                      } : {}}
                      transition={{ duration: 0.5, repeat: step.status === 'active' ? Infinity : 0 }}
                    >
                      {step.status === 'complete' ? (
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      ) : (
                        <span className={`text-sm font-bold ${
                          step.status === 'active' ? 'text-violet-400' : 'text-white/40'
                        }`}>
                          {i + 1}
                        </span>
                      )}
                    </motion.div>
                    <div className={`text-[10px] font-semibold ${
                      step.status === 'active' ? 'text-violet-400' :
                      step.status === 'complete' ? 'text-green-400' : 'text-white/40'
                    }`}>
                      {step.step}
                    </div>
                    <div className="text-[8px] text-white/30 text-center mt-0.5">
                      {step.description}
                    </div>
                    
                    {/* Arrow */}
                    {i < ragSteps.length - 1 && (
                      <motion.div
                        className="absolute"
                        style={{ left: `${((i + 1) / ragSteps.length) * 100 - 8}%`, top: '26px' }}
                        animate={{ opacity: step.status === 'complete' ? 1 : 0.3 }}
                      >
                        <ArrowRight className={`w-4 h-4 ${
                          step.status === 'complete' ? 'text-green-400' : 'text-white/20'
                        }`} />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Vector Space Visualization */}
              <div className="mt-6 p-4 rounded-lg bg-gray-900/50 relative h-[100px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-[10px] text-white/40">Vector Space (1536 dimensions)</div>
                </div>
                
                {/* Floating vectors */}
                {Array.from({ length: 15 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full"
                    style={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${10 + Math.random() * 80}%`,
                      backgroundColor: i === 0 ? '#22c55e' : '#8B5CF6',
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{ duration: 2, delay: i * 0.1, repeat: Infinity }}
                  />
                ))}
                
                {/* Query vector */}
                {currentStep >= 1 && (
                  <motion.div
                    className="absolute w-3 h-3 rounded-full bg-yellow-500"
                    style={{ left: '50%', top: '50%' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                  />
                )}
              </div>
            </div>

            {/* Vector Databases */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-orange-400" />
                Vector Databases
              </h5>

              <div className="space-y-2">
                {[
                  { name: 'Pinecone', type: 'Managed', desc: 'Serverless vector DB' },
                  { name: 'Weaviate', type: 'Open Source', desc: 'Hybrid search' },
                  { name: 'Chroma', type: 'Open Source', desc: 'Lightweight, local' },
                  { name: 'Milvus', type: 'Open Source', desc: 'Enterprise scale' },
                  { name: 'pgvector', type: 'PostgreSQL', desc: 'Extension for Postgres' },
                ].map((db, i) => (
                  <motion.div
                    key={db.name}
                    className="p-2 rounded bg-white/5 flex items-center justify-between"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div>
                      <div className="text-[10px] font-semibold text-white/80">{db.name}</div>
                      <div className="text-[9px] text-white/40">{db.desc}</div>
                    </div>
                    <span className="text-[8px] px-1.5 py-0.5 rounded bg-violet-500/20 text-violet-400">
                      {db.type}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-green-500/10 border border-green-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-green-400 font-semibold mb-1 flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  RAG Benefits
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Ground LLMs with real data</li>
                  <li>• Reduce hallucinations</li>
                  <li>• Up-to-date knowledge</li>
                  <li>• Cite sources for trust</li>
                </ul>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
