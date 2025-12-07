import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Layers, GitBranch, RefreshCw, Zap, Clock, ArrowRight } from 'lucide-react';

const fiberCode = `// React Fiber Architecture
// Fiber = Unit of work representing a component

interface Fiber {
  type: ComponentType | string;  // Component function or 'div', 'span'
  key: string | null;
  stateNode: HTMLElement | null; // DOM node for host components
  
  // Fiber tree structure
  return: Fiber | null;    // Parent
  child: Fiber | null;     // First child
  sibling: Fiber | null;   // Next sibling
  
  // Work tracking
  pendingProps: Props;
  memoizedProps: Props;
  memoizedState: State;
  
  // Effect tracking
  flags: EffectFlags;      // Placement, Update, Deletion
  subtreeFlags: EffectFlags;
  
  // Priority & scheduling
  lanes: Lanes;            // Priority bitmask
  childLanes: Lanes;
  
  // Alternate for double buffering
  alternate: Fiber | null; // "Work in progress" or "Current"
}

// Fiber enables:
// 1. Pause work and come back later
// 2. Assign priority to different types of work
// 3. Reuse previously completed work
// 4. Abort work if no longer needed`;

const reconciliationCode = `// Reconciliation Algorithm
function reconcileChildren(
  returnFiber: Fiber,
  currentFirstChild: Fiber | null,
  newChildren: ReactElement[]
): Fiber | null {
  // Step 1: Handle first pass - same position, same key
  let oldFiber = currentFirstChild;
  let newIdx = 0;
  let lastPlacedIndex = 0;
  
  for (; oldFiber !== null && newIdx < newChildren.length; newIdx++) {
    const newChild = newChildren[newIdx];
    
    if (oldFiber.key === newChild.key) {
      // Same key - can reuse fiber
      const existing = useFiber(oldFiber, newChild.props);
      existing.return = returnFiber;
      
      if (oldFiber.index < lastPlacedIndex) {
        // Moved - needs placement
        existing.flags |= Placement;
      } else {
        lastPlacedIndex = oldFiber.index;
      }
      
      oldFiber = oldFiber.sibling;
    } else {
      break; // Key mismatch - switch to map lookup
    }
  }
  
  // Step 2: Build map of remaining old fibers
  const existingChildren = mapRemainingChildren(oldFiber);
  
  // Step 3: Match remaining new children
  for (; newIdx < newChildren.length; newIdx++) {
    const newChild = newChildren[newIdx];
    const matchedFiber = existingChildren.get(newChild.key);
    // ... continue matching
  }
  
  // Step 4: Delete any remaining old children
  existingChildren.forEach(child => deleteChild(returnFiber, child));
}`;

const schedulerCode = `// React Concurrent Scheduler
const priorities = {
  ImmediatePriority: 1,    // Sync, blocking
  UserBlockingPriority: 2, // 250ms deadline
  NormalPriority: 3,       // 5s deadline  
  LowPriority: 4,          // 10s deadline
  IdlePriority: 5,         // No deadline
};

function workLoop(deadline: IdleDeadline) {
  let shouldYield = false;
  
  while (workInProgress !== null && !shouldYield) {
    // Perform unit of work
    workInProgress = performUnitOfWork(workInProgress);
    
    // Check if we should yield to browser
    shouldYield = deadline.timeRemaining() < 1;
  }
  
  if (workInProgress !== null) {
    // More work to do - schedule continuation
    requestIdleCallback(workLoop);
  } else {
    // Render phase complete - commit
    commitRoot();
  }
}

// Start transitions at lower priority
function startTransition(callback: () => void) {
  const prevPriority = currentPriority;
  currentPriority = TransitionPriority;
  
  try {
    callback();
  } finally {
    currentPriority = prevPriority;
  }
}

// useTransition hook
const [isPending, startTransition] = useTransition();`;

interface FiberNode {
  name: string;
  children?: FiberNode[];
  status: 'pending' | 'rendering' | 'complete';
}

const fiberTree: FiberNode = {
  name: 'App',
  status: 'complete',
  children: [
    { 
      name: 'Header', 
      status: 'complete',
      children: [
        { name: 'Logo', status: 'complete' },
        { name: 'Nav', status: 'complete' },
      ]
    },
    { 
      name: 'Main', 
      status: 'rendering',
      children: [
        { name: 'Sidebar', status: 'complete' },
        { name: 'Content', status: 'rendering' },
      ]
    },
    { name: 'Footer', status: 'pending' },
  ]
};

