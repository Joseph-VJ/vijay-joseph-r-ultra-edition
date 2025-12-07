import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Server, Cloud, Zap, Globe, RefreshCw, Box } from 'lucide-react';

const nextjsCode = `// Next.js 14: App Router & Server Components
// app/page.tsx - Server Component by default
import { Suspense } from 'react';

// This runs ONLY on the server
async function getData() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 } // ISR: revalidate every 60s
  });
  return res.json();
}

export default async function Page() {
  const data = await getData();
  
  return (
    <main>
      <h1>Server Component</h1>
      <p>{data.title}</p>
      
      {/* Streaming with Suspense */}
      <Suspense fallback={<Loading />}>
        <SlowComponent />
      </Suspense>
    </main>
  );
}

// app/components/Counter.tsx
'use client'; // Opt into Client Component

import { useState } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`;

const serverActionsCode = `// Next.js Server Actions
// app/actions.ts
'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const schema = z.object({
  title: z.string().min(1),
  content: z.string().min(10)
});

// Server Action - runs on server, callable from client
export async function createPost(formData: FormData) {
  // Validate input
  const validated = schema.parse({
    title: formData.get('title'),
    content: formData.get('content')
  });
  
  // Mutate data
  await db.posts.create({ data: validated });
  
  // Revalidate cache
  revalidatePath('/posts');
  revalidateTag('posts');
  
  // Redirect
  redirect('/posts');
}

// In component:
<form action={createPost}>
  <input name="title" />
  <textarea name="content" />
  <button type="submit">Create</button>
</form>`;

const renderingModesCode = `// Next.js Rendering Modes

// 1. Static Site Generation (SSG)
// Built at build time, fastest
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map(p => ({ slug: p.slug }));
}

// 2. Server-Side Rendering (SSR)
// Every request, always fresh
export const dynamic = 'force-dynamic';
export const revalidate = 0;

// 3. Incremental Static Regeneration (ISR)
// Static + background revalidation
export const revalidate = 60; // seconds

// 4. Partial Prerendering (PPR) - New!
// Static shell + dynamic slots
export const experimental_ppr = true;

export default function Page() {
  return (
    <>
      {/* Static shell */}
      <Header />
      <Nav />
      
      {/* Dynamic slot */}
      <Suspense fallback={<Skeleton />}>
        <DynamicContent />
      </Suspense>
      
      {/* Static */}
      <Footer />
    </>
  );
}`;

export default function Slide91({ isActive }: { isActive: boolean }) {
  const [renderMode, setRenderMode] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setRenderMode(0);
      return;
    }

    const interval = setInterval(() => {
      setRenderMode(prev => (prev + 1) % 4);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const modes = [
    { 
      name: 'SSG', 
      full: 'Static Site Generation',
      desc: 'Pre-built at build time',
      icon: Box,
      color: 'text-green-400',
      speed: '⚡⚡⚡',
      freshness: '🕐',
    },
    { 
      name: 'SSR', 
      full: 'Server-Side Rendering',
      desc: 'Generated per request',
      icon: Server,
      color: 'text-blue-400',
      speed: '⚡',
      freshness: '🕐🕐🕐',
    },
    { 
      name: 'ISR', 
      full: 'Incremental Static Regen',
      desc: 'Static + background refresh',
      icon: RefreshCw,
      color: 'text-purple-400',
      speed: '⚡⚡⚡',
      freshness: '🕐🕐',
    },
    { 
      name: 'PPR', 
      full: 'Partial Prerendering',
      desc: 'Static shell + dynamic slots',
      icon: Zap,
      color: 'text-amber-400',
      speed: '⚡⚡⚡',
      freshness: '🕐🕐🕐',
    },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="App Router, Server Components & Actions"
      >
        Next.js: The React Meta-Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Server Components */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-400" />
            React Server Components
          </h4>
          <CodeBlock 
            code={nextjsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Server Actions */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Cloud className="w-4 h-4 text-purple-400" />
            Server Actions
          </h4>
          <CodeBlock 
            code={serverActionsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Rendering Modes */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-amber-400" />
            Rendering Strategies
          </h4>
          <CodeBlock 
            code={renderingModesCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Rendering Modes Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Rendering Mode Comparison
          </h4>

          <div className="grid grid-cols-4 gap-4">
            {modes.map((mode, i) => {
              const Icon = mode.icon;
              const isActive = i === renderMode;

              return (
                <motion.div
                  key={mode.name}
                  className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
                    isActive 
                      ? 'bg-white/10 border-white/50 shadow-lg' 
                      : 'bg-white/5 border-white/10 hover:border-white/30'
                  }`}
                  onClick={() => setRenderMode(i)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className={`w-6 h-6 ${mode.color}`} />
                    <div>
                      <div className={`text-lg font-bold ${mode.color}`}>{mode.name}</div>
                      <div className="text-[10px] text-white/40">{mode.full}</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-white/60">{mode.desc}</div>
                    
                    <div className="flex justify-between items-center pt-2 border-t border-white/10">
                      <div className="text-center">
                        <div className="text-xs text-white/40">Speed</div>
                        <div className="text-sm">{mode.speed}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-white/40">Fresh</div>
                        <div className="text-sm">{mode.freshness}</div>
                      </div>
                    </div>
                  </div>

                  {isActive && (
                    <motion.div
                      className={`mt-3 p-2 rounded-lg bg-gradient-to-r ${
                        i === 0 ? 'from-green-500/20 to-green-500/5' :
                        i === 1 ? 'from-blue-500/20 to-blue-500/5' :
                        i === 2 ? 'from-purple-500/20 to-purple-500/5' :
                        'from-amber-500/20 to-amber-500/5'
                      }`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                    >
                      <div className="text-xs text-white/70">
                        {i === 0 && 'Best for blogs, marketing sites, docs'}
                        {i === 1 && 'Best for dynamic dashboards, user-specific content'}
                        {i === 2 && 'Best for e-commerce, news sites'}
                        {i === 3 && 'Best for combining static + dynamic in one page'}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Next.js features */}
          <div className="grid grid-cols-6 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'File Routing', icon: '📁' },
              { label: 'API Routes', icon: '🔌' },
              { label: 'Middleware', icon: '🔗' },
              { label: 'Image Opt', icon: '🖼️' },
              { label: 'Edge Runtime', icon: '🌐' },
              { label: 'Turbopack', icon: '⚡' },
            ].map((feat, i) => (
              <motion.div
                key={feat.label}
                className="text-center p-2 rounded-lg bg-white/5"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.05 }}
              >
                <div className="text-xl mb-1">{feat.icon}</div>
                <div className="text-xs text-white/60">{feat.label}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
