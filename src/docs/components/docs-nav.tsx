'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/cn';

export interface NavSection {
  title: string;
  links: { href: string; label: string }[];
}

export function DocsNav({
  sections,
  onNavigate,
}: {
  sections: NavSection[];
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-4">
      {sections.map((section) => (
        <div key={section.title}>
          <p className="px-2 pb-1 text-xs font-semibold text-text-muted">{section.title}</p>
          <ul>
            {section.links.map((link) => {
              const current = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onNavigate}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'flex min-h-8 items-center rounded-md px-2 focus-ring pointer-coarse:min-h-11',
                      current
                        ? 'bg-accent-subtle font-medium text-accent-text'
                        : 'hover:bg-surface-hover',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
