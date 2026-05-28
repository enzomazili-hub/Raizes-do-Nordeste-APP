import * as React from 'react';
import { cn } from './utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive';
}

const variants = {
  default: 'bg-[#d76f38] text-white border-transparent',
  secondary: 'bg-[#f8e8c9] text-[#6e4630] border-transparent',
  outline: 'bg-transparent text-[#6e4630] border-[#d8ad83]',
  destructive: 'bg-red-600 text-white border-transparent',
};

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn('inline-flex w-fit items-center justify-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap', variants[variant], className)}
      {...props}
    />
  );
}

export { Badge };
