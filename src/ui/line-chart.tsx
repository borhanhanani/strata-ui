'use client';

import { CartesianGrid, Line, LineChart as Plot, Tooltip, XAxis, YAxis } from 'recharts';
import { axisProps, ChartFrame, ChartTooltip, seriesColor, type ChartProps } from './chart-frame';

export function LineChart(props: ChartProps) {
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
          <Line
            key={entry.key}
            type="monotone"
            dataKey={entry.key}
            name={entry.label}
            stroke={seriesColor(index)}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, stroke: 'var(--surface)', strokeWidth: 2 }}
          />
        ))}
      </Plot>
    </ChartFrame>
  );
}
