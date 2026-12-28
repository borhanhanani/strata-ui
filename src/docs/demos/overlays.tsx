'use client';

import { FileText, Home, Users } from 'lucide-react';
import { useState } from 'react';
import {
  Button,
  CommandMenu,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Kbd,
  useToast,
} from '@/ui';

export const DialogPreview = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="secondary">Cancel subscription</Button>
    </DialogTrigger>
    <DialogContent>
      <DialogTitle>Cancel this subscription?</DialogTitle>
      <DialogDescription>Access continues until the end of the paid period.</DialogDescription>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="secondary">Keep it</Button>
        </DialogClose>
        <DialogClose asChild>
          <Button variant="danger">Cancel subscription</Button>
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export const DialogSide = () => (
  <Dialog>
    <DialogTrigger asChild>
      <Button variant="secondary">Open side panel</Button>
    </DialogTrigger>
    <DialogContent side="right">
      <DialogTitle>Invoice details</DialogTitle>
      <DialogDescription>Side panels keep the list in view on wide screens.</DialogDescription>
    </DialogContent>
  </Dialog>
);

export const DropdownPreview = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="secondary">Actions</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuLabel>Invoice</DropdownMenuLabel>
      <DropdownMenuItem>Send again</DropdownMenuItem>
      <DropdownMenuItem>Download PDF</DropdownMenuItem>
      <DropdownMenuSeparator />
      <DropdownMenuItem tone="danger">Void invoice</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

export function ToastPreview() {
  const { toast } = useToast();
  return (
    <>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: 'success', title: 'Invoice sent', description: 'INV-1042' })}
      >
        Success toast
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ tone: 'danger', title: 'Card declined', description: 'Try again.' })}
      >
        Error toast
      </Button>
    </>
  );
}

export function CommandMenuPreview() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const item = (id: string, label: string, Icon: typeof Home) => ({
    id,
    label,
    icon: <Icon aria-hidden="true" className="size-4 text-text-muted" />,
    onSelect: () => toast({ title: `Chose “${label}”` }),
  });
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Open command menu
        <Kbd>Ctrl</Kbd>
        <Kbd>K</Kbd>
      </Button>
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        groups={[
          {
            heading: 'Pages',
            items: [item('home', 'Overview', Home), item('users', 'Customers', Users)],
          },
          { heading: 'Actions', items: [item('invoice', 'New invoice', FileText)] },
        ]}
      />
    </>
  );
}
