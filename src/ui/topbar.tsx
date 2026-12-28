'use client';

import { Menu, Search } from 'lucide-react';
import { useSyncExternalStore, type ReactNode } from 'react';
import { Button } from './button';
import { IconButton } from './icon-button';
import { Kbd } from './kbd';
import { ThemeToggle } from './theme-toggle';

const subscribe = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform);

export interface TopbarProps {
  onMenuClick: () => void;
  onSearchClick?: () => void;
  /** Right-hand content, usually the user menu. */
  actions?: ReactNode;
}

export function Topbar({ onMenuClick, onSearchClick, actions }: TopbarProps) {
  const apple = useSyncExternalStore(subscribe, isApple, () => false);
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-bg px-4">
      <IconButton label="Open navigation" onClick={onMenuClick} className="md:hidden">
        <Menu aria-hidden="true" className="size-4" />
      </IconButton>
      {onSearchClick && (
        <Button
          variant="secondary"
          onClick={onSearchClick}
          className="min-w-0 justify-start font-normal text-text-muted sm:w-72"
        >
          <Search aria-hidden="true" className="size-4" />
          <span>Search…</span>
          <span className="ml-auto hidden gap-1 pl-4 sm:inline-flex">
            <Kbd>{apple ? '⌘' : 'Ctrl'}</Kbd>
            <Kbd>K</Kbd>
          </span>
        </Button>
      )}
      <div className="ml-auto flex items-center gap-1">
        <ThemeToggle />
        {actions}
      </div>
    </header>
  );
}
