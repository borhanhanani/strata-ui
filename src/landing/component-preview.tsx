'use client';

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
  Field,
  Input,
  Label,
  StatCard,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from '@/ui';

const invoices = [
  ['Quillfern Labs', 'Paid', 'success'],
  ['Brisklark Studio', 'Past due', 'warning'],
  ['Ombragrid Apps', 'Trial', 'info'],
] as const;

export function ComponentPreview() {
  const { toast } = useToast();
  return (
    <div className="grid items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="flex flex-col gap-4">
        <StatCard
          label="Monthly revenue"
          value="$57,828"
          trend={{
            direction: 'up',
            amount: '1.6%',
            comparison: 'from last month',
            sentiment: 'good',
          }}
        />
        <Card>
          <CardContent className="pt-4 sm:pt-5">
            <Tabs defaultValue="recent">
              <TabsList aria-label="Invoice views">
                <TabsTrigger value="recent">Recent</TabsTrigger>
                <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
              </TabsList>
              <TabsContent value="recent">
                <ul className="flex flex-col gap-3">
                  {invoices.map(([name, status, tone]) => (
                    <li key={name} className="flex items-center gap-2">
                      <Avatar name={name} size="sm" decorative />
                      <span className="min-w-0 flex-1 truncate">{name}</span>
                      <Badge tone={tone}>{status}</Badge>
                    </li>
                  ))}
                </ul>
              </TabsContent>
              <TabsContent value="scheduled">
                <p className="text-text-muted">Nothing scheduled.</p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle as="h3">New invoice</CardTitle>
          <CardDescription>Try the fields and the button.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Field label="Customer">
            <Input defaultValue="Quillfern Labs" />
          </Field>
          <Field label="Amount" hint="In US dollars." error="Enter an amount above zero.">
            <Input inputMode="decimal" defaultValue="0" />
          </Field>
          <div className="flex items-center justify-between gap-3">
            <Label htmlFor="landing-auto">Charge automatically</Label>
            <Switch id="landing-auto" defaultChecked />
          </div>
        </CardContent>
        <CardFooter className="justify-end">
          <Button variant="secondary">Cancel</Button>
          <Button onClick={() => toast({ tone: 'success', title: 'Example invoice sent' })}>
            Send invoice
          </Button>
        </CardFooter>
      </Card>

      <Card className="md:col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle as="h3">Buttons and badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Delete</Button>
            <Button loading>Saving</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Draft</Badge>
            <Badge tone="accent">Scale</Badge>
            <Badge tone="success">Paid</Badge>
            <Badge tone="warning">Past due</Badge>
            <Badge tone="danger">Failed</Badge>
            <Badge tone="info">Trial</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
