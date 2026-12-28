'use client';

import { Area, CartesianGrid, AreaChart as Plot, Tooltip, XAxis, YAxis } from 'recharts';
import { axisProps, ChartFrame, ChartTooltip, seriesColor, type ChartProps } from './chart-frame';

export function AreaChart(props: ChartProps) {
  const { data, xKey, series, formatValue = String } = props;
  return (
    <ChartFrame {...props}>
      <Plot data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey={xKey} {...axisProps} minTickGap={16} />
        <YAxis {...axisProps} width={56} tickFormatter={formatValue} />
        <Tooltip
          cursor={{ stroke: 'var(--border-strong)' }}
          content={(tip) => <ChartTooltip {...tip} formatValue={formatValue} />}
        />
        {series.map((entry, index) => (
          <Area
            key={entry.key}
            type="monotone"
            dataKey={entry.key}
            name={entry.label}
            stroke={seriesColor(index)}
            strokeWidth={2}
            fill={seriesColor(index)}
            fillOpacity={0.12}
          />
        ))}
      </Plot>
    </ChartFrame>
  );
}
