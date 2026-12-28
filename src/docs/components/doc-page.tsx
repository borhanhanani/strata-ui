import type { ReactNode } from 'react';
import { Toc, type TocItem } from './toc';

export function DocPage({
  title,
  intro,
  toc,
  children,
}: {
  title: string;
  intro: string;
  toc: TocItem[];
  children: ReactNode;
}) {
  return (
    <div className="flex gap-10">
      <article className="flex w-full max-w-3xl min-w-0 flex-col gap-10">
        <header className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold">{title}</h1>
          <p className="text-base text-text-muted">{intro}</p>
        </header>
        {children}
      </article>
      <Toc items={toc} />
    </div>
  );
}

export function DocSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-20 flex-col gap-4">
      <h2 id={`${id}-title`} className="text-xl font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Preview({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-32 flex-wrap items-center justify-center gap-3 rounded-lg border border-border bg-bg p-4 sm:p-6">
      {children}
    </div>
  );
}

/** A small horizontally scrollable table for reference data. */
export function RefTable({
  label,
  head,
  rows,
}: {
  label: string;
  head: string[];
  rows: ReactNode[][];
}) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto rounded-lg border border-border focus-ring"
    >
      <table className="w-full text-left">
        <thead className="bg-bg-subtle">
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="border-t border-border">
              {row.map((cell, column) => (
                <td key={column} className="px-3 py-2 align-top">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
