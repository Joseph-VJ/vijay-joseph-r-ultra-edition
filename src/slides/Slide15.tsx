import { motion } from 'framer-motion';
import { SlideLayout, SlideTitle, GlassCard, CodeComparison } from '@/components/ui';
import { Zap, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

const promiseCode = `// Promise Chain (Pre-async/await)
function fetchUserData(userId) {
  return fetch(\`/api/users/\${userId}\`)
    .then(response => {
      if (!response.ok) {
        throw new Error('User not found');
      }
      return response.json();
    })
    .then(user => {
      return fetch(\`/api/posts?userId=\${user.id}\`);
    })
    .then(response => response.json())
    .then(posts => {
      console.log('User posts:', posts);
      return posts;
    })
    .catch(error => {
      console.error('Error:', error);
      throw error;
    });
}`;

const asyncCode = `// Async/Await (Modern approach)
async function fetchUserData(userId) {
  try {
    const userResponse = await fetch(\`/api/users/\${userId}\`);
    
    if (!userResponse.ok) {
      throw new Error('User not found');
    }
    
    const user = await userResponse.json();
    const postsResponse = await fetch(\`/api/posts?userId=\${user.id}\`);
    const posts = await postsResponse.json();
    
    console.log('User posts:', posts);
    return posts;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}`;

const executionFlow = [
  { label: 'async function called', type: 'start' },
  { label: 'Returns Promise immediately', type: 'sync' },
  { label: 'First await - suspend', type: 'await' },
  { label: 'Microtask queue: resume', type: 'micro' },
  { label: 'Second await - suspend', type: 'await' },
  { label: 'Microtask queue: resume', type: 'micro' },
  { label: 'Function completes', type: 'end' },
];

export default function Slide15({ isActive }: { isActive: boolean }) {
  return (
    <SlideLayout>
      <SlideTitle
        subtitle="How async/await actually compiles to Promises and state machines"
      >
        Async/Await Under the Hood
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
        {/* Code comparison */}
        <div className="lg:col-span-2">
          <CodeComparison
            leftCode={promiseCode}
            rightCode={asyncCode}
            leftTitle="Promise Chains"
            rightTitle="Async/Await"
            language="typescript"
          />
        </div>

        {/* Execution flow visualization */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyber-violet-400" />
            Execution Flow
          </h4>
          
          <div className="space-y-2">
            {executionFlow.map((step, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-3 p-2 rounded-lg ${
                  step.type === 'await' 
                    ? 'bg-amber-500/10 border border-amber-500/30' 
                    : step.type === 'micro'
                    ? 'bg-matrix-green-500/10 border border-matrix-green-500/30'
                    : 'bg-white/5'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="text-xs text-white/40 w-6">{i + 1}</span>
                <span className="text-sm">{step.label}</span>
                {step.type === 'await' && (
                  <span className="ml-auto text-xs text-amber-400">SUSPEND</span>
                )}
                {step.type === 'micro' && (
                  <span className="ml-auto text-xs text-matrix-green-400">RESUME</span>
                )}
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Key insights */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-matrix-green-400" />
            Key Insights
          </h4>
          
          <div className="space-y-4">
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <CheckCircle className="w-5 h-5 text-matrix-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Syntactic Sugar</p>
                <p className="text-xs text-white/60">
                  async/await compiles to Promise chains + generator-like state machine
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <CheckCircle className="w-5 h-5 text-matrix-green-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Same Event Loop</p>
                <p className="text-xs text-white/60">
                  await schedules continuation as microtask, exactly like .then()
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Sequential by Default</p>
                <p className="text-xs text-white/60">
                  Each await blocks. Use Promise.all() for parallel execution!
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <CheckCircle className="w-5 h-5 text-cyber-violet-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium">Try/Catch Works!</p>
                <p className="text-xs text-white/60">
                  Unlike .catch(), you get proper stack traces and can use finally
                </p>
              </div>
            </motion.div>
          </div>

          {/* Warning box */}
          <motion.div
            className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-red-400">Common Mistake</p>
                <pre className="text-xs mt-1 text-white/70">
{`// ❌ Sequential (slow)
const a = await fetchA();
const b = await fetchB();

// ✅ Parallel (fast)
const [a, b] = await Promise.all([
  fetchA(), fetchB()
]);`}
                </pre>
              </div>
            </div>
          </motion.div>
        </GlassCard>
      </div>

      {/* Bottom insight */}
      <motion.div
        className="mt-4 p-3 rounded-xl bg-gradient-to-r from-cyber-violet-500/10 to-matrix-green-500/10 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-center text-sm">
          <span className="text-cyber-violet-400 font-semibold">💡 Remember:</span>{' '}
          async functions ALWAYS return a Promise. Even <code className="text-matrix-green-400">return 42</code> becomes <code className="text-matrix-green-400">Promise.resolve(42)</code>
        </p>
      </motion.div>
    </SlideLayout>
  );
}
