import { useEffect, useRef, useMemo } from 'react';
import { useAnimationState } from '@/store';

interface MatrixRainProps {
  opacity?: number;
  speed?: number;
  density?: number;
}

export function MatrixRain({ opacity = 0.15, speed = 1, density = 1 }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animState = useAnimationState();

  // Characters to use in the rain
  const characters = useMemo(() => {
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return chars.split('');
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize columns
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize) * density;
    let drops: number[] = Array(Math.floor(columns)).fill(1).map(() => Math.random() * -100);

    // Animation
    let animationId: number;
    let lastTime = 0;
    const interval = 50 / speed;

    const draw = (currentTime: number) => {
      if (currentTime - lastTime < interval) {
        animationId = requestAnimationFrame(draw);
        return;
      }
      lastTime = currentTime;

      // Semi-transparent black to create fade effect
      ctx.fillStyle = `rgba(10, 10, 15, 0.05)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Set text style
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      drops.forEach((y, i) => {
        // Random character
        const char = characters[Math.floor(Math.random() * characters.length)];

        // Calculate x position
        const x = i * fontSize;

        // Gradient color based on position
        const progress = y / canvas.height;
        const green = Math.floor(185 - progress * 100);
        ctx.fillStyle = `rgba(16, ${green}, 129, ${opacity + Math.random() * 0.1})`;

        // Draw character
        ctx.fillText(char, x, y * fontSize);

        // Reset drop or move down
        if (y * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      });

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    // Handle resize
    const handleResize = () => {
      resizeCanvas();
      columns = Math.floor(canvas.width / fontSize) * density;
      drops = Array(Math.floor(columns)).fill(1).map(() => Math.random() * -100);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('resize', handleResize);
    };
  }, [characters, opacity, speed, density]);

  if (!animState.matrixRainActive) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity }}
    />
  );
}
