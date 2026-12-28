import * as demo from '../demos/overlays';
import type { ComponentDoc } from './types';

export const overlays: ComponentDoc[] = [
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays',
    summary: 'A focused task or confirmation above the page, centred or as a side panel.',
    preview: demo.DialogPreview,
    variants: [{ title: 'Side panel', Demo: demo.DialogSide }],
    usage: `<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogTitle>Cancel this subscription?</DialogTitle>
    <DialogDescription>Access continues until the period ends.</DialogDescription>
  </DialogContent>
</Dialog>`,
    props: [
      {
        name: 'open / onOpenChange',
        type: 'boolean / (open) => void',
        description: 'Controlled visibility.',
      },
      {
        name: 'DialogContent.side',
        type: "'center' | 'right' | 'left'",
        defaultValue: "'center'",
        description: 'Placement.',
      },
      {
        name: 'DialogContent.hideClose',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Hides the close button.',
      },
    ],
    dos: ['Always give it a DialogTitle.', 'Name the confirm button after the action.'],
    donts: ['Do not stack dialogs.', 'Do not use one for content that deserves its own page.'],
    keyboard: [
      ['Escape', 'Closes'],
      ['Tab / Shift+Tab', 'Cycles inside the dialog'],
    ],
    aria: [
      'Focus is trapped and returns to whatever opened the dialog.',
      'Title and description are linked to the dialog.',
    ],
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    category: 'Overlays',
    summary: 'A list of actions behind a button.',
    preview: demo.DropdownPreview,
    usage: `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onSelect={send}>Send again</DropdownMenuItem>
    <DropdownMenuItem tone="danger">Void invoice</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    props: [
      {
        name: 'DropdownMenuItem.onSelect',
        type: '(event) => void',
        description: 'Runs the action.',
      },
      {
        name: 'DropdownMenuItem.tone',
        type: "'default' | 'danger'",
        defaultValue: "'default'",
        description: 'Marks destructive items.',
      },
      {
        name: 'DropdownMenuContent.align',
        type: "'start' | 'center' | 'end'",
        defaultValue: "'center'",
        description: 'Alignment to the trigger.',
      },
    ],
    dos: ['Put destructive items last, after a separator.'],
    donts: ['Do not use it to choose a form value; use Select.'],
    keyboard: [
      ['Enter / Space / Arrow Down', 'Opens'],
      ['Arrow keys', 'Moves'],
      ['Escape', 'Closes and returns focus'],
    ],
    aria: ['Radix provides menu and menuitem roles.'],
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Overlays',
    summary: 'A brief confirmation that does not interrupt.',
    preview: demo.ToastPreview,
    usage: `// Once, near the root
<ToastProvider><App /></ToastProvider>

// Anywhere below
const { toast } = useToast();
toast({ tone: 'success', title: 'Invoice sent' });`,
    props: [
      { name: 'title', type: 'string', description: 'What happened.' },
      { name: 'description', type: 'string', description: 'Extra detail.' },
      {
        name: 'tone',
        type: "'info' | 'success' | 'danger'",
        defaultValue: "'info'",
        description: 'Icon and meaning.',
      },
    ],
    dos: ['Use for results of actions the user just took.'],
    donts: ['Do not put the only copy of an error here; it disappears.'],
    keyboard: [
      ['F8', 'Moves focus to the notifications'],
      ['Escape', 'Dismisses the focused toast'],
    ],
    aria: ['Announced through a live region; the timer pauses on hover and focus.'],
  },
  {
    slug: 'command-menu',
    name: 'CommandMenu',
    category: 'Navigation',
    summary: 'Search and run anything from the keyboard.',
    preview: demo.CommandMenuPreview,
    usage: `const [open, setOpen] = useState(false);

<CommandMenu
  open={open}
  onOpenChange={setOpen}
  groups={[{ heading: 'Pages', items: [{ id: 'home', label: 'Overview', onSelect: goHome }] }]}
/>`,
    props: [
      {
        name: 'open / onOpenChange',
        type: 'boolean / (open) => void',
        description: 'Controlled visibility.',
      },
      { name: 'groups', type: 'CommandGroup[]', description: 'Headings and their items.' },
      { name: 'placeholder', type: 'string', description: 'Search field hint.' },
    ],
    dos: ['Offer a visible button too; shortcuts are invisible.'],
    donts: ['Do not make it the only way to reach a feature.'],
    keyboard: [
      ['Ctrl+K / Cmd+K', 'Opens or closes'],
      ['Arrow keys', 'Moves through results'],
      ['Enter', 'Runs the item'],
      ['Escape', 'Closes'],
    ],
    aria: ['cmdk provides the combobox and listbox pattern inside a modal dialog.'],
  },
];
