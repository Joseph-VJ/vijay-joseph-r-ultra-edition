import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { SlideLayout, SlideTitle, GlassCard, CodeBlock } from '@/components/ui';
import { Camera, GitCompare, Eye, CheckCircle, XCircle, Image } from 'lucide-react';

const snapshotTestCode = `// Snapshot Testing with Jest/Vitest

describe('Component Snapshots', () => {
  it('renders user profile correctly', () => {
    const user = {
      name: 'John Doe',
      email: 'john@example.com',
      avatar: '/avatars/john.png',
    };
    
    const { container } = render(<UserProfile user={user} />);
    
    // Creates or compares against saved snapshot
    expect(container).toMatchSnapshot();
  });
  
  it('renders different states', () => {
    // Loading state
    const { container: loading } = render(
      <UserProfile loading={true} />
    );
    expect(loading).toMatchSnapshot('loading');
    
    // Error state
    const { container: error } = render(
      <UserProfile error="Failed to load" />
    );
    expect(error).toMatchSnapshot('error');
  });
  
  // Inline snapshots for small outputs
  it('formats user display name', () => {
    const result = formatDisplayName('john', 'doe');
    
    expect(result).toMatchInlineSnapshot(\`"John Doe"\`);
  });
});

// Serializer for custom objects
expect.addSnapshotSerializer({
  test: (val) => val && val.$$typeof === Symbol.for('user'),
  print: (val) => \`User(\${val.name})\`,
});

// Update snapshots: npm test -- --updateSnapshot`;

const visualRegressionCode = `// Visual Regression Testing with Playwright

import { test, expect } from '@playwright/test';

test.describe('Visual Regression', () => {
  test('homepage matches baseline', async ({ page }) => {
    await page.goto('/');
    
    // Full page screenshot comparison
    await expect(page).toHaveScreenshot('homepage.png', {
      fullPage: true,
      maxDiffPixels: 100,  // Allow small differences
    });
  });
  
  test('component visual states', async ({ page }) => {
    await page.goto('/components/button');
    
    // Element-level screenshot
    const button = page.getByRole('button', { name: 'Submit' });
    
    // Default state
    await expect(button).toHaveScreenshot('button-default.png');
    
    // Hover state
    await button.hover();
    await expect(button).toHaveScreenshot('button-hover.png');
    
    // Disabled state
    await page.evaluate(() => {
      document.querySelector('button')!.disabled = true;
    });
    await expect(button).toHaveScreenshot('button-disabled.png');
  });
  
  test('responsive layouts', async ({ page }) => {
    const viewports = [
      { width: 375, height: 667, name: 'mobile' },
      { width: 768, height: 1024, name: 'tablet' },
      { width: 1440, height: 900, name: 'desktop' },
    ];
    
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/dashboard');
      
      await expect(page).toHaveScreenshot(
        \`dashboard-\${vp.name}.png\`,
        { fullPage: true }
      );
    }
  });
});

// Playwright config for visual tests
// playwright.config.ts
export default {
  expect: {
    toHaveScreenshot: {
      maxDiffPixelRatio: 0.01,  // 1% threshold
      animations: 'disabled',   // Disable for consistency
    },
  },
  updateSnapshots: 'missing',   // Only create new
};`;

interface SnapshotDiff {
  name: string;
  status: 'match' | 'diff' | 'new' | 'checking';
  diffPercent?: number;
}

