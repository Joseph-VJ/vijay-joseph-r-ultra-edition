import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Zap, RefreshCw, Database, Layers, ArrowRight, Clock } from 'lucide-react';

const hooksCode = `// React Hooks Internals
// Hooks are stored in a linked list on the fiber

interface Hook {
  memoizedState: any;      // Current state value
  baseState: any;          // State before updates in queue
  baseQueue: Update | null; // Circular linked list of updates
  queue: UpdateQueue;       // Pending updates
  next: Hook | null;        // Next hook in the list
}

// useState implementation
function useState<T>(initialState: T): [T, Dispatch<T>] {
  return useReducer(basicStateReducer, initialState);
}

function useReducer<S, A>(
  reducer: (s: S, a: A) => S,
  initialState: S
): [S, Dispatch<A>] {
  const hook = mountWorkInProgressHook();
  
  hook.memoizedState = initialState;
  
  const queue: UpdateQueue<A> = {
    pending: null,
    dispatch: null,
    lastRenderedReducer: reducer,
    lastRenderedState: initialState,
  };
  
  hook.queue = queue;
  
  const dispatch = queue.dispatch = dispatchAction.bind(
    null,
    currentlyRenderingFiber,
    queue
  );
  
  return [hook.memoizedState, dispatch];
}

// Why hooks must be called in same order:
// React uses call order as the "key" for each hook
// Changing order = corrupted state`;

const effectsCode = `// useEffect Internals
function useEffect(
  create: () => (() => void) | void,
  deps?: DependencyList
): void {
  const hook = mountWorkInProgressHook();
  const nextDeps = deps === undefined ? null : deps;
  
  // Store effect on the hook
  hook.memoizedState = pushEffect(
    HasEffect | Passive, // Flags
    create,
    undefined,          // Destroy function (set after first run)
    nextDeps
  );
}

// Effect execution phases:
// 1. Render: Collect effects, don't run them
// 2. Commit (layout phase): Run useLayoutEffect
// 3. Commit (passive phase): Run useEffect async

function commitPassiveEffects(finishedWork: Fiber) {
  // Run destroy functions from previous render
  commitPassiveUnmountEffects(finishedWork);
  
  // Run create functions for this render
  commitPassiveMountEffects(finishedWork);
}

// useLayoutEffect runs synchronously after DOM mutations
// but before browser paint - can cause jank!

// useMemo & useCallback
function useMemo<T>(
  nextCreate: () => T,
  deps: DependencyList
): T {
  const hook = mountWorkInProgressHook();
  const nextDeps = deps === undefined ? null : deps;
  const nextValue = nextCreate();
  
  hook.memoizedState = [nextValue, nextDeps];
  return nextValue;
}`;

const advancedHooksCode = `// Advanced Hook Patterns

// 1. useTransition - Concurrent Features
function useTransition(): [boolean, TransitionStartFunction] {
  const [isPending, setPending] = useState(false);
  
  const startTransition = useCallback((callback: () => void) => {
    setPending(true);
    
    // Run at transition priority (interruptible)
    ReactDOM.unstable_runWithPriority(
      ReactDOM.unstable_LowPriority,
      () => {
        callback();
        setPending(false);
      }
    );
  }, []);
  
  return [isPending, startTransition];
}

// 2. useDeferredValue - Defer expensive renders
function useDeferredValue<T>(value: T): T {
  const [deferredValue, setDeferredValue] = useState(value);
  
  useEffect(() => {
    // Update deferred value at lower priority
    startTransition(() => setDeferredValue(value));
  }, [value]);
  
  return deferredValue;
}

// 3. useSyncExternalStore - External state
function useSyncExternalStore<T>(
  subscribe: (onStoreChange: () => void) => () => void,
  getSnapshot: () => T,
  getServerSnapshot?: () => T
): T {
  const value = getSnapshot();
  
  useEffect(() => {
    return subscribe(() => {
      // Force re-render when store changes
      forceUpdate();
    });
  }, [subscribe]);
  
  return value;
}

// 4. useId - Stable unique IDs for accessibility
const id = useId(); // Returns ':r0:', ':r1:', etc.`;

