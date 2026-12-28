/** Shared look for Select and DropdownMenu popups. */
export const menuContentStyles =
  'z-50 overflow-hidden rounded-lg border border-border bg-surface-raised p-1 text-text shadow-md data-[state=open]:animate-pop-in';

export const menuItemStyles = [
  'relative flex min-h-8 cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm select-none',
  'outline-hidden data-[highlighted]:bg-surface-hover pointer-coarse:min-h-11',
  'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
];
