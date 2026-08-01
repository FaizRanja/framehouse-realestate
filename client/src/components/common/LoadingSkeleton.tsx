import React from 'react';

export const LoadingSkeleton: React.FC<{ className?: string }> = ({ className = 'h-48' }) => {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-zinc-200 dark:bg-zinc-800/60 ${className}`}
    />
  );
};
