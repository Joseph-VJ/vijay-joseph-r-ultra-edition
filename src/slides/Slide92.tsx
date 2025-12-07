import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, Zap, Box, Globe, Server, Sparkles } from 'lucide-react';

const astroBasicCode = `---
// Astro: Content-First Framework
// .astro files - HTML-first syntax
// This "frontmatter" runs at BUILD TIME

import Layout from '../layouts/Layout.astro';
import Card from '../components/Card.astro';
import { getCollection } from 'astro:content';

// Static data fetching at build time
const posts = await getCollection('blog');
const featuredPosts = posts.filter(p => p.data.featured);
---

<Layout title="My Blog">
  <main>
    <h1>Welcome to my blog</h1>
    
    <!-- Static HTML - zero JavaScript! -->
    <section class="posts">
      {featuredPosts.map((post) => (
        <Card
          title={post.data.title}
          description={post.data.description}
          href={\`/blog/\${post.slug}\`}
        />
      ))}
    </section>
  </main>
</Layout>

<style>
  /* Scoped CSS by default */
  h1 {
    font-size: 3rem;
    background: linear-gradient(to right, #4F46E5, #EC4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
</style>`;

const astroIslandsCode = `---
// Astro Islands: Selective Hydration
import StaticHeader from '../components/Header.astro';
import Counter from '../components/Counter.tsx';   // React
import Carousel from '../components/Carousel.vue'; // Vue
import Form from '../components/Form.svelte';      // Svelte
---

<!-- Static - zero JS shipped -->
<StaticHeader />

<!-- Island with client:load - hydrate immediately -->
<Counter client:load initialCount={5} />

<!-- Island with client:visible - hydrate when visible -->
<Carousel client:visible images={images} />

<!-- Island with client:idle - hydrate when browser idle -->
<Form client:idle />

<!-- Island with client:media - hydrate on media query -->
<MobileMenu client:media="(max-width: 768px)" />

<!-- Island with client:only - skip SSR, client-only -->
<HeavyChart client:only="react" data={chartData} />

<!-- No client: directive = static HTML only! -->
<Footer />`;

const contentCollectionsCode = `// Astro Content Collections
// src/content/config.ts
import { z, defineCollection } from 'astro:content';

const blogCollection = defineCollection({
  type: 'content', // Markdown/MDX
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    author: z.string().default('Anonymous'),
    tags: z.array(z.string()).optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const authorsCollection = defineCollection({
  type: 'data', // JSON/YAML
  schema: z.object({
    name: z.string(),
    avatar: z.string(),
    bio: z.string(),
    social: z.object({
      twitter: z.string().optional(),
      github: z.string().optional(),
    }),
  }),
});

export const collections = {
  blog: blogCollection,
  authors: authorsCollection,
};

// Usage in .astro file:
const allPosts = await getCollection('blog', 
  ({ data }) => !data.draft
);`;

