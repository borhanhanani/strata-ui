import type { Metadata } from 'next';
import { Suspense } from 'react';
import { CustomersView } from '@/demo/components/customers-view';
import { Skeleton } from '@/ui';

export const metadata: Metadata = { title: 'Customers · Ledgerly demo' };

export default function DemoCustomersPage() {
  // useSearchParams needs a Suspense boundary for this page to be prerendered.
  return (
    <Suspense
      fallback={
        <div role="status" aria-label="Loading customers">
          <Skeleton className="h-96" />
        </div>
      }
    >
      <CustomersView />
    </Suspense>
  );
}
