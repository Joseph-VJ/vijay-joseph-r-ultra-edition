import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, Box, Repeat, Palette, LayoutGrid, Sparkles } from 'lucide-react';

const remixLoaderCode = `// Remix: Web Standards First
// app/routes/posts.$slug.tsx

import type { LoaderFunctionArgs, MetaFunction } from '@remix-run/node';
import { json } from '@remix-run/node';
import { useLoaderData, useActionData, Form } from '@remix-run/react';

// Loader runs on SERVER - parallel data fetching
export async function loader({ params, request }: LoaderFunctionArgs) {
  const post = await db.post.findUnique({
    where: { slug: params.slug }
  });
  
  if (!post) {
    throw new Response('Not Found', { status: 404 });
  }
  
  // Return with proper HTTP caching
  return json(
    { post },
    { headers: { 'Cache-Control': 'max-age=300' } }
  );
}

// Meta function for SEO
export const meta: MetaFunction<typeof loader> = ({ data }) => {
  return [
    { title: data.post.title },
    { name: 'description', content: data.post.excerpt }
  ];
};

// Component uses loader data - fully typed!
export default function PostPage() {
  const { post } = useLoaderData<typeof loader>();
  
  return (
    <article>
      <h1>{post.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </article>
  );
}`;

const remixActionCode = `// Remix Actions: Progressive Enhancement
import type { ActionFunctionArgs } from '@remix-run/node';
import { redirect, json } from '@remix-run/node';
import { Form, useActionData, useNavigation } from '@remix-run/react';

// Action handles POST/PUT/PATCH/DELETE
export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const title = formData.get('title');
  const content = formData.get('content');
  
  // Server-side validation
  const errors: Record<string, string> = {};
  if (!title) errors.title = 'Title is required';
  if (!content) errors.content = 'Content is required';
  
  if (Object.keys(errors).length) {
    return json({ errors }, { status: 400 });
  }
  
  await db.post.create({ data: { title, content } });
  return redirect('/posts');
}

export default function NewPost() {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  
  return (
    // Works WITHOUT JavaScript! (Progressive Enhancement)
    <Form method="post">
      <input name="title" />
      {actionData?.errors?.title && (
        <span className="error">{actionData.errors.title}</span>
      )}
      
      <textarea name="content" />
      <button disabled={isSubmitting}>
        {isSubmitting ? 'Creating...' : 'Create Post'}
      </button>
    </Form>
  );
}`;

const remixFeaturesCode = `// Remix Advanced Features

// 1. Nested Routes with Parallel Loading
// routes/dashboard.tsx (parent)
// routes/dashboard.analytics.tsx (child)
// routes/dashboard.settings.tsx (child)

// 2. Error Boundaries per Route
export function ErrorBoundary() {
  const error = useRouteError();
  
  if (isRouteErrorResponse(error)) {
    return <div>Error {error.status}: {error.data}</div>;
  }
  
  return <div>Unexpected error occurred</div>;
}

// 3. Fetchers for Non-Navigation Mutations
function LikeButton({ postId }: { postId: string }) {
  const fetcher = useFetcher();
  
  return (
    <fetcher.Form method="post" action="/like">
      <input type="hidden" name="postId" value={postId} />
      <button disabled={fetcher.state !== 'idle'}>
        {fetcher.state === 'submitting' ? '❤️' : '🤍'}
      </button>
    </fetcher.Form>
  );
}

// 4. Resource Routes (API endpoints)
// routes/api.posts.ts
export async function loader() {
  const posts = await db.post.findMany();
  return json(posts);
}

// 5. Defer for Streaming
export async function loader() {
  return defer({
    critical: await getCriticalData(),
    lazy: getLazyData() // Promise - streams later
  });
}`;

