'use client';

import { ChevronDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Button } from './button';
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from './dropdown-menu';
import { Input } from './input';

export interface FilterDefinition {
  id: string;
  label: string;
  options: { value: string; label: string }[];
}

export interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  searchLabel: string;
  filters: FilterDefinition[];
  /** Selected option values, keyed by filter id. */
  values: Record<string, string[]>;
  onValuesChange: (values: Record<string, string[]>) => void;
  className?: string;
}

export function FilterBar({
  search,
  onSearchChange,
  searchLabel,
  filters,
  values,
  onValuesChange,
  className,
}: FilterBarProps) {
  const set = (id: string, value: string, on: boolean) => {
    const current = values[id] ?? [];
    onValuesChange({
      ...values,
      [id]: on ? [...current, value] : current.filter((entry) => entry !== value),
    });
  };

  const chips = filters.flatMap((filter) =>
    (values[filter.id] ?? []).map((value) => ({
      filter,
      value,
      label: filter.options.find((option) => option.value === value)?.label ?? value,
    })),
  );

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-48 flex-1 sm:max-w-xs">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-text-muted"
          />
          <Input
            type="search"
            aria-label={searchLabel}
            placeholder={searchLabel}
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-9"
          />
        </div>
        {filters.map((filter) => (
          <DropdownMenu key={filter.id}>
            <DropdownMenuTrigger asChild>
              <Button variant="secondary" aria-label={`${filter.label} filter`}>
                {filter.label}
                <ChevronDown aria-hidden="true" className="size-4 text-text-muted" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {filter.options.map((option) => (
                <DropdownMenuCheckboxItem
                  key={option.value}
                  checked={(values[filter.id] ?? []).includes(option.value)}
                  onCheckedChange={(on) => set(filter.id, option.value, on)}
                  // Stay open so several options can be picked.
                  onSelect={(event) => event.preventDefault()}
                >
                  {option.label}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ))}
      </div>

      {(chips.length > 0 || search !== '') && (
        <div className="flex flex-wrap items-center gap-2">
          {chips.map(({ filter, value, label }) => (
            <Button
              key={`${filter.id}-${value}`}
              variant="secondary"
              size="sm"
              className="rounded-full"
              onClick={() => set(filter.id, value, false)}
              aria-label={`Remove filter ${filter.label}: ${label}`}
            >
              {filter.label}: {label}
              <X aria-hidden="true" className="size-3.5" />
            </Button>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              onValuesChange({});
              onSearchChange('');
            }}
          >
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
