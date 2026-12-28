'use client';

import { useState } from 'react';
import {
  AreaChart,
  Badge,
  BarChart,
  Button,
  DataTable,
  FilterBar,
  LineChart,
  type Column,
} from '@/ui';

interface Invoice {
  id: string;
  customer: string;
  amount: number;
  status: 'Paid' | 'Open';
}

const invoices: Invoice[] = Array.from({ length: 14 }, (_, index) => ({
  id: `INV-${1001 + index}`,
  customer: ['Acorn Labs', 'Bluefin Studio', 'Copperleaf Apps', 'Driftwood Data'][index % 4]!,
  amount: ((index * 137) % 900) + 100,
  status: index % 3 === 0 ? 'Open' : 'Paid',
}));

const columns: Column<Invoice>[] = [
  { id: 'id', header: 'Invoice', cell: (row) => row.id, sortValue: (row) => row.id },
  {
    id: 'customer',
    header: 'Customer',
    cell: (row) => row.customer,
    sortValue: (row) => row.customer,
    hideBelow: 'sm',
  },
  {
    id: 'status',
    header: 'Status',
    cell: (row) => <Badge tone={row.status === 'Paid' ? 'success' : 'warning'}>{row.status}</Badge>,
  },
  {
    id: 'amount',
    header: 'Amount',
    align: 'right',
    cell: (row) => `$${row.amount}`,
    sortValue: (row) => row.amount,
  },
];

export const DataTablePreview = () => (
  <DataTable
    className="w-full"
    caption="Example invoices"
    data={invoices}
    columns={columns}
    getRowId={(row) => row.id}
    selectable
    pageSize={5}
  />
);

export function DataTableStates() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <Button variant="secondary" size="sm" onClick={() => setLoading(!loading)}>
        {loading ? 'Show empty state' : 'Show loading state'}
      </Button>
      <DataTable
        className="w-full"
        caption="Empty invoices"
        data={[]}
        columns={columns}
        getRowId={(row) => row.id}
        loading={loading}
        pageSize={3}
        emptyTitle="No invoices yet"
        emptyDescription="Invoices appear after the first billing run."
      />
    </div>
  );
}

export function FilterBarPreview() {
  const [search, setSearch] = useState('');
  const [values, setValues] = useState<Record<string, string[]>>({ status: ['open'] });
  return (
    <FilterBar
      className="w-full"
      search={search}
      onSearchChange={setSearch}
      searchLabel="Search invoices"
      values={values}
      onValuesChange={setValues}
      filters={[
        {
          id: 'status',
          label: 'Status',
          options: [
            { value: 'open', label: 'Open' },
            { value: 'paid', label: 'Paid' },
          ],
        },
      ]}
    />
  );
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((month, index) => ({
  month,
  revenue: 20000 + index * 2600 + (index % 2) * 1500,
  refunds: 1800 + ((index * 700) % 1900),
}));

const money = (value: number) => `$${Math.round(value / 1000)}k`;
const chartData = { data: months, xKey: 'month', formatValue: money, height: 220 };
const revenue = { key: 'revenue', label: 'Revenue' };
const refunds = { key: 'refunds', label: 'Refunds' };

export const AreaChartPreview = () => (
  <AreaChart
    className="w-full"
    {...chartData}
    series={[revenue]}
    summary="Revenue rose from $20k in January to $35k in June."
  />
);
export const BarChartPreview = () => (
  <BarChart
    className="w-full"
    {...chartData}
    series={[revenue]}
    summary="Monthly revenue, January to June."
  />
);
export const BarChartGrouped = () => (
  <BarChart
    className="w-full"
    {...chartData}
    series={[revenue, refunds]}
    summary="Revenue and refunds by month. Refunds stay far below revenue."
  />
);
export const LineChartPreview = () => (
  <LineChart
    className="w-full"
    {...chartData}
    series={[revenue, refunds]}
    summary="Revenue climbs while refunds stay under $4k."
  />
);
