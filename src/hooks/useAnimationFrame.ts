import { useRef, useEffect, useCallback } from 'react';
import { animationActions } from '@/store';

export function useAnimationFrame(callback?: (time: number, delta: number) => void) {
  const requestRef = useRef<number>();
  const previousTimeRef = useRef<number>();
  const fpsRef = useRef<number[]>([]);

  const animate = useCallback(
    (time: number) => {
      if (previousTimeRef.current !== undefined) {
        const deltaTime = time - previousTimeRef.current;
        
        // Calculate FPS
        fpsRef.current.push(1000 / deltaTime);
        if (fpsRef.current.length > 60) fpsRef.current.shift();
        const avgFPS = fpsRef.current.reduce((a, b) => a + b, 0) / fpsRef.current.length;
        
        // Update global animation state
        animationActions.updateTime(time / 1000, deltaTime / 1000);
        animationActions.updateFPS(Math.round(avgFPS));
        
        // Call custom callback if provided
        callback?.(time / 1000, deltaTime / 1000);
      }
      previousTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    },
    [callback]
  );

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [animate]);
}
