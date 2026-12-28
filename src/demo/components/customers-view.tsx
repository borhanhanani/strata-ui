'use client';

import { Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button, Card, DataTable, FilterBar, useToast, type Column } from '@/ui';
import { customers, plans, statuses, type Customer } from '../data/customers';
import { CustomerPanel } from './customer-panel';
import { formatDate, formatMoney } from './format';
import { PageHeader } from './page-header';
import { StatusBadge } from './status-badge';

const options = (values: string[]) => values.map((value) => ({ value, label: value }));
const filters = [
  { id: 'status', label: 'Status', options: options(statuses) },
  { id: 'plan', label: 'Plan', options: options(plans) },
];

/** An empty filter list means "any". */
const matches = (selected: string[] | undefined, value: string) =>
  !selected?.length || selected.includes(value);

export function CustomersView() {
  const router = useRouter();
  const openId = useSearchParams().get('customer');
  const { toast } = useToast();
  const [search, setSearch] = useState('');
  const [values, setValues] = useState<Record<string, string[]>>({});
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const query = search.trim().toLowerCase();
  const rows = customers.filter(
    (customer) =>
      matches(values.status, customer.status) &&
      matches(values.plan, customer.plan) &&
      `${customer.company} ${customer.contact} ${customer.email}`.toLowerCase().includes(query),
  );

  // The open customer lives in the URL, so the panel can be linked to and searched for.
  const show = (id?: string) =>
    router.replace(id ? `/demo/customers?customer=${id}` : '/demo/customers', { scroll: false });

  const sendReminder = () => {
    toast({
      tone: 'success',
      title: `Reminder queued for ${selected.size} ${selected.size === 1 ? 'customer' : 'customers'}`,
      description: 'This is a demo, so nothing is sent.',
    });
    setSelected(new Set());
  };

  const columns: Column<Customer>[] = [
    {
      id: 'company',
      header: 'Company',
      sortValue: (row) => row.company,
      cell: (row) => (
        <span className="flex flex-col items-start py-1">
          <Button
            variant="ghost"
            size="sm"
            className="-mx-2 h-6 px-2 underline-offset-2 hover:underline"
            onClick={() => show(row.id)}
          >
            {row.company}
          </Button>
          <span className="text-xs text-text-muted">{row.contact}</span>
        </span>
      ),
    },
    {
      id: 'status',
      header: 'Status',
      sortValue: (row) => row.status,
      cell: (row) => <StatusBadge status={row.status} />,
    },
    {
      id: 'plan',
      header: 'Plan',
      hideBelow: 'sm',
      sortValue: (row) => plans.indexOf(row.plan),
      cell: (row) => row.plan,
    },
    {
      id: 'seats',
      header: 'Seats',
      align: 'right',
      hideBelow: 'lg',
      sortValue: (row) => row.seats,
      cell: (row) => row.seats,
    },
    {
      id: 'mrr',
      header: 'MRR',
      align: 'right',
      sortValue: (row) => row.mrr,
      cell: (row) => formatMoney(row.mrr),
    },
    {
      id: 'joined',
      header: 'Joined',
      align: 'right',
      hideBelow: 'lg',
      sortValue: (row) => row.joined,
      cell: (row) => formatDate(row.joined),
    },
  ];

  return (
    <>
      <PageHeader
        title="Customers"
        description={`${customers.length} accounts, all of them made up.`}
      />

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search customers"
        filters={filters}
        values={values}
        onValuesChange={setValues}
      />

      <AnimatePresence initial={false}>
        {selected.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          >
            <Card className="flex flex-wrap items-center gap-2 p-2 pl-4">
              <p role="status" className="mr-auto font-medium">
                {selected.size} selected
              </p>
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>
                Clear selection
              </Button>
              <Button size="sm" onClick={sendReminder}>
                <Send aria-hidden="true" className="size-4" />
                Send reminder
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <DataTable
        caption="Customers"
        data={rows}
        columns={columns}
        getRowId={(row) => row.id}
        getRowLabel={(row) => row.company}
        selectable
        selectedIds={selected}
        onSelectedIdsChange={setSelected}
        pageSize={12}
        emptyTitle="No customers match"
        emptyDescription="Change the search or remove a filter."
        emptyAction={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setSearch('');
              setValues({});
            }}
          >
            Clear filters
          </Button>
        }
      />

      <CustomerPanel customer={customers.find((row) => row.id === openId)} onClose={() => show()} />
    </>
  );
}
