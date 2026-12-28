import { cva, type VariantProps } from 'class-variance-authority';
import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const avatarVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none',
  {
    variants: {
      size: { sm: 'size-6 text-xs', md: 'size-8 text-xs', lg: 'size-12 text-base' },
    },
    defaultVariants: { size: 'md' },
  },
);

const tones = [
  'bg-accent-subtle text-accent-text',
  'bg-info-subtle text-info-text',
  'bg-success-subtle text-success-text',
  'bg-warning-subtle text-warning-text',
];

export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0]!, words[words.length - 1]!] : words;
  return picked.map((word) => word.charAt(0).toUpperCase()).join('');
}

export interface AvatarProps
  extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof avatarVariants> {
  name: string;
  /** Set when the name is already written next to the avatar. */
  decorative?: boolean;
}

/** Initials only: the system ships no photos, and the same name always gets the same tone. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, size, decorative = false, className, ...props },
  ref,
) {
  const hash = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return (
    <span
      ref={ref}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative || undefined}
      className={cn(avatarVariants({ size }), tones[hash % tones.length], className)}
      {...props}
    >
      {getInitials(name)}
    </span>
  );
});
