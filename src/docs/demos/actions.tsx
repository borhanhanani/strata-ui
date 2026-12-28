'use client';

import { Bell, Plus, Settings, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Button, IconButton, Kbd, Tooltip } from '@/ui';

export const ButtonPreview = () => (
  <>
    <Button>Save changes</Button>
    <Button variant="secondary">Cancel</Button>
  </>
);

export const ButtonAllVariants = () => (
  <>
    <Button>Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="ghost">Ghost</Button>
    <Button variant="danger">Delete</Button>
  </>
);

export const ButtonSizes = () => (
  <>
    <Button size="sm">Small</Button>
    <Button size="md">Medium</Button>
    <Button size="lg">Large</Button>
  </>
);

export function ButtonStates() {
  const [loading, setLoading] = useState(false);
  const start = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };
  return (
    <>
      <Button loading={loading} onClick={start}>
        <Plus aria-hidden="true" className="size-4" />
        Press to load
      </Button>
      <Button disabled>Disabled</Button>
    </>
  );
}

export const IconButtonPreview = () => (
  <>
    <IconButton label="Notifications">
      <Bell aria-hidden="true" className="size-4" />
    </IconButton>
    <IconButton label="Settings" variant="secondary">
      <Settings aria-hidden="true" className="size-4" />
    </IconButton>
    <IconButton label="Delete" variant="danger">
      <Trash2 aria-hidden="true" className="size-4" />
    </IconButton>
  </>
);

export const TooltipPreview = () => (
  <Tooltip content="Copies the invoice link">
    <Button variant="secondary">Hover or focus me</Button>
  </Tooltip>
);

export const TooltipSides = () => (
  <>
    {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
      <Tooltip key={side} content={`On the ${side}`} side={side}>
        <Button variant="secondary">{side}</Button>
      </Tooltip>
    ))}
  </>
);

export const KbdPreview = () => (
  <p className="flex items-center gap-1">
    Press <Kbd>Ctrl</Kbd>
    <Kbd>K</Kbd> to search
  </p>
);
