import { useEffect, useCallback, useRef } from 'react';
import { usePresentationStore } from '@/store';

interface SwipeConfig {
  threshold?: number;
  velocity?: number;
}

export function useTouchNavigation(config: SwipeConfig = {}) {
  const { threshold = 50, velocity = 0.3 } = config;
  const { nextSlide, prevSlide, isAnimating } = usePresentationStore();

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchStartTime = useRef(0);

  const handleTouchStart = useCallback((event: TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
    touchStartTime.current = Date.now();
  }, []);

  const handleTouchEnd = useCallback(
    (event: TouchEvent) => {
      if (isAnimating) return;

      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;
      const touchEndTime = Date.now();

      const deltaX = touchEndX - touchStartX.current;
      const deltaY = touchEndY - touchStartY.current;
      const deltaTime = touchEndTime - touchStartTime.current;

      const velocityX = Math.abs(deltaX) / deltaTime;
      // velocityY intentionally unused - only horizontal swipes trigger navigation

      // Check if horizontal swipe is dominant
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Check threshold and velocity
        if (Math.abs(deltaX) > threshold || velocityX > velocity) {
          if (deltaX > 0) {
            prevSlide();
          } else {
            nextSlide();
          }
        }
      }
    },
    [isAnimating, nextSlide, prevSlide, threshold, velocity]
  );

  useEffect(() => {
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [handleTouchStart, handleTouchEnd]);
}
