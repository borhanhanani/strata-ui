import Link from 'next/link';
import type { ComponentType, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Tooltip } from './tooltip';

export interface NavItem {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

export interface SidebarNavProps {
  items: NavItem[];
  currentPath: string;
  /** Icons only; labels move to tooltips. */
  collapsed?: boolean;
  onNavigate?: () => void;
  footer?: ReactNode;
}

export function SidebarNav({ items, currentPath, collapsed, onNavigate, footer }: SidebarNavProps) {
  return (
    <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
      <ul className="flex flex-col gap-1">
        {items.map(({ href, label, icon: Icon }) => {
          const current = currentPath === href;
          const link = (
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={current ? 'page' : undefined}
              aria-label={collapsed ? label : undefined}
              className={cn(
                'flex h-9 items-center gap-3 rounded-md px-2.5 font-medium focus-ring pointer-coarse:h-11',
                'transition-colors duration-fast',
                current
                  ? 'bg-accent-subtle text-accent-text'
                  : 'text-text-muted hover:bg-surface-hover hover:text-text',
                collapsed && 'justify-center px-0',
              )}
            >
              <Icon aria-hidden className="size-4 shrink-0" />
              {!collapsed && label}
            </Link>
          );
          return (
            <li key={href}>
              {collapsed ? (
                <Tooltip content={label} side="right">
                  {link}
                </Tooltip>
              ) : (
                link
              )}
            </li>
          );
        })}
      </ul>
      {footer && <div className="mt-auto">{footer}</div>}
    </nav>
  );
}
