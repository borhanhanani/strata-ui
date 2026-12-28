import { Minus, TrendingDown, TrendingUp } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Card } from './card';
import { Skeleton } from './skeleton';

export interface Trend {
  direction: 'up' | 'down' | 'flat';
  /** The size of the change, already formatted, e.g. "4.2%". */
  amount: string;
  /** What it is compared with, e.g. "from last month". */
  comparison: string;
  /** Whether this change is good news. Rising churn is up and bad. */
  sentiment?: 'good' | 'bad' | 'neutral';
}

export interface StatCardProps {
  label: string;
  value: ReactNode;
  trend?: Trend;
  loading?: boolean;
  className?: string;
}

const icons = { up: TrendingUp, down: TrendingDown, flat: Minus };
const words = { up: 'Up', down: 'Down', flat: 'No change,' };
const colors = { good: 'text-success-text', bad: 'text-danger-text', neutral: 'text-text-muted' };

export function StatCard({ label, value, trend, loading = false, className }: StatCardProps) {
  const Icon = trend ? icons[trend.direction] : null;
  return (
    <Card
      className={cn('flex flex-col gap-2 p-4 sm:p-5', className)}
      aria-busy={loading || undefined}
    >
      <p className="text-sm text-text-muted">{label}</p>
      {loading ? (
        <Skeleton className="h-9 w-28" />
      ) : (
        <p className="text-2xl font-semibold tabular-nums">{value}</p>
      )}
      {trend && Icon && !loading && (
        // Direction is written out and drawn as an icon, so colour is never the only signal.
        <p className={cn('flex items-center gap-1 text-xs', colors[trend.sentiment ?? 'neutral'])}>
          <Icon aria-hidden="true" className="size-3.5" />
          <span className="font-medium">
            {words[trend.direction]} {trend.amount}
          </span>
          <span className="text-text-muted">{trend.comparison}</span>
        </p>
      )}
    </Card>
  );
}
