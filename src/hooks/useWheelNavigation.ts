import { useEffect, useCallback, useRef } from 'react';
import { usePresentationStore } from '@/store';

interface WheelConfig {
  cooldown?: number;
  threshold?: number;
}

export function useWheelNavigation(config: WheelConfig = {}) {
  const { cooldown = 800, threshold = 50 } = config;
  const { nextSlide, prevSlide, isAnimating } = usePresentationStore();
  const lastScrollTime = useRef(0);
  const accumulatedDelta = useRef(0);

  const handleWheel = useCallback(
    (event: WheelEvent) => {
      // Don't interfere with scrollable elements
      const target = event.target as HTMLElement;
      if (target.closest('.scrollable')) return;

      event.preventDefault();

      const now = Date.now();
      if (now - lastScrollTime.current < cooldown || isAnimating) {
        return;
      }

      accumulatedDelta.current += event.deltaY;

      if (Math.abs(accumulatedDelta.current) >= threshold) {
        if (accumulatedDelta.current > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
        lastScrollTime.current = now;
        accumulatedDelta.current = 0;
      }
    },
    [cooldown, threshold, isAnimating, nextSlide, prevSlide]
  );

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);
}
