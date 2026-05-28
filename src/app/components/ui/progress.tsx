import * as React from 'react';
import { cn } from './utils';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
}

function Progress({ className, value = 0, ...props }: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <div data-slot="progress" className={cn('relative h-2 w-full overflow-hidden rounded-full bg-white/25', className)} {...props}>
      <div className="h-full rounded-full bg-white transition-all duration-300" style={{ width: `${safeValue}%` }} />
    </div>
  );
}

export { Progress };
