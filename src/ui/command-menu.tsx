'use client';

import { Command } from 'cmdk';
import { Search } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { Dialog, DialogContent, DialogTitle } from './dialog';
import { Kbd } from './kbd';

export interface CommandItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Extra words that should also find this item. */
  keywords?: string[];
  onSelect: () => void;
}

export interface CommandGroup {
  heading: string;
  items: CommandItem[];
}

export interface CommandMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: CommandGroup[];
  placeholder?: string;
}

/** A searchable list of actions. Cmd+K or Ctrl+K toggles it from anywhere on the page. */
export function CommandMenu({
  open,
  onOpenChange,
  groups,
  placeholder = 'Type a command or search…',
}: CommandMenuProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideClose
        aria-describedby={undefined}
        className="top-[10dvh] bottom-auto mt-0 max-h-[70dvh] gap-0 overflow-hidden p-0"
      >
        <DialogTitle className="sr-only">Command menu</DialogTitle>
        <Command label="Command menu" loop className="flex min-h-0 flex-col">
          <div className="flex items-center gap-2 border-b border-border px-4">
            <Search aria-hidden="true" className="size-4 text-text-muted" />
            <Command.Input
              placeholder={placeholder}
              className="h-12 flex-1 bg-transparent text-base outline-hidden placeholder:text-text-muted"
            />
            <Kbd>Esc</Kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-text-muted">
              No results. Try a different word.
            </Command.Empty>
            {groups.map((group) => (
              <Command.Group
                key={group.heading}
                heading={group.heading}
                className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-text-muted"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={`${item.label} ${item.id}`}
                    keywords={item.keywords}
                    onSelect={() => {
                      onOpenChange(false);
                      item.onSelect();
                    }}
                    className="flex min-h-10 cursor-pointer items-center gap-3 rounded-md px-2 data-[selected=true]:bg-surface-hover"
                  >
                    {item.icon}
                    {item.label}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
