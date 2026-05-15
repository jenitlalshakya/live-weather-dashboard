'use client';

import { AlertTriangle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center',
        'p-8 rounded-2xl',
        'bg-red-50 dark:bg-red-900/20',
        'border border-red-200 dark:border-red-800'
      )}
    >
      <AlertTriangle size={48} className="text-red-500 mb-4" />
      <p className="text-red-600 dark:text-red-400 text-center mb-4">{message}</p>
      <button
        onClick={onRetry}
        className={cn(
          'flex items-center gap-2 px-4 py-2 rounded-lg',
          'bg-red-500 hover:bg-red-600',
          'text-white transition-colors duration-200'
        )}
      >
        <RefreshCw size={16} />
        Try Again
      </button>
    </div>
  );
}