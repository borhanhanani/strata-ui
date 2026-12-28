import { forwardRef } from 'react';
import { cn } from '@/lib/cn';
import { Button, type ButtonProps } from './button';

const square = {
  sm: 'w-8 px-0 pointer-coarse:w-11',
  md: 'w-10 px-0 pointer-coarse:w-11',
  lg: 'w-12 px-0',
};

export interface IconButtonProps extends Omit<ButtonProps, 'aria-label'> {
  /** Required: an icon alone has no accessible name. */
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, size, variant = 'ghost', className, ...props },
  ref,
) {
  return (
    <Button
      ref={ref}
      size={size}
      variant={variant}
      aria-label={label}
      className={cn(square[size ?? 'md'], className)}
      {...props}
    />
  );
});
