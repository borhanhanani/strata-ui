import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

/** A decorative placeholder. Announce loading on the container, not on each block. */
export const Skeleton = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  function Skeleton({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={cn('h-4 animate-pulse rounded-md bg-skeleton', className)}
        {...props}
      />
    );
  },
);
