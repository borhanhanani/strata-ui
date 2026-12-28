import type { ReactElement } from 'react';
import { ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/cn';

export interface ChartSeries {
  key: string;
  label: string;
}

export type ChartDatum = Record<string, string | number>;

export interface ChartProps {
  data: ChartDatum[];
  /** The key in each datum that names the category or point in time. */
  xKey: string;
  /** Up to four series. Colours follow the order given here. */
  series: ChartSeries[];
  /** One or two sentences saying what the chart shows, for people who cannot see it. */
  summary: string;
  formatValue?: (value: number) => string;
  height?: number;
  className?: string;
}

export const seriesColor = (index: number) => `var(--chart-${(index % 4) + 1})`;

export const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--text-muted)', fontSize: 12 },
} as const;

interface TooltipRow {
  name?: unknown;
  value?: unknown;
  color?: string;
}

export function ChartTooltip({
  active,
  payload,
  label,
  formatValue,
}: {
  active?: boolean;
  payload?: readonly TooltipRow[];
  label?: unknown;
  formatValue: (value: number) => string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md border border-border bg-surface-raised px-3 py-2 text-xs shadow-md">
      <p className="font-medium">{String(label)}</p>
      {payload.map((row) => (
        <p key={String(row.name)} className="flex items-center gap-2">
          <span className="size-2 rounded-full" style={{ background: row.color }} />
          <span className="text-text-muted">{String(row.name)}</span>
          <span className="ml-auto tabular-nums">{formatValue(Number(row.value))}</span>
        </p>
      ))}
    </div>
  );
}

/** Legend, text summary and data table around a recharts plot. */
export function ChartFrame({
  data,
  xKey,
  series,
  summary,
  formatValue = String,
  height = 260,
  className,
  children,
}: ChartProps & { children: ReactElement }) {
  return (
    <figure className={cn('flex min-w-0 flex-col gap-3', className)}>
      <figcaption className="sr-only">{summary}</figcaption>
      {series.length > 1 && (
        <ul className="flex flex-wrap gap-4 text-xs text-text-muted">
          {series.map((entry, index) => (
            <li key={entry.key} className="flex items-center gap-1.5">
              <span className="size-2 rounded-full" style={{ background: seriesColor(index) }} />
              {entry.label}
            </li>
          ))}
        </ul>
      )}
      <div style={{ height }}>
        <ResponsiveContainer width="100%" height="100%" initialDimension={{ width: 600, height }}>
          {children}
        </ResponsiveContainer>
      </div>
      <table className="sr-only">
        <caption>{summary}</caption>
        <thead>
          <tr>
            <th scope="col">{xKey}</th>
            {series.map((entry) => (
              <th key={entry.key} scope="col">
                {entry.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((datum) => (
            <tr key={String(datum[xKey])}>
              <th scope="row">{datum[xKey]}</th>
              {series.map((entry) => (
                <td key={entry.key}>{formatValue(Number(datum[entry.key]))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