export default function Slide82({ isActive }: { isActive: boolean }) {
  const [renderPhase, setRenderPhase] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setRenderPhase(0);
      return;
    }

    const interval = setInterval(() => {
      setRenderPhase(prev => (prev + 1) % 6);
    }, 800);

    return () => clearInterval(interval);
  }, [isActive]);

  const renderFiberNode = (node: FiberNode, depth: number = 0): JSX.Element => {
    const phaseStatus = renderPhase > depth * 2 ? 'complete' : 
                        renderPhase === depth * 2 ? 'rendering' : 'pending';
    
    return (
      <motion.div
        key={node.name}
        className="ml-4"
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 + depth * 0.1 }}
      >
        <div className={`flex items-center gap-2 p-1.5 rounded transition-all ${
          phaseStatus === 'rendering' ? 'bg-amber-500/20 text-amber-400' :
          phaseStatus === 'complete' ? 'bg-matrix-green-500/20 text-matrix-green-400' :
          'bg-white/5 text-white/50'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            phaseStatus === 'rendering' ? 'bg-amber-400 animate-pulse' :
            phaseStatus === 'complete' ? 'bg-matrix-green-400' :
            'bg-white/30'
          }`} />
          <span className="text-xs font-mono">{node.name}</span>
        </div>
        {node.children?.map(child => renderFiberNode(child, depth + 1))}
      </motion.div>
    );
  };

  return (
    <SlideLayout>
      <SlideTitle
        subtitle="Fiber, Reconciliation & Concurrent Rendering"
      >
        React Internals Deep Dive
      </SlideTitle>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
        {/* Fiber Architecture */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            Fiber Architecture
          </h4>
          <CodeBlock 
            code={fiberCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Reconciliation */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-matrix-green-400" />
            Reconciliation
          </h4>
          <CodeBlock 
            code={reconciliationCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>

        {/* Scheduler */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-400" />
            Concurrent Scheduler
          </h4>
          <CodeBlock 
            code={schedulerCode} 
            language="typescript" 
            showLineNumbers={false}
          />
        </GlassCard>
      </div>

      {/* Fiber Tree Visualization */}
      <motion.div
        className="mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <GlassCard className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-neon-pink-400" />
              Fiber Tree Traversal (Render Phase)
            </h4>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-white/30" /> Pending
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" /> Rendering
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-matrix-green-400" /> Complete
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fiber tree */}
            <div className="bg-black/30 rounded-lg p-4">
              {renderFiberNode(fiberTree)}
            </div>

            {/* Render phases */}
            <div className="space-y-3">
              {[
                { phase: 'Begin Work', desc: 'Process fiber, create children' },
                { phase: 'Complete Work', desc: 'Finalize fiber, move to sibling/parent' },
                { phase: 'Commit', desc: 'Apply changes to DOM' },
              ].map((phase, i) => (
                <motion.div
                  key={phase.phase}
                  className={`p-3 rounded-lg border transition-all ${
                    i === Math.floor(renderPhase / 2) % 3
                      ? 'bg-cyber-violet-500/20 border-cyber-violet-400'
                      : 'bg-white/5 border-white/10'
                  }`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <div className="flex items-center gap-2">
                    <Zap className={`w-4 h-4 ${
                      i === Math.floor(renderPhase / 2) % 3 ? 'text-cyber-violet-400' : 'text-white/40'
                    }`} />
                    <span className="font-semibold">{phase.phase}</span>
                  </div>
                  <p className="text-xs text-white/50 mt-1">{phase.desc}</p>
                </motion.div>
              ))}

              {/* Key insight */}
              <div className="p-3 rounded-lg bg-matrix-green-500/10 border border-matrix-green-400/30 mt-4">
                <div className="text-sm font-semibold text-matrix-green-400 mb-1">Key Insight</div>
                <p className="text-xs text-white/60">
                  Fiber allows React to pause rendering mid-tree, yield to the browser for user input,
                  and resume later. This enables smooth 60fps interactions even during heavy renders.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
