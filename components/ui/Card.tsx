'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 backdrop-blur-xl transition-all duration-300',
        'bg-white/80 dark:bg-slate-900/80',
        'border border-white/20 dark:border-slate-700/50',
        'shadow-lg shadow-black/5 dark:shadow-black/20',
        'hover:shadow-xl hover:scale-[1.02] hover:border-white/30 dark:hover:border-slate-600/50',
        className
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return (
    <div className={cn('mb-4', className)}>
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: CardProps) {
  return (
    <h3 className={cn('text-lg font-semibold text-slate-800 dark:text-slate-200', className)}>
      {children}
    </h3>
  );
}

export function CardContent({ children, className }: CardProps) {
  return (
    <div className={cn('min-w-0', className)}>
      {children}
    </div>
  );
}