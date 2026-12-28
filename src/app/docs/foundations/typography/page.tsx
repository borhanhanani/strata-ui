import type { Metadata } from 'next';
import { DocPage, DocSection, RefTable } from '@/docs/components/doc-page';

export const metadata: Metadata = { title: 'Typography' };

// Class names are written out in full so Tailwind can find them.
const scale = [
  ['text-3xl', '36 / 44', 'Page titles in docs and marketing'],
  ['text-2xl', '28 / 36', 'Headline numbers'],
  ['text-xl', '22 / 30', 'Section and screen titles'],
  ['text-lg', '18 / 28', 'Dialog titles'],
  ['text-base', '16 / 24', 'Lead text, inputs on touch screens'],
  ['text-sm', '14 / 20', 'Default body text'],
  ['text-xs', '12 / 16', 'Hints, captions, axis labels'],
] as const;

export default function TypographyPage() {
  return (
    <DocPage
      title="Typography"
      intro="Geist Sans for interface text and Geist Mono for code. Seven sizes and three weights."
      toc={[
        { id: 'scale', title: 'Scale' },
        { id: 'weights', title: 'Weights' },
      ]}
    >
      <DocSection id="scale" title="Scale">
        <RefTable
          label="Type scale"
          head={['Class', 'Size / line (px)', 'Use', 'Sample']}
          rows={scale.map(([className, size, use]) => [
            <code key="c" className="font-mono text-xs">
              {className}
            </code>,
            size,
            use,
            <span key="s" className={`${className} whitespace-nowrap`}>
              Revenue grew
            </span>,
          ])}
        />
      </DocSection>
      <DocSection id="weights" title="Weights">
        <p className="font-normal">font-normal (400): body text</p>
        <p className="font-medium">font-medium (500): labels, buttons, table headers</p>
        <p className="font-semibold">font-semibold (600): headings and key numbers</p>
        <p className="font-mono">font-mono: INV-1042, 0123456789</p>
      </DocSection>
    </DocPage>
  );
}
