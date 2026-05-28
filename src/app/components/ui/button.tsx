import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';

import { cn } from './utils';

type ButtonVariant = 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  default: 'bg-[linear-gradient(135deg,#d76f38_0%,#e39a42_100%)] text-white shadow-[0_10px_24px_rgba(215,111,56,0.28)] hover:brightness-105',
  destructive: 'bg-red-600 text-white hover:bg-red-700',
  outline: 'border border-[#d78b5f]/40 bg-[rgba(255,250,243,0.92)] text-[#8b5638] shadow-sm hover:bg-[rgba(255,247,234,1)]',
  secondary: 'bg-[linear-gradient(135deg,#3f7a56_0%,#68a170_100%)] text-white shadow-[0_10px_20px_rgba(63,122,86,0.22)] hover:brightness-105',
  ghost: 'text-[#8b5638] hover:bg-white/60',
  link: 'text-[#d76f38] underline-offset-4 hover:underline',
};

const sizeClasses: Record<ButtonSize, string> = {
  default: 'h-10 px-4 py-2',
  sm: 'h-9 px-3 py-2 text-sm',
  lg: 'h-11 px-6 py-2 text-base',
  icon: 'h-10 w-10 p-0',
};

function Button({ className, variant = 'default', size = 'default', asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:ring-[#e9b25f]/35 focus-visible:ring-[3px] active:scale-[0.99] [&_svg]:pointer-events-none [&_svg]:shrink-0',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    />
  );
}

export { Button };
