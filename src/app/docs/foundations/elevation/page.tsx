import type { Metadata } from 'next';
import { DocPage, DocSection } from '@/docs/components/doc-page';

export const metadata: Metadata = { title: 'Elevation' };

const levels = [
  ['shadow-sm', 'Cards resting on the page'],
  ['shadow-md', 'Menus, popovers, tooltips'],
  ['shadow-lg', 'Dialogs, side panels, toasts'],
] as const;

export default function ElevationPage() {
  return (
    <DocPage
      title="Elevation"
      intro="Three levels. In dark mode shadows are softer and depth comes from lighter surfaces and borders."
      toc={[{ id: 'levels', title: 'Levels' }]}
    >
      <DocSection id="levels" title="Levels">
        <div className="grid gap-6 rounded-lg bg-bg-subtle p-6 sm:grid-cols-3">
          {levels.map(([className, use]) => (
            <div
              key={className}
              className={`${className} rounded-lg border border-border bg-surface-raised p-4`}
            >
              <code className="font-mono text-xs">{className}</code>
              <p className="text-text-muted">{use}</p>
            </div>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
