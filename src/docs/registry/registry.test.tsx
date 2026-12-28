import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToastProvider } from '@/ui';
import { registry } from '.';

describe('component registry', () => {
  it('has a unique slug per entry', () => {
    expect(new Set(registry.map((doc) => doc.slug)).size).toBe(registry.length);
  });

  it.each(registry)('renders the examples for $slug', (doc) => {
    for (const Demo of [doc.preview, ...(doc.variants ?? []).map((variant) => variant.Demo)]) {
      const { container, unmount } = render(
        <ToastProvider>
          <Demo />
        </ToastProvider>,
      );
      expect(container).not.toBeEmptyDOMElement();
      unmount();
    }
  });
});
