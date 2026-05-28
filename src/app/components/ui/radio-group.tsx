import * as React from 'react';
import { cn } from './utils';

interface RadioGroupContextValue {
  value?: string;
  onValueChange?: (value: string) => void;
  name: string;
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null);

interface RadioGroupProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value?: string;
  onValueChange?: (value: string) => void;
  name?: string;
}

function RadioGroup({ className, value, onValueChange, name, ...props }: RadioGroupProps) {
  const fallbackName = React.useId();

  return (
    <RadioGroupContext.Provider value={{ value, onValueChange, name: name || fallbackName }}>
      <div data-slot="radio-group" role="radiogroup" className={cn('grid gap-3', className)} {...props} />
    </RadioGroupContext.Provider>
  );
}

interface RadioGroupItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  value: string;
}

function RadioGroupItem({ className, value, ...props }: RadioGroupItemProps) {
  const context = React.useContext(RadioGroupContext);
  const checked = context?.value === value;

  return (
    <span className="relative inline-flex h-5 w-5 items-center justify-center">
      <input
        data-slot="radio-group-item"
        type="radio"
        name={context?.name}
        value={value}
        checked={checked}
        onChange={() => context?.onValueChange?.(value)}
        className="peer sr-only"
        {...props}
      />
      <span
        className={cn(
          'flex h-5 w-5 items-center justify-center rounded-full border border-[#d7a87a] bg-white transition-all peer-focus-visible:ring-2 peer-focus-visible:ring-[#e9b25f]/40',
          checked ? 'border-[#d76f38]' : '',
          className,
        )}
      >
        {checked ? <span className="h-2.5 w-2.5 rounded-full bg-[#d76f38]" /> : null}
      </span>
    </span>
  );
}

export { RadioGroup, RadioGroupItem };
