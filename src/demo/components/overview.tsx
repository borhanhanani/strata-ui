'use client';

import {
  AreaChart,
  Avatar,
  BarChart,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  StatCard,
} from '@/ui';
import { activity } from '../data/activity';
import { planBreakdown, revenue, sinceLastMonth, summary } from '../data/metrics';
import { formatMoney, formatPercent } from './format';
import { PageHeader } from './page-header';

const axisMoney = (value: number) =>
  value >= 1000 ? `$${Math.round(value / 100) / 10}k` : `$${value}`;

export function Overview() {
  const first = revenue[0]!;
  const last = revenue.at(-1)!;
  const top = [...planBreakdown].sort((a, b) => b.revenue - a.revenue)[0]!;

  return (
    <>
      <PageHeader title="Overview" description="Subscription health for December 2026." />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Monthly recurring revenue"
          value={formatMoney(summary.mrr)}
          trend={{
            direction: 'up',
            amount: formatPercent(summary.mrrChange),
            comparison: 'from November',
            sentiment: 'good',
          }}
        />
        <StatCard
          label="Active customers"
          value={summary.active}
          trend={{
            direction: 'up',
            amount: String(sinceLastMonth.active),
            comparison: 'from November',
            sentiment: 'good',
          }}
        />
        <StatCard
          label="Trials in progress"
          value={summary.trials}
          trend={{ direction: 'flat', amount: '', comparison: 'same as November' }}
        />
        <StatCard
          label={`Past due (${summary.pastDueCount} customers)`}
          value={formatMoney(summary.pastDue)}
          trend={{
            direction: 'up',
            amount: formatPercent(sinceLastMonth.pastDue),
            comparison: 'from November',
            sentiment: 'bad',
          }}
        />
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <Card className="min-w-0 lg:col-span-2">
          <CardHeader>
            <CardTitle as="h2">Revenue</CardTitle>
            <CardDescription>Monthly recurring revenue, last 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart
              data={revenue}
              xKey="month"
              series={[{ key: 'revenue', label: 'Revenue' }]}
              formatValue={axisMoney}
              summary={`Monthly recurring revenue rose from ${formatMoney(first.revenue)} in January to ${formatMoney(last.revenue)} in December.`}
            />
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle as="h2">Revenue by plan</CardTitle>
            <CardDescription>{top.plan} brings in the most</CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              data={planBreakdown}
              xKey="plan"
              series={[{ key: 'revenue', label: 'Revenue' }]}
              formatValue={axisMoney}
              summary={`Revenue by plan: ${planBreakdown.map((row) => `${row.plan} ${formatMoney(row.revenue)}`).join(', ')}.`}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle as="h2">Recent activity</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col divide-y divide-border">
            {activity.map((item) => (
              <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <Avatar name={item.company} decorative />
                <p className="min-w-0 flex-1">
                  <span className="font-medium">{item.company}</span> {item.event}
                </p>
                <span className="text-xs whitespace-nowrap text-text-muted">{item.time}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}
