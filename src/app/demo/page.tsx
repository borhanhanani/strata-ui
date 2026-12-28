import type { Metadata } from 'next';
import { Overview } from '@/demo/components/overview';

export const metadata: Metadata = { title: 'Ledgerly demo' };

export default function DemoOverviewPage() {
  return <Overview />;
}
