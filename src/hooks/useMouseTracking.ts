import { useEffect, useCallback } from 'react';
import { animationActions } from '@/store';

export function useMouseTracking() {
  const handleMouseMove = useCallback((event: MouseEvent) => {
    animationActions.updateMousePosition(event.clientX, event.clientY);
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove]);
}