export default function Slide151({ isActive }: { isActive: boolean }) {
  const [snapshots, setSnapshots] = useState<SnapshotDiff[]>([
    { name: 'homepage.png', status: 'checking' },
    { name: 'button-default.png', status: 'checking' },
    { name: 'button-hover.png', status: 'checking' },
    { name: 'dashboard-mobile.png', status: 'checking' },
    { name: 'dashboard-tablet.png', status: 'checking' },
    { name: 'dashboard-desktop.png', status: 'checking' },
  ]);
  const [activeSnapshot, setActiveSnapshot] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setSnapshots(s => s.map(snap => ({ ...snap, status: 'checking' as const, diffPercent: undefined })));
      setActiveSnapshot(0);
      return;
    }

    let index = 0;
    const results: Array<'match' | 'diff' | 'new'> = ['match', 'match', 'diff', 'match', 'new', 'match'];
    const diffs = [0, 0, 2.3, 0, 0, 0];

    const interval = setInterval(() => {
      if (index < snapshots.length) {
        setSnapshots(prev => {
          const updated = [...prev];
          updated[index].status = results[index];
          updated[index].diffPercent = diffs[index];
          return updated;
        });
        setActiveSnapshot(index);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, [isActive, snapshots.length]);

  const matchCount = snapshots.filter(s => s.status === 'match').length;
  const diffCount = snapshots.filter(s => s.status === 'diff').length;
  const newCount = snapshots.filter(s => s.status === 'new').length;

  return (
    <SlideLayout>
      <SlideTitle subtitle="Detecting UI Changes with Automated Comparisons">
        Snapshot & Visual Testing
      </SlideTitle>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {/* Snapshot Testing */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Camera className="w-4 h-4 text-violet-400" />
            Snapshot Testing
          </h4>
          <CodeBlock code={snapshotTestCode} language="typescript" showLineNumbers={false} />
        </GlassCard>

        {/* Visual Regression */}
        <GlassCard className="p-4">
          <h4 className="text-sm font-semibold mb-3 flex items-center gap-2">
            <Image className="w-4 h-4 text-blue-400" />
            Visual Regression Testing
          </h4>
          <CodeBlock code={visualRegressionCode} language="typescript" showLineNumbers={false} />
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
            {/* Snapshot List */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <Eye className="w-4 h-4 text-matrix-400" />
                Snapshot Results
              </h5>

              <div className="space-y-2">
                {snapshots.map((snap, i) => (
                  <motion.div
                    key={snap.name}
                    className={`p-2 rounded-lg flex items-center justify-between cursor-pointer transition-all ${
                      activeSnapshot === i ? 'bg-white/10 border border-white/20' : 'bg-white/5'
                    }`}
                    onClick={() => setActiveSnapshot(i)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex items-center gap-2">
                      {snap.status === 'checking' && (
                        <motion.div
                          className="w-4 h-4 rounded-full border-2 border-blue-400 border-t-transparent"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                      {snap.status === 'match' && (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      )}
                      {snap.status === 'diff' && (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                      {snap.status === 'new' && (
                        <Camera className="w-4 h-4 text-yellow-400" />
                      )}
                      <span className="text-[10px] font-mono text-white/70">
                        {snap.name}
                      </span>
                    </div>
                    {snap.diffPercent !== undefined && snap.diffPercent > 0 && (
                      <span className="text-[9px] text-red-400">
                        {snap.diffPercent}% diff
                      </span>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-3 flex gap-2 justify-center text-[10px]">
                <span className="text-green-400">{matchCount} matched</span>
                <span className="text-white/30">|</span>
                <span className="text-red-400">{diffCount} changed</span>
                <span className="text-white/30">|</span>
                <span className="text-yellow-400">{newCount} new</span>
              </div>
            </div>

            {/* Visual Diff Preview */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <GitCompare className="w-4 h-4 text-blue-400" />
                Visual Diff
              </h5>

              <div className="bg-gray-900 rounded-lg p-3 h-[180px] relative overflow-hidden">
                {snapshots[activeSnapshot]?.status === 'match' && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="text-center">
                      <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-2" />
                      <div className="text-green-400 text-sm font-semibold">No Changes</div>
                      <div className="text-[10px] text-white/40">Baseline matches current</div>
                    </div>
                  </motion.div>
                )}

                {snapshots[activeSnapshot]?.status === 'diff' && (
                  <motion.div
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="grid grid-cols-2 h-full gap-2">
                      <div className="bg-white/5 rounded p-2">
                        <div className="text-[9px] text-white/40 mb-1">Baseline</div>
                        <div className="h-[120px] bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded flex items-center justify-center">
                          <div className="w-16 h-8 bg-blue-500 rounded text-[8px] text-white flex items-center justify-center">
                            Button
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/5 rounded p-2 relative">
                        <div className="text-[9px] text-white/40 mb-1">Current</div>
                        <div className="h-[120px] bg-gradient-to-br from-blue-500/20 to-violet-500/20 rounded flex items-center justify-center">
                          <div className="w-20 h-10 bg-violet-500 rounded text-[8px] text-white flex items-center justify-center">
                            Button
                          </div>
                        </div>
                        <motion.div
                          className="absolute inset-2 top-6 border-2 border-red-500 rounded pointer-events-none"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1, repeat: Infinity }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {snapshots[activeSnapshot]?.status === 'new' && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="text-center">
                      <Camera className="w-12 h-12 text-yellow-400 mx-auto mb-2" />
                      <div className="text-yellow-400 text-sm font-semibold">New Snapshot</div>
                      <div className="text-[10px] text-white/40">No baseline exists yet</div>
                    </div>
                  </motion.div>
                )}

                {snapshots[activeSnapshot]?.status === 'checking' && (
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="w-16 h-16 rounded-full border-4 border-blue-400 border-t-transparent"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    />
                  </motion.div>
                )}
              </div>
            </div>

            {/* Best Practices */}
            <div>
              <h5 className="text-xs font-semibold mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Snapshot Best Practices
              </h5>

              <div className="space-y-2">
                {[
                  { text: 'Keep snapshots small & focused', good: true },
                  { text: 'Review changes before updating', good: true },
                  { text: 'Disable animations for consistency', good: true },
                  { text: 'Use thresholds for anti-aliasing', good: true },
                  { text: 'Version control snapshots', good: true },
                ].map((practice, i) => (
                  <motion.div
                    key={practice.text}
                    className="flex items-center gap-2 p-2 rounded bg-white/5"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                  >
                    <CheckCircle className="w-3 h-3 text-green-400" />
                    <span className="text-[10px] text-white/60">{practice.text}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-3 p-2 rounded bg-red-500/10 border border-red-500/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                <div className="text-[10px] text-red-400 font-semibold mb-1">
                  ⚠️ Common Pitfalls
                </div>
                <ul className="text-[9px] text-white/50 space-y-0.5">
                  <li>• Date/time in snapshots</li>
                  <li>• Random IDs or keys</li>
                  <li>• Platform-specific rendering</li>
                </ul>
              </motion.div>

              <motion.div
                className="mt-2 p-2 rounded bg-blue-500/10 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="text-[9px] text-blue-400">
                  Update: <code className="bg-white/10 px-1 rounded">npm test -- -u</code>
                </div>
              </motion.div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SlideLayout>
  );
}
