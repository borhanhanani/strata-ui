import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataTable, type Column } from './data-table';

const rows = [
  { id: 'a', name: 'Beta', seats: 5 },
  { id: 'b', name: 'Alpha', seats: 20 },
  { id: 'c', name: 'Gamma', seats: 1 },
];
type Row = (typeof rows)[number];

const columns: Column<Row>[] = [
  { id: 'name', header: 'Name', cell: (row) => row.name, sortValue: (row) => row.name },
  { id: 'seats', header: 'Seats', cell: (row) => row.seats, sortValue: (row) => row.seats },
];

const names = () =>
  screen
    .getAllByRole('row')
    .slice(1)
    .map((row) => within(row).getAllByRole('cell')[1]!.textContent);

function setup(onSelectedIdsChange = vi.fn()) {
  render(
    <DataTable
      caption="Teams"
      data={rows}
      columns={columns}
      getRowId={(row) => row.id}
      getRowLabel={(row) => row.name}
      selectable
      onSelectedIdsChange={onSelectedIdsChange}
    />,
  );
  return { user: userEvent.setup(), onSelectedIdsChange };
}

describe('DataTable', () => {
  it('cycles a column through ascending, descending and the original order', async () => {
    const { user } = setup();
    const header = screen.getByRole('button', { name: 'Name' });

    await user.click(header);
    expect(names()).toEqual(['Alpha', 'Beta', 'Gamma']);
    expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
      'aria-sort',
      'ascending',
    );

    await user.click(header);
    expect(names()).toEqual(['Gamma', 'Beta', 'Alpha']);

    await user.click(header);
    expect(names()).toEqual(['Beta', 'Alpha', 'Gamma']);
  });

  it('sorts numbers by value, not as text', async () => {
    const { user } = setup();
    await user.click(screen.getByRole('button', { name: 'Seats' }));
    expect(names()).toEqual(['Gamma', 'Beta', 'Alpha']);
  });

  it('selects one row, shows a mixed header, then selects the page', async () => {
    const { user, onSelectedIdsChange } = setup();
    const all = screen.getByRole('checkbox', { name: 'Select all rows on this page' });

    await user.click(screen.getByRole('checkbox', { name: 'Select Beta' }));
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(new Set(['a']));
    expect(all).toHaveAttribute('aria-checked', 'mixed');

    await user.click(all);
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(new Set(['a', 'b', 'c']));
    expect(screen.getByText(/3 selected/)).toBeInTheDocument();
  });
});
