import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export const Kbd = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(function Kbd(
  { className, ...props },
  ref,
) {
  return (
    <kbd
      ref={ref}
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-sm border border-border bg-bg-subtle px-1 font-mono text-xs text-text-muted',
        className,
      )}
      {...props}
    />
  );
});
