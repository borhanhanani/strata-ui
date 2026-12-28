import type { ReactNode } from 'react';
import { DocsHeader } from '@/docs/components/docs-header';
import { DocsNav } from '@/docs/components/docs-nav';
import { navSections } from '@/docs/registry';

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh">
      <DocsHeader sections={navSections} />
      <div className="mx-auto flex max-w-7xl">
        <aside className="sticky top-14 hidden h-[calc(100dvh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border p-4 lg:block">
          <DocsNav sections={navSections} />
        </aside>
        <main className="min-w-0 flex-1 p-4 pb-24 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
