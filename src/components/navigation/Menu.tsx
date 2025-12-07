import { motion, AnimatePresence } from 'framer-motion';
import { usePresentationStore } from '@/store';
import { SECTIONS } from '@/constants/slides';
import { cn } from '@/lib/utils';
import {
  X,
  Home,
  ChevronRight,
  Keyboard,
  Download,
  Settings,
  Maximize,
  Play,
  Pause,
} from 'lucide-react';

export function NavigationMenu() {
  const {
    isMenuOpen,
    setMenuOpen,
    currentSlide,
    goToSlide,
    goToSection,
    autoPlay,
    setAutoPlay,
    toggleFullscreen,
    setExportModalOpen,
    setHelpOpen,
  } = usePresentationStore();

  const menuVariants = {
    hidden: { x: '-100%', opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: '-100%', opacity: 0 },
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: (i: number) => ({
      x: 0,
      opacity: 1,
      transition: { delay: i * 0.05 },
    }),
  };

  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setMenuOpen(false)}
          />

          {/* Menu Panel */}
          <motion.div
            className="fixed left-0 top-0 bottom-0 z-50 w-80 bg-cyber-dark/95 backdrop-blur-xl border-r border-white/10"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <h2 className="text-lg font-display font-bold gradient-text">Navigation</h2>
              <button
                onClick={() => setMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="p-4 border-b border-white/10">
              <div className="grid grid-cols-4 gap-2">
                <motion.button
                  custom={0}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => {
                    goToSlide(1);
                    setMenuOpen(false);
                  }}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Home className="w-5 h-5 text-cyber-violet-400" />
                  <span className="text-xs">Home</span>
                </motion.button>

                <motion.button
                  custom={1}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => setAutoPlay(!autoPlay)}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  {autoPlay ? (
                    <Pause className="w-5 h-5 text-matrix-green-400" />
                  ) : (
                    <Play className="w-5 h-5 text-matrix-green-400" />
                  )}
                  <span className="text-xs">{autoPlay ? 'Pause' : 'Play'}</span>
                </motion.button>

                <motion.button
                  custom={2}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={toggleFullscreen}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Maximize className="w-5 h-5 text-neon-pink-400" />
                  <span className="text-xs">Full</span>
                </motion.button>

                <motion.button
                  custom={3}
                  variants={itemVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => {
                    setExportModalOpen(true);
                    setMenuOpen(false);
                  }}
                  className="flex flex-col items-center gap-1 p-3 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Download className="w-5 h-5 text-blue-400" />
                  <span className="text-xs">PDF</span>
                </motion.button>
              </div>
            </div>

            {/* Sections */}
            <div className="flex-1 overflow-y-auto p-4 scrollable">
              <h3 className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">
                Sections
              </h3>
              <div className="space-y-1">
                {SECTIONS.map((section, i) => {
                  const isActive =
                    currentSlide >= section.startSlide && currentSlide <= section.endSlide;
                  const slidesInSection = section.endSlide - section.startSlide + 1;

                  return (
                    <motion.button
                      key={section.id}
                      custom={i + 4}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                      onClick={() => {
                        goToSection(section.id);
                        setMenuOpen(false);
                      }}
                      className={cn(
                        'w-full flex items-center gap-3 p-3 rounded-lg transition-all',
                        isActive
                          ? 'bg-white/10'
                          : 'hover:bg-white/5'
                      )}
                    >
                      {/* Color indicator */}
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: section.color }}
                      />

                      {/* Section info */}
                      <div className="flex-1 text-left">
                        <div className="text-sm font-medium">{section.title}</div>
                        <div className="text-xs text-white/40">
                          Slides {section.startSlide}–{section.endSlide} ({slidesInSection})
                        </div>
                      </div>

                      {/* Arrow */}
                      <ChevronRight
                        className={cn(
                          'w-4 h-4 transition-transform',
                          isActive ? 'text-white' : 'text-white/40'
                        )}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/10">
              <button
                onClick={() => {
                  setHelpOpen(true);
                  setMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Keyboard className="w-5 h-5 text-white/60" />
                <span className="text-sm">Keyboard Shortcuts</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
