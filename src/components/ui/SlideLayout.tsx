import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { GlitchText } from '../effects';

interface SlideLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function SlideLayout({ children, className = '' }: SlideLayoutProps) {
  return (
    <div className={cn('slide-content w-full h-full flex flex-col p-8 md:p-12 lg:p-16', className)}>
      {children}
    </div>
  );
}

interface SlideTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  className?: string;
  glitch?: boolean;
  gradient?: boolean;
  delay?: number;
}

export function SlideTitle({
  children,
  subtitle,
  className = '',
  glitch = false,
  gradient = true,
  delay = 0,
}: SlideTitleProps) {
  return (
    <motion.div
      className={cn('mb-8', className)}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      <h1
        className={cn(
          'text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight',
          gradient && 'gradient-text'
        )}
      >
        {glitch ? (
          <GlitchText text={typeof children === 'string' ? children : ''} />
        ) : (
          children
        )}
      </h1>
      {subtitle && (
        <motion.p
          className="mt-3 text-lg md:text-xl text-white/60 max-w-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.2, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}

interface SlideContentProps {
  children: React.ReactNode;
  className?: string;
  columns?: 1 | 2 | 3 | 4;
  gap?: 'sm' | 'md' | 'lg';
}

export function SlideContent({
  children,
  className = '',
  columns = 1,
  gap = 'md',
}: SlideContentProps) {
  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
  };

  const columnClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div
      className={cn(
        'flex-1 grid',
        columnClasses[columns],
        gapClasses[gap],
        'items-start',
        className
      )}
    >
      {children}
    </div>
  );
}

interface SlideFooterProps {
  children?: React.ReactNode;
  author?: string;
  className?: string;
}

export function SlideFooter({ children, author = 'Vijay Joseph R', className = '' }: SlideFooterProps) {
  return (
    <motion.div
      className={cn('mt-auto pt-4 flex items-center justify-between text-sm text-white/40', className)}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
    >
      <span>{children}</span>
      <span className="font-mono">© {author}</span>
    </motion.div>
  );
}

interface AnimatedListItemProps {
  children: React.ReactNode;
  index: number;
  delay?: number;
  icon?: React.ReactNode;
  className?: string;
}

export function AnimatedListItem({
  children,
  index,
  delay = 0,
  icon,
  className = '',
}: AnimatedListItemProps) {
  return (
    <motion.li
      className={cn('flex items-start gap-3', className)}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: delay + index * 0.1, duration: 0.4 }}
    >
      {icon && (
        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-cyber-violet-500/20 text-cyber-violet-400">
          {icon}
        </span>
      )}
      <span>{children}</span>
    </motion.li>
  );
}

interface SectionTransitionProps {
  title: string;
  sectionNumber?: number;
  totalSections?: number;
  color?: string;
  // Alternative props used by some slides
  number?: number;
  subtitle?: string;
  description?: string;
}

export function SectionTransition({
  title,
  sectionNumber,
  totalSections = 13,
  color = '#8b5cf6',
  number,
  subtitle,
  description,
}: SectionTransitionProps) {
  const displayNumber = sectionNumber ?? number ?? 1;
  
  return (
    <SlideLayout className="items-center justify-center text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {/* Section number */}
        <motion.div
          className="text-8xl md:text-9xl font-display font-bold mb-4"
          style={{ color }}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 0.2 }}
          transition={{ delay: 0.2 }}
        >
          {String(displayNumber).padStart(2, '0')}
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-4">
          <GlitchText text={title} duration={1500} />
        </h1>

        {/* Subtitle if provided */}
        {subtitle && (
          <motion.p 
            className="text-xl md:text-2xl text-white/70 mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {subtitle}
          </motion.p>
        )}

        {/* Description if provided */}
        {description && (
          <motion.p 
            className="text-lg text-white/50 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            {description}
          </motion.p>
        )}

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: totalSections }).map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full"
              style={{
                backgroundColor: i < displayNumber ? color : 'rgba(255, 255, 255, 0.2)',
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05 }}
            />
          ))}
        </div>
      </motion.div>
    </SlideLayout>
  );
}
