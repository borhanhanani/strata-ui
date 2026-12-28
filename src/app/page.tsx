import Link from 'next/link';
import { ComponentPreview } from '@/landing/component-preview';
import { site } from '@/lib/site';
import { ThemeToggle, buttonVariants } from '@/ui';

export default function HomePage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-6xl flex-col px-4 sm:px-6">
      <header className="flex h-14 items-center justify-between">
        <span className="text-base font-semibold">Strata UI</span>
        <ThemeToggle />
      </header>

      <main className="flex flex-col gap-12 py-10 sm:py-16">
        <section className="flex max-w-2xl flex-col items-start gap-5">
          <h1 className="text-2xl font-semibold text-balance sm:text-3xl">
            A design system for billing dashboards and other dense B2B screens
          </h1>
          <p className="text-base text-text-muted">
            Tokens, accessible React components, documentation and a working product screen built
            only from them.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/docs" className={buttonVariants({ size: 'lg' })}>
              Read the docs
            </Link>
            <Link href="/demo" className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
              Open the demo
            </Link>
            <a href={site.repoUrl} className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
              View on GitHub
            </a>
          </div>
        </section>

        <section aria-labelledby="preview-title" className="flex flex-col gap-4">
          <h2 id="preview-title" className="text-lg font-semibold">
            Live components
          </h2>
          <div className="rounded-xl border border-border bg-bg-subtle p-4 sm:p-6">
            <ComponentPreview />
          </div>
        </section>
      </main>

      <footer className="mt-auto border-t border-border py-6 text-text-muted">
        MIT licensed. All names and figures shown here are made up.
      </footer>
    </div>
  );
}
