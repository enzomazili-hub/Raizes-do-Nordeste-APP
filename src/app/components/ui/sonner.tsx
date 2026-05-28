import type { CSSProperties } from 'react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      style={
        {
          '--normal-bg': '#fffaf3',
          '--normal-text': '#5f341c',
          '--normal-border': 'rgba(176, 117, 66, 0.18)',
        } as CSSProperties
      }
      {...props}
    />
  );
}

export { Toaster };
