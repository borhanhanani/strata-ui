'use client';

import {
  Avatar,
  Badge,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/ui';
import { invoicesFor } from '../data/activity';
import type { Customer } from '../data/customers';
import { formatDate, formatMoney } from './format';
import { StatusBadge } from './status-badge';

export function CustomerPanel({ customer, onClose }: { customer?: Customer; onClose: () => void }) {
  const invoices = customer ? invoicesFor(customer.id) : [];
  const facts = customer
    ? [
        ['Contact', customer.contact],
        ['Email', customer.email],
        ['Plan', customer.plan],
        ['Seats', customer.seats],
        ['Monthly revenue', formatMoney(customer.mrr)],
        ['Customer since', formatDate(customer.joined)],
      ]
    : [];

  return (
    <Dialog open={Boolean(customer)} onOpenChange={(open) => !open && onClose()}>
      {customer && (
        <DialogContent side="right">
          <div className="flex items-center gap-3">
            <Avatar name={customer.company} size="lg" decorative />
            <div className="flex min-w-0 flex-col items-start gap-1">
              <DialogTitle>{customer.company}</DialogTitle>
              <StatusBadge status={customer.status} />
            </div>
          </div>
          <DialogDescription>Account details and billing history.</DialogDescription>

          <Tabs key={customer.id} defaultValue="details">
            <TabsList aria-label="Customer sections">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="invoices">Invoices</TabsTrigger>
              <TabsTrigger value="usage">Usage</TabsTrigger>
            </TabsList>

            <TabsContent value="details">
              <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3">
                {facts.map(([term, value]) => (
                  <div key={term} className="col-span-2 grid grid-cols-subgrid">
                    <dt className="text-text-muted">{term}</dt>
                    <dd className="break-words">{value}</dd>
                  </div>
                ))}
              </dl>
            </TabsContent>

            <TabsContent value="invoices">
              {invoices.length === 0 ? (
                <p className="text-text-muted">No invoices for this account yet.</p>
              ) : (
                <ul className="flex flex-col divide-y divide-border">
                  {invoices.map((invoice) => (
                    <li key={invoice.id} className="flex items-center gap-3 py-3">
                      <span className="flex flex-1 flex-col">
                        <span className="font-mono text-xs">{invoice.id}</span>
                        <span className="text-text-muted">{invoice.period}</span>
                      </span>
                      <Badge tone={invoice.status === 'Paid' ? 'success' : 'warning'}>
                        {invoice.status}
                      </Badge>
                      <span className="tabular-nums">{formatMoney(invoice.amount)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </TabsContent>

            <TabsContent value="usage">
              <p>
                {customer.seats} seats on the {customer.plan} plan.
              </p>
            </TabsContent>
          </Tabs>
        </DialogContent>
      )}
    </Dialog>
  );
}
