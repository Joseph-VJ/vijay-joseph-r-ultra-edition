import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AnimatedBarChartProps {
  data: Array<{
    label: string;
    value: number;
    color: string;
    icon?: React.ReactNode;
  }>;
  maxValue?: number;
  className?: string;
  showValues?: boolean;
  unit?: string;
  animate?: boolean;
  delay?: number;
  orientation?: 'horizontal' | 'vertical';
  height?: number;
}

export function AnimatedBarChart({
  data,
  maxValue,
  className = '',
  showValues = true,
  unit = '',
  animate = true,
  delay = 0,
  orientation = 'horizontal',
}: AnimatedBarChartProps) {
  const max = maxValue || Math.max(...data.map((d) => d.value));

  if (orientation === 'vertical') {
    return (
      <div className={cn('flex items-end justify-center gap-4 h-64', className)}>
        {data.map((item, index) => (
          <div key={item.label} className="flex flex-col items-center gap-2">
            {/* Value */}
            {showValues && (
              <motion.span
                className="text-sm font-mono text-white/70"
                initial={animate ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + index * 0.1 + 0.5 }}
              >
                {item.value.toLocaleString()}
                {unit}
              </motion.span>
            )}

            {/* Bar */}
            <div className="relative w-12 h-48 bg-white/5 rounded-t-lg overflow-hidden">
              <motion.div
                className="absolute bottom-0 left-0 right-0 rounded-t-lg"
                style={{ backgroundColor: item.color }}
                initial={animate ? { height: 0 } : { height: `${(item.value / max) * 100}%` }}
                animate={{ height: `${(item.value / max) * 100}%` }}
                transition={{
                  delay: delay + index * 0.1,
                  duration: 0.8,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              />
            </div>

            {/* Label */}
            <motion.span
              className="text-xs text-white/60 text-center"
              initial={animate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + index * 0.1 }}
            >
              {item.label}
            </motion.span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('space-y-3', className)}>
      {data.map((item, index) => (
        <div key={item.label} className="space-y-1">
          {/* Label row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {item.icon}
              <span className="text-sm text-white/80">{item.label}</span>
            </div>
            {showValues && (
              <motion.span
                className="text-sm font-mono text-white/60"
                initial={animate ? { opacity: 0 } : false}
                animate={{ opacity: 1 }}
                transition={{ delay: delay + index * 0.1 + 0.5 }}
              >
                {item.value.toLocaleString()}
                {unit}
              </motion.span>
            )}
          </div>

          {/* Bar */}
          <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full"
              style={{ backgroundColor: item.color }}
              initial={animate ? { width: 0 } : { width: `${(item.value / max) * 100}%` }}
              animate={{ width: `${(item.value / max) * 100}%` }}
              transition={{
                delay: delay + index * 0.1,
                duration: 0.8,
                ease: [0.34, 1.56, 0.64, 1],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface RadialProgressProps {
  value: number;
  max?: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  className?: string;
  children?: React.ReactNode;
  animate?: boolean;
  delay?: number;
  label?: string;
}

export function RadialProgress({
  value,
  max = 100,
  size = 120,
  strokeWidth = 8,
  color = '#8b5cf6',
  bgColor = 'rgba(255, 255, 255, 0.1)',
  className = '',
  children,
  animate = true,
  delay = 0,
}: RadialProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const progress = ((max - value) / max) * circumference;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={animate ? { strokeDashoffset: circumference } : { strokeDashoffset: progress }}
          animate={{ strokeDashoffset: progress }}
          transition={{
            delay,
            duration: 1.5,
            ease: [0.34, 1.56, 0.64, 1],
          }}
        />
      </svg>
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

interface ProgressRingProps {
  segments: Array<{
    value: number;
    color: string;
    label: string;
  }>;
  size?: number;
  strokeWidth?: number;
  className?: string;
  animate?: boolean;
  delay?: number;
}

export function ProgressRing({
  segments,
  size = 200,
  strokeWidth = 20,
  className = '',
  animate = true,
  delay = 0,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  let accumulatedOffset = 0;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)}>
      <svg width={size} height={size} className="-rotate-90">
        {segments.map((segment, index) => {
          const segmentLength = (segment.value / total) * circumference;
          const offset = accumulatedOffset;
          accumulatedOffset += segmentLength;

          return (
            <motion.circle
              key={segment.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${segmentLength} ${circumference}`}
              initial={animate ? { strokeDashoffset: circumference } : { strokeDashoffset: -offset }}
              animate={{ strokeDashoffset: -offset }}
              transition={{
                delay: delay + index * 0.1,
                duration: 1,
                ease: 'easeOut',
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}
