import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  duration?: number;
  delay?: number;
  onComplete?: () => void;
}

export function GlitchText({
  text,
  className = '',
  duration = 2000,
  delay = 0,
  onComplete,
}: GlitchTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [isGlitching, setIsGlitching] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`█▓▒░';

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    let interval: ReturnType<typeof setInterval>;

    const startGlitch = () => {
      let currentIndex = 0;
      const textLength = text.length;
      const stepDuration = duration / textLength;

      interval = setInterval(() => {
        if (currentIndex <= textLength) {
          // Build the display text
          let result = text.substring(0, currentIndex);

          // Add glitch characters for remaining positions
          for (let i = currentIndex; i < textLength; i++) {
            if (Math.random() > 0.3) {
              result += glitchChars[Math.floor(Math.random() * glitchChars.length)];
            } else {
              result += text[i];
            }
          }

          setDisplayText(result);
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsGlitching(false);
          setIsComplete(true);
          setDisplayText(text);
          onComplete?.();
        }
      }, stepDuration);
    };

    timeout = setTimeout(startGlitch, delay);

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [text, duration, delay, onComplete]);

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
    >
      {/* Main text */}
      <span className="relative z-10">{displayText}</span>

      {/* Glitch layers */}
      {isGlitching && (
        <>
          <motion.span
            className="absolute top-0 left-0 text-neon-pink z-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 35%, 0 35%)' }}
            animate={{
              x: [0, -2, 2, -1, 1, 0],
              opacity: [1, 0.8, 1, 0.9, 1],
            }}
            transition={{
              duration: 0.2,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            {displayText}
          </motion.span>
          <motion.span
            className="absolute top-0 left-0 text-matrix-green z-0"
            style={{ clipPath: 'polygon(0 65%, 100% 65%, 100% 100%, 0 100%)' }}
            animate={{
              x: [0, 2, -2, 1, -1, 0],
              opacity: [1, 0.9, 1, 0.8, 1],
            }}
            transition={{
              duration: 0.15,
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          >
            {displayText}
          </motion.span>
        </>
      )}
    </motion.span>
  );
}

// Simple glitch hover effect
interface GlitchHoverProps {
  children: React.ReactNode;
  className?: string;
}

export function GlitchHover({ children, className = '' }: GlitchHoverProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <>
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background: 'rgba(139, 92, 246, 0.1)',
                mixBlendMode: 'overlay',
              }}
            />
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
