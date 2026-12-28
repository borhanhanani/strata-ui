export type ThemeName = 'light' | 'dark';
export type TokenMap = Record<string, string>;

/** Reads every `--name: value;` inside blocks whose selector matches exactly. */
function declarations(css: string, selector: string): TokenMap {
  const out: TokenMap = {};
  const blocks = css.matchAll(/(^|\n)([^\s@{}][^{}]*?)\s*\{([^{}]*)\}/g);
  for (const [, , name, body] of blocks) {
    if (name?.trim() !== selector) continue;
    for (const [, key, value] of body!.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
      out[key!] = value!.trim();
    }
  }
  return out;
}

/** Resolves tokens.css into a flat name -> value map for each theme. */
export function parseTokens(source: string): Record<ThemeName, TokenMap> {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const root = declarations(css, ':root');
  const dark = { ...root, ...declarations(css, '.dark') };

  const resolve = (map: TokenMap): TokenMap =>
    Object.fromEntries(
      Object.entries(map).map(([key, value]) => {
        const ref = /^var\(--([\w-]+)\)$/.exec(value);
        return [key, ref ? (map[ref[1]!] ?? value) : value];
      }),
    );

  return { light: resolve(root), dark: resolve(dark) };
}