const hookPhases = [
  { name: 'mount', hooks: ['useState', 'useEffect', 'useMemo'] },
  { name: 'update', hooks: ['compare deps', 'skip/run effect', 'return memoized'] },
  { name: 'unmount', hooks: ['cleanup effects', 'remove from list'] },
];

export default function Slide83({ isActive }: { isActive: boolean }) {
  const [currentPhase, setCurrentPhase] = useState(0);
  const [hookList, setHookList] = useState<string[]>([]);

  useEffect(() => {
    if (!isActive) {
      setCurrentPhase(0);
      setHookList([]);
      return;
    }

    const hooks = ['useState(0)', 'useEffect(fn)', 'useMemo(fn)', 'useCallback(fn)'];
    let index = 0;

    const interval = setInterval(() => {
      if (index < hooks.length) {
        setHookList(prev => [...prev, hooks[index]]);
        index++;
      } else {
        setCurrentPhase(prev => (prev + 1) % 3);
        setHookList([]);
        index = 0;
      }
    }, 600);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="useState, useEffect & Advanced Patterns"
      >
        React Hooks Internals
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Hooks Internals */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4 text-cyan-400" />
            Hook Data Structure
          </h4>
          <CodeBlock 
            code={hooksCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Effects */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-matrix-green-400" />
            Effects & Memoization
          </h4>
          <CodeBlock 
            code={effectsCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Advanced Hooks */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Database className="w-4 h-4 text-amber-400" />
            Advanced Hooks
          </h4>
          <CodeBlock 
            code={advancedHooksCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Hook Linked List Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-4 h-4 text-neon-pink-400" />
            Hook Linked List (Fiber.memoizedState)
          </h4>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Hook chain visualization */}
            <div className="flex items-center gap-2 flex-wrap">
              {hookList.map((hook, i) => (
                <motion.div
                  key={i}
                  className="flex items-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="px-3 py-2 rounded-lg bg-cyber-violet-500/20 border border-cyber-violet-400/50 text-sm font-mono">
                    {hook}
                  </div>
                  {i < hookList.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-white/30 mx-1" />
                  )}
                </motion.div>
              ))}
              {hookList.length === 0 && (
                <span className="text-white/30 text-sm">Building hook list...</span>
              )}
              {hookList.length > 0 && (
                <motion.span 
                  className="text-xs text-white/30 ml-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  → null
                </motion.span>
              )}
            </div>

            {/* Phase indicator */}
            <div className="space-y-2">
              {hookPhases.map((phase, i) => (
                <motion.div
                  key={phase.name}
                  className={`p-2 rounded-lg border transition-all ${
                    i === currentPhase
                      ? 'bg-matrix-green-500/20 border-matrix-green-400'
                      : 'bg-white/5 border-white/10'
                  }`}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-sm font-semibold capitalize ${
                      i === currentPhase ? 'text-matrix-green-400' : 'text-white/50'
                    }`}>
                      {phase.name}
                    </span>
                    <div className="flex gap-1">
                      {phase.hooks.map((h, j) => (
                        <span key={j} className="text-[10px] px-1.5 py-0.5 bg-white/10 rounded">
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Rules of Hooks */}
          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-400/30">
              <div className="text-sm font-semibold text-red-400 mb-2">❌ Don't</div>
              <ul className="text-xs text-white/60 space-y-1">
                <li>• Call hooks inside loops</li>
                <li>• Call hooks inside conditions</li>
                <li>• Call hooks in nested functions</li>
                <li>• Call hooks in class components</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30">
              <div className="text-sm font-semibold text-matrix-green-400 mb-2">✓ Do</div>
              <ul className="text-xs text-white/60 space-y-1">
                <li>• Call at top level of function</li>
                <li>• Call in same order every render</li>
                <li>• Custom hooks start with "use"</li>
                <li>• Use eslint-plugin-react-hooks</li>
              </ul>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
