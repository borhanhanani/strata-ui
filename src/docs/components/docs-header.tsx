'use client';

import { Menu } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, IconButton, ThemeToggle, buttonVariants } from '@/ui';
import { DocsNav, type NavSection } from './docs-nav';

export function DocsHeader({ sections }: { sections: NavSection[] }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-bg px-4">
      <IconButton label="Open navigation" className="lg:hidden" onClick={() => setOpen(true)}>
        <Menu aria-hidden="true" className="size-4" />
      </IconButton>
      <Link href="/" className="rounded-sm text-base font-semibold focus-ring">
        Strata UI
      </Link>
      <div className="ml-auto flex items-center gap-1">
        <Link href="/demo" className={buttonVariants({ variant: 'ghost', size: 'sm' })}>
          Demo
        </Link>
        <ThemeToggle />
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent side="left" aria-describedby={undefined}>
          <DialogTitle className="text-base">Documentation</DialogTitle>
          <DocsNav sections={sections} onNavigate={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </header>
  );
}