export default function Slide93({ isActive }: { isActive: boolean }) {
  const [dataFlowStep, setDataFlowStep] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setDataFlowStep(0);
      return;
    }

    const interval = setInterval(() => {
      setDataFlowStep(prev => (prev + 1) % 6);
    }, 1000);

    return () => clearInterval(interval);
  }, [isActive]);

  const dataFlow = [
    { step: 'Request', icon: '📥', desc: 'User navigates' },
    { step: 'Loader', icon: '⚙️', desc: 'Parallel fetch' },
    { step: 'Render', icon: '🎨', desc: 'Server HTML' },
    { step: 'Hydrate', icon: '💧', desc: 'Interactive' },
    { step: 'Action', icon: '📤', desc: 'Form submit' },
    { step: 'Revalidate', icon: '🔄', desc: 'Fresh data' },
  ];

  const remixVsNext = [
    { feature: 'Data Loading', remix: 'Loaders', next: 'RSC / fetch', winner: 'tie' },
    { feature: 'Mutations', remix: 'Actions', next: 'Server Actions', winner: 'tie' },
    { feature: 'Caching', remix: 'HTTP Cache', next: 'Built-in cache()', winner: 'next' },
    { feature: 'No JS', remix: '✅ Works', next: '❌ Hydration needed', winner: 'remix' },
    { feature: 'Streaming', remix: 'defer()', next: 'Suspense', winner: 'tie' },
    { feature: 'Nested Routes', remix: 'Native', next: 'Layout.tsx', winner: 'remix' },
  ];

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Web Standards, Progressive Enhancement"
      >
        Remix: Full Stack Web Framework
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Loaders */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Box className="w-4 h-4 text-blue-400" />
            Loaders (Data Fetching)
          </h4>
          <CodeBlock 
            code={remixLoaderCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Actions */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Repeat className="w-4 h-4 text-purple-400" />
            Actions (Mutations)
          </h4>
          <CodeBlock 
            code={remixActionCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Features */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Advanced Features
          </h4>
          <CodeBlock 
            code={remixFeaturesCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Data Flow & Comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-neon-pink-400" />
            Remix Request/Response Cycle
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Data flow visualization */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                {dataFlow.map((step, i) => (
                  <motion.div
                    key={step.step}
                    className="flex-1 relative"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                  >
                    <div className="flex flex-col items-center">
                      <motion.div
                        className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all ${
                          i === dataFlowStep
                            ? 'bg-blue-500/30 border-2 border-blue-400 shadow-lg shadow-blue-500/30'
                            : i < dataFlowStep
                            ? 'bg-matrix-green-500/20 border border-matrix-green-400/50'
                            : 'bg-white/5 border border-white/20'
                        }`}
                        animate={{ scale: i === dataFlowStep ? 1.15 : 1 }}
                      >
                        {step.icon}
                      </motion.div>
                      <span className={`mt-1 text-[10px] font-semibold ${
                        i === dataFlowStep ? 'text-blue-400' : 'text-white/50'
                      }`}>
                        {step.step}
                      </span>
                      <span className="text-[8px] text-white/30">{step.desc}</span>
                    </div>
                    
                    {i < dataFlow.length - 1 && (
                      <div className="absolute top-6 right-0 translate-x-1/2 text-white/20">→</div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Progressive enhancement box */}
              <motion.div
                className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-400/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Palette className="w-5 h-5 text-blue-400" />
                  <span className="text-sm font-semibold text-blue-400">Progressive Enhancement</span>
                </div>
                <div className="text-xs text-white/60">
                  Remix forms work <span className="text-matrix-green-400 font-semibold">without JavaScript</span>. 
                  The server handles everything via standard HTTP. JavaScript enhances the experience with 
                  client-side transitions, optimistic UI, and pending states.
                </div>
              </motion.div>
            </div>

            {/* Remix vs Next comparison */}
            <div className="space-y-3">
              <div className="text-xs text-white/50 mb-2 flex items-center gap-2">
                <LayoutGrid className="w-3 h-3" />
                Remix vs Next.js
              </div>
              <div className="grid grid-cols-3 gap-1 text-xs font-semibold pb-2 border-b border-white/10">
                <div className="text-white/50">Feature</div>
                <div className="text-center text-blue-400">Remix</div>
                <div className="text-center text-white/70">Next.js</div>
              </div>
              {remixVsNext.map((item, i) => (
                <motion.div
                  key={item.feature}
                  className="grid grid-cols-3 gap-1 text-xs py-1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                >
                  <div className="text-white/60">{item.feature}</div>
                  <div className={`text-center font-mono ${
                    item.winner === 'remix' ? 'text-blue-400 font-bold' : 'text-blue-400/70'
                  }`}>
                    {item.remix}
                  </div>
                  <div className={`text-center font-mono ${
                    item.winner === 'next' ? 'text-white font-bold' : 'text-white/50'
                  }`}>
                    {item.next}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Key principles */}
          <div className="grid grid-cols-5 gap-2 mt-4 pt-4 border-t border-white/10">
            {[
              { label: 'Web Standards', desc: 'Fetch, FormData, URL', icon: '🌐' },
              { label: 'HTTP Caching', desc: 'CDN-friendly responses', icon: '💾' },
              { label: 'Nested Routes', desc: 'Parallel data loading', icon: '🪆' },
              { label: 'Error Boundaries', desc: 'Graceful degradation', icon: '🛡️' },
              { label: 'Optimistic UI', desc: 'Instant feedback', icon: '⚡' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="text-center p-2 rounded-lg bg-blue-500/10 border border-blue-400/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.05 }}
              >
                <div className="text-xl mb-1">{item.icon}</div>
                <div className="text-xs font-semibold text-blue-400">{item.label}</div>
                <div className="text-[10px] text-white/50">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
