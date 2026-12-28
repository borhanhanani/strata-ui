import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { CommandMenu } from './command-menu';

function Harness({ onSelect }: { onSelect: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <CommandMenu
      open={open}
      onOpenChange={setOpen}
      groups={[
        {
          heading: 'Pages',
          items: [
            { id: 'o', label: 'Overview', onSelect: () => {} },
            { id: 's', label: 'Settings', onSelect },
          ],
        },
      ]}
    />
  );
}

describe('CommandMenu', () => {
  it.each(['{Control>}k{/Control}', '{Meta>}k{/Meta}'])('opens with %s', async (shortcut) => {
    const user = userEvent.setup();
    render(<Harness onSelect={() => {}} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.keyboard(shortcut);
    expect(screen.getByRole('dialog', { name: 'Command menu' })).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveFocus();
  });

  it('filters, runs the highlighted item with Enter and closes', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Harness onSelect={onSelect} />);

    await user.keyboard('{Control>}k{/Control}');
    await user.keyboard('sett{Enter}');

    expect(onSelect).toHaveBeenCalledOnce();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
