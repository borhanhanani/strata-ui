/** The semantic colour tokens and the pairings the system promises to keep accessible. */
export const colorTokenGroups = [
  {
    title: 'Surfaces and text',
    tokens: [
      ['bg', 'Page background'],
      ['bg-subtle', 'Sidebar and table header background'],
      ['surface', 'Cards and inputs'],
      ['surface-raised', 'Menus, dialogs and popovers'],
      ['surface-hover', 'Hovered rows and items'],
      ['border', 'Decorative dividers'],
      ['border-strong', 'Edges of form controls'],
      ['text', 'Primary text'],
      ['text-muted', 'Secondary text'],
      ['inverse-bg', 'Tooltip background'],
      ['inverse-fg', 'Tooltip text'],
      ['skeleton', 'Loading placeholders'],
    ],
  },
  {
    title: 'Accent',
    tokens: [
      ['accent', 'Primary actions and selected controls'],
      ['accent-hover', 'Hovered primary actions'],
      ['accent-fg', 'Text and icons on accent'],
      ['accent-subtle', 'Selected rows and active navigation'],
      ['accent-text', 'Links and accent-coloured text'],
      ['focus-ring', 'Keyboard focus outline'],
    ],
  },
  {
    title: 'Status',
    tokens: [
      ['success', 'Success icons and marks'],
      ['success-subtle', 'Success background'],
      ['success-text', 'Success text'],
      ['warning', 'Warning icons and marks'],
      ['warning-subtle', 'Warning background'],
      ['warning-text', 'Warning text'],
      ['danger', 'Destructive actions and errors'],
      ['danger-hover', 'Hovered destructive actions'],
      ['danger-fg', 'Text on danger'],
      ['danger-subtle', 'Error background'],
      ['danger-text', 'Error text'],
      ['info', 'Information icons and marks'],
      ['info-subtle', 'Information background'],
      ['info-text', 'Information text'],
    ],
  },
  {
    title: 'Charts',
    tokens: [
      ['chart-1', 'First series'],
      ['chart-2', 'Second series'],
      ['chart-3', 'Third series'],
      ['chart-4', 'Fourth series'],
    ],
  },
] as const;

export interface ContrastPair {
  fg: string;
  bg: string;
  /** 4.5 for text, 3 for icons, control edges and focus outlines (WCAG 2.2 AA). */
  min: 4.5 | 3;
}

const text = (fg: string, ...bgs: string[]): ContrastPair[] =>
  bgs.map((bg) => ({ fg, bg, min: 4.5 }));
const nonText = (fg: string, ...bgs: string[]): ContrastPair[] =>
  bgs.map((bg) => ({ fg, bg, min: 3 }));

const surfaces = ['bg', 'bg-subtle', 'surface', 'surface-raised', 'surface-hover'];

export const contrastPairs: ContrastPair[] = [
  ...text('text', ...surfaces, 'accent-subtle'),
  ...text('text-muted', ...surfaces, 'accent-subtle'),
  ...text('accent-fg', 'accent', 'accent-hover'),
  ...text('accent-text', 'bg', 'bg-subtle', 'surface', 'surface-raised', 'accent-subtle'),
  ...text('success-text', 'success-subtle', 'surface'),
  ...text('warning-text', 'warning-subtle', 'surface'),
  ...text('danger-text', 'danger-subtle', 'surface', 'surface-raised'),
  ...text('info-text', 'info-subtle', 'surface'),
  ...text('danger-fg', 'danger', 'danger-hover'),
  ...text('inverse-fg', 'inverse-bg'),
  ...nonText('border-strong', 'bg', 'surface', 'surface-raised'),
  ...nonText('focus-ring', 'bg', 'bg-subtle', 'surface', 'surface-raised'),
  ...nonText('success', 'surface'),
  ...nonText('warning', 'surface'),
  ...nonText('danger', 'surface'),
  ...nonText('info', 'surface'),
  ...nonText('chart-1', 'surface'),
  ...nonText('chart-2', 'surface'),
  ...nonText('chart-3', 'surface'),
  ...nonText('chart-4', 'surface'),
];
