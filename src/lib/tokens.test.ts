import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { colorTokenGroups, contrastPairs } from './color-tokens';
import { contrastRatio } from './contrast';
import { parseTokens } from './parse-tokens';

const themes = parseTokens(readFileSync('src/styles/tokens.css', 'utf8'));

describe.each(['light', 'dark'] as const)('%s theme', (theme) => {
  const tokens = themes[theme];

  it('defines every semantic colour', () => {
    for (const [name] of colorTokenGroups.flatMap((group) => [...group.tokens])) {
      expect(tokens[name], name).toMatch(/^#[0-9a-f]{6}$/);
    }
  });

  it.each(contrastPairs)('$fg on $bg reaches $min:1', ({ fg, bg, min }) => {
    expect(contrastRatio(tokens[fg]!, tokens[bg]!)).toBeGreaterThanOrEqual(min);
  });
});
