import type { Metadata } from 'next';
import Link from 'next/link';
import { DocPage, DocSection } from '@/docs/components/doc-page';
import { Card, CardDescription, CardHeader, CardTitle, buttonVariants } from '@/ui';

export const metadata: Metadata = { title: 'Introduction' };

const principles = [
  [
    'Clarity',
    'Every screen has one obvious next step. Labels say what happens, and state is written out, not only coloured.',
  ],
  [
    'Density without clutter',
    'Product screens need many facts at once. A tight 4px grid, a short type scale and quiet borders make room without noise.',
  ],
  [
    'Accessible by default',
    'Keyboard support, focus styles and ARIA wiring live inside the components, so product code cannot easily forget them.',
  ],
] as const;

export default function DocsIntroPage() {
  return (
    <DocPage
      title="Strata UI"
      intro="A small design system for B2B SaaS products: tokens, accessible React components and the guidance for using them."
      toc={[
        { id: 'what', title: 'What it is' },
        { id: 'principles', title: 'Principles' },
        { id: 'start', title: 'Where to start' },
      ]}
    >
      <DocSection id="what" title="What it is">
        <p>
          Strata has three layers. Tokens name every colour, size and timing decision. Components
          are built only from those tokens. Screens are built only from those components, as the
          Ledgerly demo shows.
        </p>
      </DocSection>
      <DocSection id="principles" title="Principles">
        <div className="grid gap-3 sm:grid-cols-3">
          {principles.map(([title, text]) => (
            <Card key={title}>
              <CardHeader>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </DocSection>
      <DocSection id="start" title="Where to start">
        <div className="flex flex-wrap gap-2">
          <Link href="/docs/foundations/colors" className={buttonVariants()}>
            Read the foundations
          </Link>
          <Link href="/demo" className={buttonVariants({ variant: 'secondary' })}>
            Open the demo
          </Link>
        </div>
      </DocSection>
    </DocPage>
  );
}
