'use client';

import * as RadioPrimitive from '@radix-ui/react-radio-group';
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import { useFieldControl, useFieldLabelId } from './field';
import { Label } from './label';

export type RadioGroupProps = ComponentPropsWithoutRef<typeof RadioPrimitive.Root>;

export const RadioGroup = forwardRef<ElementRef<typeof RadioPrimitive.Root>, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    const labelId = useFieldLabelId();
    return (
      <RadioPrimitive.Root
        ref={ref}
        aria-labelledby={labelId}
        className={cn('flex flex-col gap-3', className)}
        {...useFieldControl(props)}
      />
    );
  },
);

export interface RadioGroupItemProps extends ComponentPropsWithoutRef<typeof RadioPrimitive.Item> {
  label: ReactNode;
  description?: ReactNode;
}

export const RadioGroupItem = forwardRef<
  ElementRef<typeof RadioPrimitive.Item>,
  RadioGroupItemProps
>(function RadioGroupItem({ label, description, className, id, ...props }, ref) {
  const generated = useId();
  const itemId = id ?? generated;
  const descriptionId = description ? `${itemId}-description` : undefined;

  return (
    <div className="flex items-start gap-3">
      <RadioPrimitive.Item
        ref={ref}
        id={itemId}
        aria-describedby={descriptionId}
        className={cn(
          'relative mt-0.5 inline-flex size-4.5 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface before:absolute before:-inset-3.5',
          'transition-colors duration-fast focus-ring data-[state=checked]:border-accent',
          'disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      >
        <RadioPrimitive.Indicator className="size-2.5 rounded-full bg-accent" />
      </RadioPrimitive.Item>
      <div className="flex flex-col gap-0.5">
        <Label htmlFor={itemId}>{label}</Label>
        {description && (
          <span id={descriptionId} className="text-xs text-text-muted">
            {description}
          </span>
        )}
      </div>
    </div>
  );
});
