/** Shared look for text-like form controls. 16px on touch screens stops iOS zooming. */
export const controlStyles = [
  'w-full rounded-md border border-border-strong bg-surface text-sm text-text placeholder:text-text-muted',
  'transition-colors duration-fast ease-standard focus-ring pointer-coarse:text-base',
  'disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger',
];
