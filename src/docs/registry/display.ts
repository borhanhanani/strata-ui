import * as demo from '../demos/display';
import type { ComponentDoc } from './types';

export const display: ComponentDoc[] = [
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Display',
    summary: 'A short status or category label.',
    preview: demo.BadgePreview,
    usage: `<Badge tone="success">Paid</Badge>`,
    props: [
      {
        name: 'tone',
        type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'",
        defaultValue: "'neutral'",
        description: 'Meaning.',
      },
    ],
    dos: ['Always include a word; colour alone says nothing to many people.'],
    donts: ['Do not make a badge clickable.'],
    keyboard: [],
    aria: ['Plain text; no extra roles needed.'],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Display',
    summary: 'Initials that identify a person or account.',
    preview: demo.AvatarPreview,
    usage: `<Avatar name="Rowan Vale" />
<Avatar name="Rowan Vale" decorative /> {/* name already visible */}`,
    props: [
      {
        name: 'name',
        type: 'string',
        description: 'Used for initials, tone and the accessible name.',
      },
      { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Diameter.' },
      {
        name: 'decorative',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Hides it from screen readers.',
      },
    ],
    dos: ['Mark it decorative when the name sits next to it.'],
    donts: ['Do not rely on the tone to identify someone.'],
    keyboard: [],
    aria: ['role="img" labelled with the name, unless decorative.'],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Display',
    summary: 'Groups related content on a surface.',
    preview: demo.CardPreview,
    usage: `<Card>
  <CardHeader>
    <CardTitle as="h2">Payment method</CardTitle>
    <CardDescription>Used for your next invoice.</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
</Card>`,
    props: [
      {
        name: 'CardTitle.as',
        type: "'h2' | 'h3' | 'h4'",
        defaultValue: "'h3'",
        description: 'Heading level.',
      },
    ],
    dos: ['Choose the heading level to match the page outline.'],
    donts: ['Do not nest cards inside cards.'],
    keyboard: [],
    aria: ['A plain container; the heading gives it structure.'],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    summary: 'Switches between views of the same object.',
    preview: demo.TabsPreview,
    usage: `<Tabs defaultValue="overview">
  <TabsList aria-label="Customer sections">
    <TabsTrigger value="overview">Overview</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">…</TabsContent>
</Tabs>`,
    props: [
      {
        name: 'value / defaultValue / onValueChange',
        type: 'string',
        description: 'Selected tab.',
      },
    ],
    dos: ['Use short, parallel labels.'],
    donts: ['Do not use tabs for steps that must happen in order.'],
    keyboard: [
      ['Tab', 'Focuses the active tab, then the panel'],
      ['Arrow keys', 'Moves between tabs'],
      ['Home / End', 'First or last tab'],
    ],
    aria: ['tablist, tab and tabpanel roles with aria-selected.'],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Display',
    summary: 'Holds the shape of content while it loads.',
    preview: demo.SkeletonPreview,
    usage: `<div role="status" aria-label="Loading">
  <Skeleton className="w-2/3" />
</div>`,
    props: [{ name: 'className', type: 'string', description: 'Set the size and shape.' }],
    dos: ['Match the size of the real content to avoid layout jumps.'],
    donts: ['Do not use it for waits under a few hundred milliseconds.'],
    keyboard: [],
    aria: ['The blocks are hidden; announce loading on the container.'],
  },
  {
    slug: 'stat-card',
    name: 'StatCard',
    category: 'Data',
    summary: 'One headline number with its change.',
    preview: demo.StatCardPreview,
    variants: [{ title: 'Loading', Demo: demo.StatCardLoading }],
    usage: `<StatCard
  label="Churn"
  value="2.1%"
  trend={{ direction: 'up', amount: '0.3 pts', comparison: 'from last month', sentiment: 'bad' }}
/>`,
    props: [
      { name: 'label', type: 'string', description: 'What is measured.' },
      { name: 'value', type: 'ReactNode', description: 'Formatted number.' },
      { name: 'trend', type: 'Trend', description: 'direction, amount, comparison and sentiment.' },
      { name: 'loading', type: 'boolean', defaultValue: 'false', description: 'Shows a skeleton.' },
    ],
    dos: ['Set sentiment separately from direction.'],
    donts: ['Do not show a change without saying what it is compared with.'],
    keyboard: [],
    aria: ['The trend reads as words, for example “Up 4.2% from last month”.'],
  },
  {
    slug: 'app-shell',
    name: 'AppShell, Sidebar and Topbar',
    category: 'Navigation',
    summary: 'The frame of a product screen. The full shell is live in the demo at /demo.',
    preview: demo.SidebarPreview,
    usage: `<AppShell
  brand="Ledgerly"
  compactBrand="L"
  nav={nav}
  currentPath={pathname}
  onSearchClick={openSearch}
  actions={<UserMenu />}
>
  {children}
</AppShell>`,
    props: [
      {
        name: 'brand / compactBrand',
        type: 'ReactNode',
        description: 'Mark for the open and collapsed sidebar.',
      },
      { name: 'nav', type: 'NavItem[]', description: 'href, label and icon.' },
      { name: 'currentPath', type: 'string', description: 'Highlights the current page.' },
      { name: 'onSearchClick', type: '() => void', description: 'Shows the search trigger.' },
      { name: 'actions', type: 'ReactNode', description: 'Right side of the top bar.' },
    ],
    dos: ['Keep the navigation to a handful of items.'],
    donts: ['Do not add page actions to the top bar; put them by the page title.'],
    keyboard: [
      ['Tab', 'The first stop is “Skip to content”'],
      ['Escape', 'Closes the mobile navigation sheet'],
    ],
    aria: ['nav landmark, aria-current on the active link, tooltips when collapsed.'],
  },
];
