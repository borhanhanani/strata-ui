'use client';

import * as SwitchPrimitive from '@radix-ui/react-switch';
import { forwardRef, type ComponentPropsWithoutRef, type ElementRef } from 'react';
import { cn } from '@/lib/cn';
import { useFieldControl } from './field';

export type SwitchProps = ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>;

export const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  function Switch({ className, ...props }, ref) {
    return (
      <SwitchPrimitive.Root
        ref={ref}
        className={cn(
          'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-border-strong px-0.5 before:absolute before:-inset-3',
          'transition-colors duration-base focus-ring data-[state=checked]:bg-accent',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...useFieldControl(props)}
      >
        <SwitchPrimitive.Thumb className="block size-4 rounded-full bg-surface shadow-sm transition-transform duration-base ease-standard data-[state=checked]:translate-x-4" />
      </SwitchPrimitive.Root>
    );
  },
);
