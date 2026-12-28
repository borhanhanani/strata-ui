'use client';

import { Bar, CartesianGrid, BarChart as Plot, Tooltip, XAxis, YAxis } from 'recharts';
import { axisProps, ChartFrame, ChartTooltip, seriesColor, type ChartProps } from './chart-frame';

export function BarChart(props: ChartProps) {
  const { data, xKey, series, formatValue = String } = props;
  return (
    <ChartFrame {...props}>
      <Plot data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }} barGap={2}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey={xKey} {...axisProps} />
        <YAxis {...axisProps} width={56} tickFormatter={formatValue} />
        <Tooltip
          cursor={{ fill: 'var(--surface-hover)' }}
          content={(tip) => <ChartTooltip {...tip} formatValue={formatValue} />}
        />
        {series.map((entry, index) => (
          <Bar
            key={entry.key}
            dataKey={entry.key}
            name={entry.label}
            fill={seriesColor(index)}
            radius={[4, 4, 0, 0]}
            maxBarSize={48}
          />
        ))}
      </Plot>
    </ChartFrame>
  );
}
