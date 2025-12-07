import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface IconBadgeProps {
  icon: React.ReactNode;
  color?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  pulse?: boolean;
}

export function IconBadge({
  icon,
  color = '#8b5cf6',
  size = 'md',
  className = '',
  pulse = false,
}: IconBadgeProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-12 h-12 text-lg',
    lg: 'w-16 h-16 text-2xl',
  };

  return (
    <div
      className={cn(
        'relative flex items-center justify-center rounded-xl',
        sizeClasses[size],
        className
      )}
      style={{
        backgroundColor: `${color}20`,
        border: `1px solid ${color}40`,
      }}
    >
      <span style={{ color }}>{icon}</span>
      {pulse && (
        <motion.div
          className="absolute inset-0 rounded-xl"
          style={{ border: `2px solid ${color}` }}
          animate={{
            scale: [1, 1.3, 1.5],
            opacity: [0.6, 0.3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      )}
    </div>
  );
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color?: string;
  className?: string;
  delay?: number;
}

export function FeatureCard({
  title,
  description,
  icon,
  color = '#8b5cf6',
  className = '',
  delay = 0,
}: FeatureCardProps) {
  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-2xl p-6',
        'bg-white/[0.03] backdrop-blur-xl',
        'border border-white/[0.08]',
        'group hover:border-white/20 transition-all duration-300',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${color}20, transparent 70%)`,
        }}
      />

      <IconBadge icon={icon} color={color} className="mb-4" />

      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-sm text-white/60 leading-relaxed">{description}</p>
    </motion.div>
  );
}

interface StatCardProps {
  value: string | number;
  label: string;
  trend?: { value: number; isPositive: boolean };
  icon?: React.ReactNode;
  color?: string;
  className?: string;
  delay?: number;
}

export function StatCard({
  value,
  label,
  trend,
  icon,
  color = '#8b5cf6',
  className = '',
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      className={cn(
        'relative overflow-hidden rounded-xl p-5',
        'bg-white/[0.03] backdrop-blur-xl',
        'border border-white/[0.08]',
        className
      )}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4 }}
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-sm text-white/50">{label}</span>
        {icon && <span style={{ color }}>{icon}</span>}
      </div>

      <div className="flex items-end gap-2">
        <span className="text-3xl font-bold" style={{ color }}>
          {value}
        </span>
        {trend && (
          <span
            className={cn(
              'text-sm font-medium mb-1',
              trend.isPositive ? 'text-matrix-green-400' : 'text-red-400'
            )}
          >
            {trend.isPositive ? '+' : '-'}
            {Math.abs(trend.value)}%
          </span>
        )}
      </div>
    </motion.div>
  );
}

interface ComparisonRowProps {
  label: string;
  leftValue: string | number;
  rightValue: string | number;
  leftColor?: string;
  rightColor?: string;
  winner?: 'left' | 'right' | 'tie';
  className?: string;
  delay?: number;
}

export function ComparisonRow({
  label,
  leftValue,
  rightValue,
  leftColor = '#8b5cf6',
  rightColor = '#10b981',
  winner,
  className = '',
  delay = 0,
}: ComparisonRowProps) {
  return (
    <motion.div
      className={cn(
        'grid grid-cols-3 items-center gap-4 py-3 border-b border-white/5',
        className
      )}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.4 }}
    >
      {/* Left value */}
      <div
        className={cn(
          'text-right font-mono font-semibold',
          winner === 'left' && 'text-lg'
        )}
        style={{ color: leftColor }}
      >
        {leftValue}
        {winner === 'left' && <span className="ml-2">👑</span>}
      </div>

      {/* Label */}
      <div className="text-center text-sm text-white/60">{label}</div>

      {/* Right value */}
      <div
        className={cn(
          'text-left font-mono font-semibold',
          winner === 'right' && 'text-lg'
        )}
        style={{ color: rightColor }}
      >
        {rightValue}
        {winner === 'right' && <span className="ml-2">👑</span>}
      </div>
    </motion.div>
  );
}

interface TimelineItemProps {
  year: string | number;
  title: string;
  description?: string;
  color?: string;
  isLast?: boolean;
  delay?: number;
}

export function TimelineItem({
  year,
  title,
  description,
  color = '#8b5cf6',
  isLast = false,
  delay = 0,
}: TimelineItemProps) {
  return (
    <motion.div
      className="relative flex gap-4"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
    >
      {/* Timeline line and dot */}
      <div className="flex flex-col items-center">
        <div
          className="w-4 h-4 rounded-full border-2 flex-shrink-0"
          style={{ borderColor: color, backgroundColor: `${color}30` }}
        />
        {!isLast && (
          <div
            className="w-0.5 flex-1 min-h-[40px]"
            style={{ backgroundColor: `${color}30` }}
          />
        )}
      </div>

      {/* Content */}
      <div className="pb-6">
        <span
          className="text-sm font-mono font-semibold"
          style={{ color }}
        >
          {year}
        </span>
        <h4 className="text-lg font-semibold mt-1">{title}</h4>
        {description && (
          <p className="text-sm text-white/60 mt-1">{description}</p>
        )}
      </div>
    </motion.div>
  );
}
