import * as React from 'react';

import { cn } from './utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'file:text-foreground placeholder:text-[#b2927f] selection:bg-primary selection:text-primary-foreground border-input flex h-10 w-full min-w-0 rounded-2xl border border-[#ddb187]/45 px-4 py-2 text-base bg-[rgba(255,251,245,0.95)] shadow-[inset_0_1px_2px_rgba(170,120,70,0.06)] transition-[color,box-shadow,transform] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
        'focus-visible:border-[#e29e4a] focus-visible:ring-[#e9b25f]/35 focus-visible:ring-[3px]',
        'aria-invalid:ring-destructive/20 aria-invalid:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
