'use client';

import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { controlStyles } from './control-styles';
import { useFieldControl } from './field';

export type InputProps = InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, type = 'text', ...props },
  ref,
) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(controlStyles, 'h-10 px-3 pointer-coarse:h-11', className)}
      {...useFieldControl(props)}
    />
  );
});
