'use client';

import { BookOpen, Home, LayoutDashboard, LogOut, Settings, SunMoon, Users } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useState, type ReactNode } from 'react';
import {
  AppShell,
  Avatar,
  Badge,
  CommandMenu,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  IconButton,
  useToast,
  type CommandGroup,
} from '@/ui';
import { customers } from '../data/customers';

const nav = [
  { href: '/demo', label: 'Overview', icon: LayoutDashboard },
  { href: '/demo/customers', label: 'Customers', icon: Users },
  { href: '/demo/settings', label: 'Settings', icon: Settings },
];

const user = 'Rowan Vale';

const mark = (
  <span className="inline-flex size-7 items-center justify-center rounded-md bg-accent text-sm font-semibold text-accent-fg">
    L
  </span>
);

export function DemoShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const { toast } = useToast();
  const [searchOpen, setSearchOpen] = useState(false);

  const icon = (Icon: typeof Home) => (
    <Icon aria-hidden="true" className="size-4 text-text-muted" />
  );
  const groups: CommandGroup[] = [
    {
      heading: 'Go to',
      items: [
        ...nav.map((item) => ({
          id: item.href,
          label: item.label,
          icon: icon(item.icon),
          onSelect: () => router.push(item.href),
        })),
        {
          id: 'docs',
          label: 'Strata UI docs',
          icon: icon(BookOpen),
          onSelect: () => router.push('/docs'),
        },
        { id: 'home', label: 'Strata UI home', icon: icon(Home), onSelect: () => router.push('/') },
      ],
    },
    {
      heading: 'Actions',
      items: [
        {
          id: 'theme',
          label: 'Switch between light and dark',
          icon: icon(SunMoon),
          keywords: ['theme', 'appearance'],
          onSelect: () => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'),
        },
      ],
    },
    {
      heading: 'Customers',
      items: customers.map((customer) => ({
        id: customer.id,
        label: customer.company,
        keywords: [customer.contact, customer.email],
        onSelect: () => router.push(`/demo/customers?customer=${customer.id}`),
      })),
    },
  ];

  const userMenu = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <IconButton label={`Account menu for ${user}`}>
          <Avatar name={user} decorative />
        </IconButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>{user} (demo user)</DropdownMenuLabel>
        <DropdownMenuItem onSelect={() => router.push('/demo/settings')}>
          <Settings aria-hidden="true" className="size-4" />
          Settings
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={() => router.push('/docs')}>
          <BookOpen aria-hidden="true" className="size-4" />
          Strata UI docs
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={() =>
            toast({ title: 'This is a demo', description: 'There is no account to sign out of.' })
          }
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  return (
    <>
      <AppShell
        brand={
          <span className="flex items-center gap-2 font-semibold">
            {mark}
            Ledgerly
            <Badge>Demo</Badge>
          </span>
        }
        compactBrand={mark}
        nav={nav}
        currentPath={pathname}
        onSearchClick={() => setSearchOpen(true)}
        actions={userMenu}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-6">{children}</div>
      </AppShell>
      <CommandMenu
        open={searchOpen}
        onOpenChange={setSearchOpen}
        groups={groups}
        placeholder="Search pages, actions and customers…"
      />
    </>
  );
}
