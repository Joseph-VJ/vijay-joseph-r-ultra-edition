import React, { Suspense, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePresentationStore } from '@/store';
import {
  useKeyboardNavigation,
  useTouchNavigation,
  useWheelNavigation,
  useMouseTracking,
  useAnimationFrame,
} from '@/hooks';
import { ThreeBackground } from './three/ThreeBackground';
import { MatrixRain } from './effects';
import {
  ProgressBar,
  SlideCounter,
  SectionIndicator,
  NavigationMenu,
  HelpModal,
} from './navigation';
import { ExportModal } from './export/ExportModal';

// Slide components will be lazily loaded
const slideComponents: Record<number, React.LazyExoticComponent<React.ComponentType<{ isActive: boolean }>>> = {};

// Dynamically import all slides using glob pattern for Vite
const slideModules = import.meta.glob('../slides/Slide*.tsx') as Record<string, () => Promise<{ default: React.ComponentType<{ isActive: boolean }> }>>;

// Map slide numbers to their lazy components
for (let i = 1; i <= 180; i++) {
  const path = `../slides/Slide${i}.tsx`;
  if (slideModules[path]) {
    slideComponents[i] = React.lazy(() => 
      slideModules[path]().catch(() => ({
        default: () => <PlaceholderSlide slideNumber={i} />,
      }))
    );
  } else {
    // Slide file doesn't exist
    slideComponents[i] = React.lazy(() => Promise.resolve({
      default: () => <PlaceholderSlide slideNumber={i} />,
    }));
  }
}

// Placeholder slide for slides not yet created
function PlaceholderSlide({ slideNumber }: { slideNumber: number }) {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl font-display font-bold gradient-text mb-4">
          Slide {slideNumber}
        </div>
        <p className="text-white/60">Coming soon...</p>
      </div>
    </div>
  );
}

// Loading fallback
function SlideLoading() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.div
        className="w-16 h-16 border-4 border-cyber-violet-500/30 border-t-cyber-violet-500 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

// Slide animation variants
const slideVariants = {
  enter: (direction: 'forward' | 'backward') => ({
    x: direction === 'forward' ? '100%' : '-100%',
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: 'forward' | 'backward') => ({
    x: direction === 'forward' ? '-100%' : '100%',
    opacity: 0,
    scale: 0.9,
  }),
};

export function SlideContainer() {
  const { currentSlide, direction, enableAnimations } = usePresentationStore();

  // Initialize all navigation hooks
  useKeyboardNavigation();
  useTouchNavigation();
  useWheelNavigation();
  useMouseTracking();
  useAnimationFrame();

  // Get current slide component
  const CurrentSlide = useMemo(() => {
    return slideComponents[currentSlide] || (() => <PlaceholderSlide slideNumber={currentSlide} />);
  }, [currentSlide]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-cyber-black">
      {/* 3D Background */}
      <ThreeBackground />

      {/* Matrix Rain Effect */}
      <MatrixRain opacity={0.08} speed={0.8} density={0.7} />

      {/* Main slide area */}
      <div className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={enableAnimations ? slideVariants : undefined}
            initial={enableAnimations ? 'enter' : false}
            animate="center"
            exit={enableAnimations ? 'exit' : undefined}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
              duration: 0.5,
            }}
            className="absolute inset-0"
          >
            <Suspense fallback={<SlideLoading />}>
              <CurrentSlide isActive={true} />
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation UI */}
      <SectionIndicator />
      <SlideCounter />
      <ProgressBar />

      {/* Modals */}
      <NavigationMenu />
      <HelpModal />
      <ExportModal />

      {/* Navigation arrows */}
      <NavigationArrows />
    </div>
  );
}

// Navigation arrows component
function NavigationArrows() {
  const { currentSlide, totalSlides, nextSlide, prevSlide, isAnimating } = usePresentationStore();

  return (
    <>
      {/* Previous */}
      {currentSlide > 1 && (
        <motion.button
          className="fixed left-4 top-1/2 -translate-y-1/2 z-40 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 opacity-0 hover:opacity-100 transition-opacity"
          onClick={() => !isAnimating && prevSlide()}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 0 }}
          style={{ marginLeft: '40px' }}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </motion.button>
      )}

      {/* Next */}
      {currentSlide < totalSlides && (
        <motion.button
          className="fixed right-4 top-1/2 -translate-y-1/2 z-40 p-4 rounded-full bg-white/5 backdrop-blur-md border border-white/10 opacity-0 hover:opacity-100 transition-opacity"
          onClick={() => !isAnimating && nextSlide()}
          whileHover={{ scale: 1.1, backgroundColor: 'rgba(139, 92, 246, 0.2)' }}
          whileTap={{ scale: 0.95 }}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </motion.button>
      )}
    </>
  );
}
