'use client';

import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, ChevronsUpDown, Inbox } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { nextSort, sortRows, type SortState } from './data-table-sort';
import { Skeleton } from './skeleton';

export interface Column<T> {
  id: string;
  header: string;
  cell: (row: T) => ReactNode;
  /** Provide to make the column sortable. */
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'right';
  /** Drop less important columns on narrow screens. */
  hideBelow?: 'sm' | 'md' | 'lg';
}

export interface DataTableProps<T> {
  /** Read by screen readers as the table's name. */
  caption: string;
  data: readonly T[];
  columns: Column<T>[];
  getRowId: (row: T) => string;
  /** Names a row for its selection checkbox. */
  getRowLabel?: (row: T) => string;
  selectable?: boolean;
  selectedIds?: ReadonlySet<string>;
  onSelectedIdsChange?: (ids: Set<string>) => void;
  pageSize?: number;
  loading?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  className?: string;
}

const hidden = {
  sm: 'hidden sm:table-cell',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
};
const headCell = 'sticky top-0 z-10 h-10 border-b border-border bg-bg-subtle px-3 font-medium';

export function DataTable<T>({
  caption,
  data,
  columns,
  getRowId,
  getRowLabel = getRowId,
  selectable = false,
  selectedIds,
  onSelectedIdsChange,
  pageSize = 10,
  loading = false,
  emptyTitle = 'Nothing here yet',
  emptyDescription,
  emptyAction,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = useState<SortState | null>(null);
  const [page, setPage] = useState(0);
  const [ownSelection, setOwnSelection] = useState<Set<string>>(new Set());
  const [seenLength, setSeenLength] = useState(data.length);

  // A filter changed the result set: go back to the first page.
  if (seenLength !== data.length) {
    setSeenLength(data.length);
    setPage(0);
  }

  const selected = selectedIds ?? ownSelection;
  const select = (ids: Set<string>) => {
    setOwnSelection(ids);
    onSelectedIdsChange?.(ids);
  };

  const sortValue = columns.find((column) => column.id === sort?.columnId)?.sortValue;
  const sorted = sort && sortValue ? sortRows(data, sortValue, sort.direction) : data;
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, pageCount - 1);
  const rows = sorted.slice(current * pageSize, (current + 1) * pageSize);

  const pageIds = rows.map(getRowId);
  const picked = pageIds.filter((id) => selected.has(id)).length;
  const headerState = picked === 0 ? false : picked === pageIds.length ? true : 'indeterminate';

  const toggle = (ids: string[], on: boolean) => {
    const next = new Set(selected);
    for (const id of ids) {
      if (on) next.add(id);
      else next.delete(id);
    }
    select(next);
  };

  const columnCount = columns.length + (selectable ? 1 : 0);

  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-surface', className)}>
      {/* Focusable so keyboard users can scroll a table that overflows. */}
      <div
        role="region"
        aria-label={caption}
        aria-busy={loading || undefined}
        tabIndex={0}
        className="max-h-[32rem] overflow-auto focus-ring focus-visible:-outline-offset-2"
      >
        <table className="w-full border-separate border-spacing-0 text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className={cn(headCell, 'w-10')}>
                  <Checkbox
                    aria-label="Select all rows on this page"
                    checked={headerState}
                    disabled={loading || rows.length === 0}
                    onCheckedChange={(checked) => toggle(pageIds, checked === true)}
                  />
                </th>
              )}
              {columns.map((column) => {
                const active = sort?.columnId === column.id ? sort.direction : null;
                const Icon =
                  active === 'asc' ? ArrowUp : active === 'desc' ? ArrowDown : ChevronsUpDown;
                return (
                  <th
                    key={column.id}
                    scope="col"
                    aria-sort={active ? (active === 'asc' ? 'ascending' : 'descending') : undefined}
                    className={cn(
                      headCell,
                      column.align === 'right' && 'text-right',
                      column.hideBelow && hidden[column.hideBelow],
                    )}
                  >
                    {column.sortValue ? (
                      <button
                        type="button"
                        onClick={() => {
                          setSort(nextSort(sort, column.id));
                          setPage(0);
                        }}
                        className={cn(
                          '-mx-1 inline-flex h-8 items-center gap-1 rounded-sm px-1 focus-ring pointer-coarse:h-11',
                          column.align === 'right' && 'flex-row-reverse',
                        )}
                      >
                        {column.header}
                        <Icon
                          aria-hidden="true"
                          className={cn('size-3.5', !active && 'text-text-muted')}
                        />
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading &&
              Array.from({ length: Math.min(pageSize, 6) }, (_, index) => (
                <tr key={index}>
                  {Array.from({ length: columnCount }, (_, cell) => (
                    <td
                      key={cell}
                      className={cn(
                        'h-12 border-b border-border px-3',
                        columns[cell - (selectable ? 1 : 0)]?.hideBelow &&
                          hidden[columns[cell - (selectable ? 1 : 0)]!.hideBelow!],
                      )}
                    >
                      <Skeleton />
                    </td>
                  ))}
                </tr>
              ))}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={columnCount} className="px-3 py-12 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Inbox aria-hidden="true" className="size-6 text-text-muted" />
                    <p className="font-medium">{emptyTitle}</p>
                    {emptyDescription && <p className="text-text-muted">{emptyDescription}</p>}
                    {emptyAction}
                  </div>
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((row) => {
                const id = getRowId(row);
                const isSelected = selected.has(id);
                return (
                  <tr
                    key={id}
                    data-selected={isSelected || undefined}
                    className="hover:bg-surface-hover data-[selected]:bg-accent-subtle"
                  >
                    {selectable && (
                      <td className="h-12 border-b border-border px-3">
                        <Checkbox
                          aria-label={`Select ${getRowLabel(row)}`}
                          checked={isSelected}
                          onCheckedChange={(checked) => toggle([id], checked === true)}
                        />
                      </td>
                    )}
                    {columns.map((column) => (
                      <td
                        key={column.id}
                        className={cn(
                          'h-12 border-b border-border px-3',
                          column.align === 'right' && 'text-right tabular-nums',
                          column.hideBelow && hidden[column.hideBelow],
                        )}
                      >
                        {column.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2">
        <p aria-live="polite" className="text-text-muted">
          {loading
            ? 'Loading…'
            : sorted.length === 0
              ? '0 results'
              : `${current * pageSize + 1}–${current * pageSize + rows.length} of ${sorted.length}`}
          {selected.size > 0 && ` · ${selected.size} selected`}
        </p>
        <div className="flex items-center gap-2">
          {selectable && picked > 0 && selected.size < sorted.length && (
            <Button variant="ghost" size="sm" onClick={() => select(new Set(sorted.map(getRowId)))}>
              Select all {sorted.length}
            </Button>
          )}
          <Button
            variant="secondary"
            size="sm"
            disabled={loading || current === 0}
            onClick={() => setPage(current - 1)}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
            Previous
          </Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={loading || current >= pageCount - 1}
            onClick={() => setPage(current + 1)}
          >
            Next
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