export default function Slide92({ isActive }: { isActive: boolean }) {
  const [activeIsland, setActiveIsland] = useState<number | null>(null);

  useEffect(() => {
    if (!isActive) {
      setActiveIsland(null);
      return;
    }

    const interval = setInterval(() => {
      setActiveIsland(prev => {
        if (prev === null || prev >= 4) return 0;
        return prev + 1;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isActive]);

  const clientDirectives = [
    { 
      directive: 'client:load', 
      when: 'Immediately', 
      use: 'Critical interactivity',
      color: 'bg-blue-400'
    },
    { 
      directive: 'client:idle', 
      when: 'Browser idle', 
      use: 'Non-critical components',
      color: 'bg-green-400'
    },
    { 
      directive: 'client:visible', 
      when: 'In viewport', 
      use: 'Below-fold content',
      color: 'bg-purple-400'
    },
    { 
      directive: 'client:media', 
      when: 'Media query', 
      use: 'Responsive components',
      color: 'bg-amber-400'
    },
    { 
      directive: 'client:only', 
      when: 'Client only', 
      use: 'No SSR needed',
      color: 'bg-red-400'
    },
  ];

  const integrations = [
    { name: 'React', icon: '⚛️', color: 'text-cyan-400' },
    { name: 'Vue', icon: '💚', color: 'text-green-400' },
    { name: 'Svelte', icon: '🔥', color: 'text-orange-400' },
    { name: 'Solid', icon: '🧊', color: 'text-blue-400' },
    { name: 'Preact', icon: '⚡', color: 'text-purple-400' },
    { name: 'Lit', icon: '🔥', color: 'text-amber-400' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Zero JavaScript by Default, Islands Architecture"
      >
        Astro: The Content-First Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Astro Basics */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-purple-400" />
            .astro Components
          </h4>
          <CodeBlock 
            code={astroBasicCode} 
            language="astro" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Islands */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Islands Architecture
          </h4>
          <CodeBlock 
            code={astroIslandsCode} 
            language="astro" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Content Collections */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Globe className="w-4 h-4 text-amber-400" />
            Content Collections
          </h4>
          <CodeBlock 
            code={contentCollectionsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Islands Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-neon-pink-400" />
            Islands Architecture Visualized
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Page visualization */}
            <div className="relative h-64 bg-gradient-to-b from-slate-800/50 to-slate-900/50 rounded-xl border border-white/10 overflow-hidden">
              {/* Static header */}
              <div className="h-12 bg-white/10 border-b border-white/20 flex items-center px-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-400/50" />
                  <div className="w-3 h-3 rounded-full bg-green-400/50" />
                </div>
                <span className="ml-4 text-xs text-white/50">Static Header (0 KB JS)</span>
              </div>

              {/* Content area */}
              <div className="p-4 grid grid-cols-3 gap-3">
                {/* Static content */}
                <div className="col-span-2 space-y-2">
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                  <div className="h-3 bg-white/5 rounded w-full" />
                  <div className="h-3 bg-white/5 rounded w-5/6" />
                  <div className="h-3 bg-white/5 rounded w-4/5" />
                </div>

                {/* Interactive island */}
                <motion.div
                  className={`p-3 rounded-lg border-2 transition-all ${
                    activeIsland === 0
                      ? 'bg-blue-500/20 border-blue-400 shadow-lg shadow-blue-500/30'
                      : 'bg-white/5 border-white/20'
                  }`}
                  animate={{ scale: activeIsland === 0 ? 1.05 : 1 }}
                >
                  <div className="text-xs font-semibold text-blue-400">⚛️ Counter</div>
                  <div className="text-[10px] text-white/40">client:load</div>
                </motion.div>

                {/* More static */}
                <div className="col-span-2 space-y-2 mt-2">
                  <div className="h-3 bg-white/5 rounded w-full" />
                  <div className="h-3 bg-white/5 rounded w-3/4" />
                </div>

                {/* Vue island */}
                <motion.div
                  className={`p-3 rounded-lg border-2 transition-all ${
                    activeIsland === 1
                      ? 'bg-green-500/20 border-green-400 shadow-lg shadow-green-500/30'
                      : 'bg-white/5 border-white/20'
                  }`}
                  animate={{ scale: activeIsland === 1 ? 1.05 : 1 }}
                >
                  <div className="text-xs font-semibold text-green-400">💚 Carousel</div>
                  <div className="text-[10px] text-white/40">client:visible</div>
                </motion.div>

                {/* Svelte island */}
                <motion.div
                  className={`p-3 rounded-lg border-2 transition-all col-span-2 ${
                    activeIsland === 2
                      ? 'bg-orange-500/20 border-orange-400 shadow-lg shadow-orange-500/30'
                      : 'bg-white/5 border-white/20'
                  }`}
                  animate={{ scale: activeIsland === 2 ? 1.05 : 1 }}
                >
                  <div className="text-xs font-semibold text-orange-400">🔥 Contact Form</div>
                  <div className="text-[10px] text-white/40">client:idle</div>
                </motion.div>
              </div>

              {/* Static footer */}
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-white/5 border-t border-white/10 flex items-center justify-center">
                <span className="text-[10px] text-white/40">Static Footer (0 KB JS)</span>
              </div>
            </div>

            {/* Client Directives */}
            <div className="space-y-4">
              <div className="text-xs text-white/50 mb-2">Client Directives</div>
              <div className="space-y-2">
                {clientDirectives.map((dir, i) => (
                  <motion.div
                    key={dir.directive}
                    className="flex items-center gap-3 p-2 rounded-lg bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <div className={`w-3 h-3 rounded-full ${dir.color}`} />
                    <div className="flex-1">
                      <code className="text-xs font-mono text-purple-400">{dir.directive}</code>
                      <div className="text-[10px] text-white/40">{dir.use}</div>
                    </div>
                    <div className="text-xs text-white/50">{dir.when}</div>
                  </motion.div>
                ))}
              </div>

              {/* Framework integrations */}
              <div className="mt-4 p-3 rounded-lg bg-purple-500/10 border border-purple-400/30">
                <div className="text-xs font-semibold text-purple-400 mb-2 flex items-center gap-2">
                  <Server className="w-3 h-3" />
                  Framework Agnostic
                </div>
                <div className="flex gap-2 flex-wrap">
                  {integrations.map((fw, i) => (
                    <motion.div
                      key={fw.name}
                      className="flex items-center gap-1 px-2 py-1 rounded bg-white/10"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.05 }}
                    >
                      <span>{fw.icon}</span>
                      <span className={`text-xs ${fw.color}`}>{fw.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Zero JS Default', desc: 'Ship HTML only', icon: '0️⃣' },
              { label: 'Any Framework', desc: 'React, Vue, Svelte...', icon: '🔌' },
              { label: 'Content Focus', desc: 'Type-safe content', icon: '📝' },
              { label: 'View Transitions', desc: 'Built-in animations', icon: '✨' },
              { label: 'Perfect Lighthouse', desc: '100/100 scores', icon: '💯' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-purple-500/10 border border-purple-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.05 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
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
