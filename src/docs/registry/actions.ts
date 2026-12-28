import * as demo from '../demos/actions';
import type { ComponentDoc } from './types';

export const actions: ComponentDoc[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions',
    summary: 'Starts an action. One primary button per view; everything else is quieter.',
    preview: demo.ButtonPreview,
    variants: [
      { title: 'Variants', Demo: demo.ButtonAllVariants },
      { title: 'Sizes', Demo: demo.ButtonSizes },
      { title: 'Loading and disabled', Demo: demo.ButtonStates },
    ],
    usage: `import { Button } from '@/ui';

<Button onClick={save} loading={saving}>Save changes</Button>
<Button variant="secondary">Cancel</Button>`,
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'ghost' | 'danger'",
        defaultValue: "'primary'",
        description: 'Visual weight.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Height. Touch screens get at least 44px.',
      },
      {
        name: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows a spinner and ignores presses.',
      },
      {
        name: 'type',
        type: "'button' | 'submit' | 'reset'",
        defaultValue: "'button'",
        description: 'Set submit inside forms.',
      },
    ],
    dos: [
      'Label it with a verb and object: “Send invoice”.',
      'Use danger only for destructive actions.',
    ],
    donts: [
      'Do not put two primary buttons side by side.',
      'Do not use a button to navigate; style a link with buttonVariants.',
    ],
    keyboard: [['Enter / Space', 'Activates the button']],
    aria: ['Loading sets aria-busy and aria-disabled, so focus is not lost mid-action.'],
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'Actions',
    summary: 'A square button that shows only an icon.',
    preview: demo.IconButtonPreview,
    usage: `import { IconButton } from '@/ui';

<IconButton label="Notifications">
  <Bell aria-hidden="true" className="size-4" />
</IconButton>`,
    props: [
      { name: 'label', type: 'string', description: 'Required accessible name.' },
      {
        name: 'variant',
        type: 'Button variants',
        defaultValue: "'ghost'",
        description: 'Visual weight.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Square size.',
      },
    ],
    dos: [
      'Use for actions whose icon is widely understood.',
      'Pair with a Tooltip if the icon could be unclear.',
    ],
    donts: ['Do not use an icon alone for an unusual or risky action.'],
    keyboard: [['Enter / Space', 'Activates the button']],
    aria: ['label becomes aria-label. Mark the icon aria-hidden.'],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays',
    summary: 'A short hint shown on hover and keyboard focus.',
    preview: demo.TooltipPreview,
    variants: [{ title: 'Sides', Demo: demo.TooltipSides }],
    usage: `import { Button, Tooltip } from '@/ui';

<Tooltip content="Copies the invoice link">
  <Button variant="secondary">Share</Button>
</Tooltip>`,
    props: [
      { name: 'content', type: 'ReactNode', description: 'The hint.' },
      { name: 'children', type: 'ReactElement', description: 'A single focusable element.' },
      {
        name: 'side',
        type: "'top' | 'right' | 'bottom' | 'left'",
        defaultValue: "'top'",
        description: 'Preferred side.',
      },
    ],
    dos: ['Keep it to one short line.'],
    donts: [
      'Do not hide required information in it: touch users never see hover.',
      'Do not put buttons or links inside.',
    ],
    keyboard: [
      ['Tab', 'Focusing the trigger shows the tooltip'],
      ['Escape', 'Hides it'],
    ],
    aria: ['The trigger is linked to the content with aria-describedby while open.'],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: 'Display',
    summary: 'Marks a keyboard key in running text or menus.',
    preview: demo.KbdPreview,
    usage: `import { Kbd } from '@/ui';

<Kbd>Ctrl</Kbd> <Kbd>K</Kbd>`,
    props: [{ name: 'children', type: 'ReactNode', description: 'The key name.' }],
    dos: ['Use one Kbd per key.'],
    donts: ['Do not use it as a badge or label.'],
    keyboard: [],
    aria: ['Renders the semantic kbd element.'],
  },
];
