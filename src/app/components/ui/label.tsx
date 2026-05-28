import * as React from 'react';
import { cn } from './utils';

function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label data-slot="label" className={cn('text-sm font-semibold leading-none', className)} {...props} />;
}

export { Label };
