import * as demo from '../demos/data';
import type { ComponentDoc, PropDoc } from './types';

const chartProps: PropDoc[] = [
  { name: 'data', type: 'ChartDatum[]', description: 'One object per x position.' },
  { name: 'xKey', type: 'string', description: 'Key of the category or date.' },
  { name: 'series', type: '{ key, label }[]', description: 'Up to four series.' },
  { name: 'summary', type: 'string', description: 'Required text alternative.' },
  {
    name: 'formatValue',
    type: '(value: number) => string',
    defaultValue: 'String',
    description: 'Axis, tooltip and table format.',
  },
  { name: 'height', type: 'number', defaultValue: '260', description: 'Plot height in pixels.' },
];

const chartNotes = {
  keyboard: [
    ['Tab', 'Focuses the plot'],
    ['Left / Right', 'Reads points one by one'],
  ] as ComponentDoc['keyboard'],
  aria: [
    'A figure with a text summary and a visually hidden data table.',
    'A legend appears from two series, so colour is not the only key.',
  ],
};

const usage = (name: string) => `<${name}
  data={months}
  xKey="month"
  series={[{ key: 'revenue', label: 'Revenue' }]}
  summary="Revenue rose from $20k to $35k in six months."
  formatValue={(value) => \`$\${value}\`}
/>`;

export const data: ComponentDoc[] = [
  {
    slug: 'data-table',
    name: 'DataTable',
    category: 'Data',
    summary: 'Sorting, selection, pagination, loading and empty states in one table.',
    preview: demo.DataTablePreview,
    variants: [{ title: 'Empty and loading', Demo: demo.DataTableStates }],
    usage: `const columns: Column<Invoice>[] = [
  { id: 'id', header: 'Invoice', cell: (row) => row.id, sortValue: (row) => row.id },
  { id: 'amount', header: 'Amount', align: 'right', cell: (row) => row.amount },
];

<DataTable caption="Invoices" data={invoices} columns={columns} getRowId={(row) => row.id} selectable />`,
    props: [
      { name: 'caption', type: 'string', description: 'Accessible name of the table.' },
      { name: 'data', type: 'T[]', description: 'All rows; the table pages them.' },
      {
        name: 'columns',
        type: 'Column<T>[]',
        description: 'id, header, cell, sortValue, align, hideBelow.',
      },
      {
        name: 'getRowId / getRowLabel',
        type: '(row) => string',
        description: 'Identity and accessible name of a row.',
      },
      {
        name: 'selectable',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds checkboxes.',
      },
      {
        name: 'selectedIds / onSelectedIdsChange',
        type: 'Set<string>',
        description: 'Controlled selection.',
      },
      { name: 'pageSize', type: 'number', defaultValue: '10', description: 'Rows per page.' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Skeleton rows.' },
      {
        name: 'emptyTitle / emptyDescription / emptyAction',
        type: 'string / ReactNode',
        description: 'Empty state.',
      },
    ],
    dos: ['Right-align numbers.', 'Hide secondary columns on small screens with hideBelow.'],
    donts: ['Do not make whole rows clickable; make the main cell a button or link.'],
    keyboard: [
      ['Tab', 'Reaches the scroll area, headers, checkboxes and pager'],
      ['Enter / Space', 'Sorts or selects'],
      ['Arrow keys', 'Scrolls when the table area is focused'],
    ],
    aria: ['aria-sort on the sorted column.', 'The result range is announced politely.'],
  },
  {
    slug: 'filter-bar',
    name: 'FilterBar',
    category: 'Data',
    summary: 'Search, filter menus and removable chips for a list.',
    preview: demo.FilterBarPreview,
    usage: `<FilterBar
  search={search}
  onSearchChange={setSearch}
  searchLabel="Search customers"
  filters={[{ id: 'status', label: 'Status', options }]}
  values={values}
  onValuesChange={setValues}
/>`,
    props: [
      {
        name: 'search / onSearchChange',
        type: 'string / (value) => void',
        description: 'Search text.',
      },
      { name: 'searchLabel', type: 'string', description: 'Accessible name and placeholder.' },
      { name: 'filters', type: 'FilterDefinition[]', description: 'id, label and options.' },
      {
        name: 'values / onValuesChange',
        type: 'Record<string, string[]>',
        description: 'Selected options.',
      },
    ],
    dos: ['Show every active filter as a chip.'],
    donts: ['Do not hide results behind filters the user cannot see.'],
    keyboard: [
      ['Enter / Space', 'Opens a filter or removes a chip'],
      ['Arrow keys', 'Moves between options'],
      ['Escape', 'Closes the menu'],
    ],
    aria: ['Each chip is a button named “Remove filter …”.'],
  },
  {
    slug: 'area-chart',
    name: 'AreaChart',
    category: 'Data',
    summary: 'A trend over time with a sense of volume.',
    preview: demo.AreaChartPreview,
    usage: usage('AreaChart'),
    props: chartProps,
    dos: ['Use for one series or two that do not cross much.'],
    donts: ['Do not stack unrelated measures.'],
    ...chartNotes,
  },
  {
    slug: 'bar-chart',
    name: 'BarChart',
    category: 'Data',
    summary: 'Compares amounts across categories.',
    preview: demo.BarChartPreview,
    variants: [{ title: 'Two series', Demo: demo.BarChartGrouped }],
    usage: usage('BarChart'),
    props: chartProps,
    dos: ['Keep the axis starting at zero.'],
    donts: ['Do not use more than four series.'],
    ...chartNotes,
  },
  {
    slug: 'line-chart',
    name: 'LineChart',
    category: 'Data',
    summary: 'Compares how several measures move over time.',
    preview: demo.LineChartPreview,
    usage: usage('LineChart'),
    props: chartProps,
    dos: ['Keep every series in the same unit.'],
    donts: ['Do not add a second y axis.'],
    ...chartNotes,
  },
];
