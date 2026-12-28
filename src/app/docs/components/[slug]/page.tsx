import { Check, X } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CodeBlock } from '@/docs/components/code-block';
import { DocPage, DocSection, Preview, RefTable } from '@/docs/components/doc-page';
import { registry } from '@/docs/registry';
import { Kbd } from '@/ui';

interface Params {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return registry.map(({ slug }) => ({ slug }));
}

const find = (slug: string) => registry.find((doc) => doc.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const doc = find((await params).slug);
  return { title: doc?.name, description: doc?.summary };
}

export default async function ComponentPage({ params }: Params) {
  const doc = find((await params).slug);
  if (!doc) notFound();

  const { preview: PreviewDemo, variants = [] } = doc;
  const toc = [
    { id: 'preview', title: 'Preview' },
    ...(variants.length ? [{ id: 'variants', title: 'Variants' }] : []),
    { id: 'usage', title: 'Usage' },
    { id: 'props', title: 'Props' },
    { id: 'guidance', title: 'Do and don’t' },
    { id: 'accessibility', title: 'Accessibility' },
  ];

  return (
    <DocPage title={doc.name} intro={doc.summary} toc={toc}>
      <DocSection id="preview" title="Preview">
        <Preview>
          <PreviewDemo />
        </Preview>
      </DocSection>

      {variants.length > 0 && (
        <DocSection id="variants" title="Variants">
          {variants.map(({ title, Demo }) => (
            <div key={title} className="flex flex-col gap-2">
              <h3 className="font-medium">{title}</h3>
              <Preview>
                <Demo />
              </Preview>
            </div>
          ))}
        </DocSection>
      )}

      <DocSection id="usage" title="Usage">
        <CodeBlock code={doc.usage} />
      </DocSection>

      <DocSection id="props" title="Props">
        <RefTable
          label={`${doc.name} props`}
          head={['Name', 'Type', 'Default', 'Description']}
          rows={doc.props.map((prop) => [
            <code key="n" className="font-mono text-xs">
              {prop.name}
            </code>,
            <code key="t" className="font-mono text-xs">
              {prop.type}
            </code>,
            prop.defaultValue ? (
              <code className="font-mono text-xs">{prop.defaultValue}</code>
            ) : (
              '—'
            ),
            prop.description,
          ])}
        />
      </DocSection>

      <DocSection id="guidance" title="Do and don’t">
        <div className="grid gap-3 sm:grid-cols-2">
          {(
            [
              ['Do', doc.dos, Check, 'text-success'],
              ['Don’t', doc.donts, X, 'text-danger'],
            ] as const
          ).map(([title, items, Icon, color]) => (
            <div key={title} className="rounded-lg border border-border p-4">
              <h3 className="pb-2 font-semibold">{title}</h3>
              <ul className="flex flex-col gap-2">
                {items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Icon aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${color}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="accessibility" title="Accessibility">
        {doc.keyboard.length > 0 ? (
          <RefTable
            label={`${doc.name} keyboard support`}
            head={['Key', 'Action']}
            rows={doc.keyboard.map(([keys, action]) => [<Kbd key="k">{keys}</Kbd>, action])}
          />
        ) : (
          <p>Not interactive, so there are no keyboard commands.</p>
        )}
        <ul className="list-disc pl-5">
          {doc.aria.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </DocSection>
    </DocPage>
  );
}
