'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/ui';

export function CodeBlock({ code }: { code: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
    setTimeout(() => setStatus('idle'), 2000);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-bg-subtle">
      <div className="flex justify-end border-b border-border p-1">
        <Button variant="ghost" size="sm" onClick={copy}>
          {status === 'copied' ? (
            <Check aria-hidden="true" className="size-4" />
          ) : (
            <Copy aria-hidden="true" className="size-4" />
          )}
          <span aria-live="polite">
            {status === 'copied' ? 'Copied' : status === 'failed' ? 'Copy failed' : 'Copy code'}
          </span>
        </Button>
      </div>
      <pre tabIndex={0} className="overflow-x-auto p-4 font-mono text-xs focus-ring">
        <code>{code}</code>
      </pre>
    </div>
  );
}
