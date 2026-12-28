'use client';

import { CreditCard, Home, Users } from 'lucide-react';
import { useState } from 'react';
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  SidebarNav,
  Skeleton,
  StatCard,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/ui';

export const BadgePreview = () => (
  <>
    <Badge>Draft</Badge>
    <Badge tone="accent">Pro</Badge>
    <Badge tone="success">Paid</Badge>
    <Badge tone="warning">Past due</Badge>
    <Badge tone="danger">Failed</Badge>
    <Badge tone="info">Trial</Badge>
  </>
);

export const AvatarPreview = () => (
  <>
    <Avatar name="Avery Quill" size="sm" />
    <Avatar name="Rowan Vale" />
    <Avatar name="Sol Marlowe" size="lg" />
  </>
);

export const CardPreview = () => (
  <Card className="w-full max-w-sm">
    <CardHeader>
      <CardTitle>Payment method</CardTitle>
      <CardDescription>Used for your next invoice.</CardDescription>
    </CardHeader>
    <CardContent>Test card ending 0000</CardContent>
    <CardFooter>
      <Button variant="secondary" size="sm">
        Replace
      </Button>
    </CardFooter>
  </Card>
);

export const TabsPreview = () => (
  <Tabs defaultValue="overview" className="w-full max-w-sm">
    <TabsList aria-label="Customer sections">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="invoices">Invoices</TabsTrigger>
      <TabsTrigger value="notes">Notes</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">Plan, seats and renewal date.</TabsContent>
    <TabsContent value="invoices">Past invoices.</TabsContent>
    <TabsContent value="notes">Internal notes.</TabsContent>
  </Tabs>
);

export const SkeletonPreview = () => (
  <div role="status" aria-label="Loading" className="flex w-full max-w-xs items-center gap-3">
    <Skeleton className="size-8 rounded-full" />
    <div className="flex flex-1 flex-col gap-2">
      <Skeleton />
      <Skeleton className="w-2/3" />
    </div>
  </div>
);

export const StatCardPreview = () => (
  <div className="grid w-full gap-3 sm:grid-cols-2">
    <StatCard
      label="Monthly revenue"
      value="$48,200"
      trend={{ direction: 'up', amount: '4.2%', comparison: 'from last month', sentiment: 'good' }}
    />
    <StatCard
      label="Churn"
      value="2.1%"
      trend={{
        direction: 'up',
        amount: '0.3 pts',
        comparison: 'from last month',
        sentiment: 'bad',
      }}
    />
  </div>
);

export const StatCardLoading = () => <StatCard className="w-48" label="Seats" value="" loading />;

const nav = [
  { href: '#overview', label: 'Overview', icon: Home },
  { href: '#customers', label: 'Customers', icon: Users },
  { href: '#billing', label: 'Billing', icon: CreditCard },
];

export function SidebarPreview() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className="flex items-start gap-4">
      <div className={collapsed ? 'w-12' : 'w-48'}>
        <SidebarNav items={nav} currentPath="#overview" collapsed={collapsed} />
      </div>
      <Button variant="secondary" size="sm" onClick={() => setCollapsed(!collapsed)}>
        {collapsed ? 'Expand' : 'Collapse'}
      </Button>
    </div>
  );
}
