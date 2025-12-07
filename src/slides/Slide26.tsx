import React from 'react';
import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock, AnimatedBarChart } from '@/components/ui';
import { Server, Zap, Users, Clock } from 'lucide-react';

const goCode = `// Go - Simplicity and Concurrency
package main

import (
    "fmt"
    "net/http"
    "sync"
)

func fetchURL(url string, wg *sync.WaitGroup) {
    defer wg.Done()
    resp, _ := http.Get(url)
    fmt.Printf("%s: %d\\n", url, resp.StatusCode)
}

func main() {
    urls := []string{
        "https://google.com",
        "https://github.com",
        "https://golang.org",
    }
    
    var wg sync.WaitGroup
    for _, url := range urls {
        wg.Add(1)
        go fetchURL(url, &wg) // Goroutine!
    }
    wg.Wait()
}`;

const pythonCode = `# Python - Expressiveness over speed
import asyncio
import aiohttp

async def fetch_url(session, url):
    async with session.get(url) as response:
        print(f"{url}: {response.status}")

async def main():
    urls = [
        "https://google.com",
        "https://github.com",
        "https://python.org",
    ]
    
    async with aiohttp.ClientSession() as session:
        tasks = [fetch_url(session, url) 
                 for url in urls]
        await asyncio.gather(*tasks)

asyncio.run(main())`;

const httpBenchmark = [
  { label: 'Go (net/http)', value: 285000, color: '#00ADD8' },
  { label: 'Rust (actix)', value: 320000, color: '#f97316' },
  { label: 'Java (Spring)', value: 95000, color: '#ED8B00' },
  { label: 'Node.js', value: 78000, color: '#339933' },
  { label: 'Python (FastAPI)', value: 12000, color: '#3776AB' },
];

const memoryPerRequest = [
  { label: 'Go', value: 2, color: '#00ADD8' },
  { label: 'Rust', value: 1.5, color: '#f97316' },
  { label: 'Node.js', value: 8, color: '#339933' },
  { label: 'Java', value: 45, color: '#ED8B00' },
  { label: 'Python', value: 12, color: '#3776AB' },
];

const features = [
  { name: 'Learning Curve', go: '⭐⭐', python: '⭐' },
  { name: 'Concurrency', go: 'Goroutines', python: 'asyncio/threads' },
  { name: 'Type System', go: 'Static', python: 'Dynamic (typing hints)' },
  { name: 'Deployment', go: 'Single binary', python: 'Runtime required' },
  { name: 'Best For', go: 'Microservices, CLI', python: 'ML, Scripts, APIs' },
];

export default function Slide26({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="The backend language showdown"
      >
        Go vs Python: Speed vs Simplicity
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Go code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="text-cyan-400">🐹</span>
            Go - Goroutines
          </h4>
          <CodeBlock code={goCode} language="go" showLineNumbers={false} />
        </GlassCard>

        {/* Python code */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <span className="text-blue-400">🐍</span>
            Python - asyncio
          </h4>
          <CodeBlock code={pythonCode} language="python" showLineNumbers={false} />
        </GlassCard>

        {/* HTTP benchmark */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Server className="w-4 h-4 text-matrix-green-400" />
            HTTP Requests/sec (higher is better)
          </h4>
          <AnimatedBarChart data={httpBenchmark} maxValue={350000} height={140} />
        </GlassCard>

        {/* Memory per request */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            Memory per Request (KB, lower is better)
          </h4>
          <AnimatedBarChart data={memoryPerRequest} maxValue={50} height={140} />
        </GlassCard>
      </div>

      {/* Feature comparison */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="font-semibold text-white/60">Feature</div>
            <div className="font-semibold text-center text-cyan-400">Go</div>
            <div className="font-semibold text-center text-blue-400">Python</div>
            
            {features.map((f, i) => (
              <React.Fragment key={f.name}>
                <div className="text-white/70 py-1 border-t border-white/5">{f.name}</div>
                <div className="text-center text-white/80 py-1 border-t border-white/5">{f.go}</div>
                <div className="text-center text-white/80 py-1 border-t border-white/5">{f.python}</div>
              </React.Fragment>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Bottom insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">Choose Go</span>{' '}
          <span className="text-white/60">for high-performance services.</span>{' '}
          <span className="text-cyber-violet-400 font-semibold">Choose Python</span>{' '}
          <span className="text-white/60">for rapid development, ML, and data science.</span>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
