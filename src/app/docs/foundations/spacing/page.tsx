import type { Metadata } from 'next';
import { DocPage, DocSection, RefTable } from '@/docs/components/doc-page';

export const metadata: Metadata = { title: 'Spacing and radius' };

const spacing = [
  [1, 'w-1'],
  [2, 'w-2'],
  [3, 'w-3'],
  [4, 'w-4'],
  [5, 'w-5'],
  [6, 'w-6'],
  [8, 'w-8'],
  [10, 'w-10'],
  [12, 'w-12'],
  [16, 'w-16'],
] as const;

const radii = [
  ['rounded-sm', '4px', 'Checkboxes, keys'],
  ['rounded-md', '6px', 'Buttons, inputs'],
  ['rounded-lg', '10px', 'Cards, menus'],
  ['rounded-xl', '14px', 'Dialogs'],
  ['rounded-full', 'full', 'Badges, avatars'],
] as const;

export default function SpacingPage() {
  return (
    <DocPage
      title="Spacing and radius"
      intro="Spacing steps are multiples of 4px. Space inside a group is always smaller than space between groups."
      toc={[
        { id: 'spacing', title: 'Spacing' },
        { id: 'radius', title: 'Radius' },
      ]}
    >
      <DocSection id="spacing" title="Spacing">
        <RefTable
          label="Spacing scale"
          head={['Step', 'Pixels', 'Size']}
          rows={spacing.map(([step, width]) => [
            step,
            `${step * 4}px`,
            <span key="b" className={`${width} block h-3 rounded-sm bg-accent`} />,
          ])}
        />
      </DocSection>
      <DocSection id="radius" title="Radius">
        <div className="flex flex-wrap gap-4">
          {radii.map(([className, size, use]) => (
            <div key={className} className="flex w-28 flex-col items-start gap-1">
              <div className={`${className} size-16 border border-border-strong bg-surface`} />
              <code className="font-mono text-xs">{className}</code>
              <span className="text-xs text-text-muted">
                {size}. {use}
              </span>
            </div>
          ))}
        </div>
      </DocSection>
    </DocPage>
  );
}
