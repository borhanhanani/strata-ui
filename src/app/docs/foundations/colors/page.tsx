import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { DocPage, DocSection, RefTable } from '@/docs/components/doc-page';
import { colorTokenGroups, contrastPairs } from '@/lib/color-tokens';
import { contrastRatio } from '@/lib/contrast';
import { parseTokens } from '@/lib/parse-tokens';
import { Badge } from '@/ui';

export const metadata: Metadata = { title: 'Colors' };

const slug = (title: string) => title.toLowerCase().replace(/\s+/g, '-');

export default function ColorsPage() {
  // Read at build time, so this page can never drift from the real tokens.
  const themes = parseTokens(
    readFileSync(path.join(process.cwd(), 'src/styles/tokens.css'), 'utf8'),
  );

  const swatch = (hex: string) => (
    <span className="flex items-center gap-2">
      {/* The one place a literal value is shown: the swatch has to ignore the current theme. */}
      <span
        className="size-8 shrink-0 rounded-md border border-border"
        style={{ background: hex }}
      />
      <code className="font-mono text-xs">{hex}</code>
    </span>
  );

  const ratio = (theme: 'light' | 'dark', fg: string, bg: string, min: number) => {
    const value = contrastRatio(themes[theme][fg]!, themes[theme][bg]!);
    return (
      <span className="flex items-center gap-2 whitespace-nowrap">
        <span
          aria-hidden="true"
          className="rounded-sm border border-border px-2 py-1 font-semibold"
          style={{ color: themes[theme][fg], background: themes[theme][bg] }}
        >
          Aa
        </span>
        <span className="tabular-nums">{value.toFixed(2)}:1</span>
        <Badge tone={value >= min ? 'success' : 'danger'}>{value >= min ? 'Pass' : 'Fail'}</Badge>
      </span>
    );
  };

  return (
    <DocPage
      title="Colors"
      intro="A cool graphite ramp, one deep teal accent and four status hues. Components use only the semantic names below."
      toc={[
        ...colorTokenGroups.map((group) => ({ id: slug(group.title), title: group.title })),
        { id: 'contrast', title: 'Contrast' },
      ]}
    >
      {colorTokenGroups.map((group) => (
        <DocSection key={group.title} id={slug(group.title)} title={group.title}>
          <RefTable
            label={group.title}
            head={['Token', 'Light', 'Dark']}
            rows={group.tokens.map(([name, use]) => [
              <span key="n" className="flex flex-col">
                <code className="font-mono text-xs font-medium">--{name}</code>
                <span className="text-xs text-text-muted">{use}</span>
              </span>,
              swatch(themes.light[name]!),
              swatch(themes.dark[name]!),
            ])}
          />
        </DocSection>
      ))}
      <DocSection id="contrast" title="Contrast">
        <p>
          Text needs 4.5:1. Icons, control edges, focus outlines and chart marks need 3:1 (WCAG 2.2
          AA). A unit test checks every row in both themes.
        </p>
        <RefTable
          label="Contrast ratios"
          head={['Pair', 'Needs', 'Light', 'Dark']}
          rows={contrastPairs.map(({ fg, bg, min }) => [
            <code key="p" className="font-mono text-xs">
              {fg} on {bg}
            </code>,
            `${min}:1`,
            ratio('light', fg, bg, min),
            ratio('dark', fg, bg, min),
          ])}
        />
      </DocSection>
    </DocPage>
  );
}
