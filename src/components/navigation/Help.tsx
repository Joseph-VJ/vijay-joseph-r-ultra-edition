import { motion, AnimatePresence } from 'framer-motion';
import { usePresentationStore } from '@/store';
import { X } from 'lucide-react';

const shortcuts = [
  { keys: ['→', '↓', 'Space'], action: 'Next slide' },
  { keys: ['←', '↑', 'Backspace'], action: 'Previous slide' },
  { keys: ['Home'], action: 'First slide' },
  { keys: ['End'], action: 'Last slide' },
  { keys: ['1-9'], action: 'Go to slide 1-9' },
  { keys: ['0'], action: 'Go to slide 10' },
  { keys: ['F'], action: 'Toggle fullscreen' },
  { keys: ['M', 'Esc'], action: 'Toggle menu' },
  { keys: ['E'], action: 'Export to PDF' },
  { keys: ['H', '?'], action: 'Show help' },
];

export function HelpModal() {
  const { isHelpOpen, setHelpOpen } = usePresentationStore();

  return (
    <AnimatePresence>
      {isHelpOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setHelpOpen(false)}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="glass-card max-w-lg w-full p-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold gradient-text">
                  Keyboard Shortcuts
                </h2>
                <button
                  onClick={() => setHelpOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Shortcuts list */}
              <div className="space-y-3">
                {shortcuts.map(({ keys, action }, index) => (
                  <motion.div
                    key={action}
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <span className="text-white/70">{action}</span>
                    <div className="flex items-center gap-1">
                      {keys.map((key, i) => (
                        <span key={i} className="flex items-center gap-1">
                          <kbd className="px-2 py-1 rounded bg-white/10 border border-white/20 text-xs font-mono">
                            {key}
                          </kbd>
                          {i < keys.length - 1 && (
                            <span className="text-white/40 text-xs">or</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <p className="text-sm text-white/40">
                  Touch: Swipe left/right to navigate
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
