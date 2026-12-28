'use client';

import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Dialog, DialogContent, DialogTitle } from './dialog';
import { IconButton } from './icon-button';
import { SidebarNav, type NavItem } from './sidebar';
import { Topbar, type TopbarProps } from './topbar';

export interface AppShellProps {
  /** Product name or mark. `compact` is shown when the sidebar is collapsed. */
  brand: ReactNode;
  compactBrand: ReactNode;
  nav: NavItem[];
  currentPath: string;
  onSearchClick?: TopbarProps['onSearchClick'];
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({
  brand,
  compactBrand,
  nav,
  currentPath,
  onSearchClick,
  actions,
  children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const Toggle = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <div className="flex min-h-dvh">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-surface-raised px-3 py-2 shadow-md focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>

      <aside
        className={cn(
          'sticky top-0 hidden h-dvh shrink-0 flex-col gap-4 border-r border-border bg-bg-subtle p-3 md:flex',
          collapsed ? 'w-16' : 'w-60',
        )}
      >
        <div className={cn('flex h-8 items-center px-1', collapsed && 'justify-center')}>
          {collapsed ? compactBrand : brand}
        </div>
        <SidebarNav
          items={nav}
          currentPath={currentPath}
          collapsed={collapsed}
          footer={
            <IconButton
              label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
              onClick={() => setCollapsed(!collapsed)}
              className="w-full"
            >
              <Toggle aria-hidden="true" className="size-4" />
            </IconButton>
          }
        />
      </aside>

      <Dialog open={sheetOpen} onOpenChange={setSheetOpen}>
        <DialogContent side="left" aria-describedby={undefined} className="bg-bg-subtle p-3">
          <DialogTitle className="flex h-8 items-center px-1 text-base">{brand}</DialogTitle>
          <SidebarNav
            items={nav}
            currentPath={currentPath}
            onNavigate={() => setSheetOpen(false)}
          />
        </DialogContent>
      </Dialog>

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          onMenuClick={() => setSheetOpen(true)}
          onSearchClick={onSearchClick}
          actions={actions}
        />
        <main id="main" tabIndex={-1} className="flex-1 p-4 outline-hidden md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
