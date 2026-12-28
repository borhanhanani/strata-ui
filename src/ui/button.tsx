import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type ButtonHTMLAttributes, type MouseEvent } from 'react';
import { cn } from '@/lib/cn';
import { Spinner } from './spinner';

export const buttonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center gap-2 rounded-md border font-medium whitespace-nowrap select-none',
    'transition-colors duration-fast ease-standard focus-ring',
    'disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-progress',
  ],
  {
    variants: {
      variant: {
        primary: 'border-transparent bg-accent text-accent-fg hover:bg-accent-hover',
        secondary: 'border-border-strong bg-surface text-text hover:bg-surface-hover',
        ghost: 'border-transparent bg-transparent text-text hover:bg-surface-hover',
        danger: 'border-transparent bg-danger text-danger-fg hover:bg-danger-hover',
      },
      size: {
        // Touch screens get at least a 44px target.
        sm: 'h-8 px-3 text-sm pointer-coarse:h-11',
        md: 'h-10 px-4 text-sm pointer-coarse:h-11',
        lg: 'h-12 px-5 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Shows a spinner and ignores presses, but keeps the button focusable. */
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, loading = false, type = 'button', onClick, children, ...props },
  ref,
) {
  // Not `disabled`: that would drop keyboard focus in the middle of an action.
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (loading) event.preventDefault();
    else onClick?.(event);
  };

  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      onClick={handleClick}
      {...props}
    >
      {/* Content stays in the layout so the width does not jump while loading. */}
      <span className={cn('inline-flex items-center gap-2', loading && 'opacity-0')}>
        {children}
      </span>
      {loading && <Spinner className="absolute" />}
    </button>
  );
});
