import * as demo from '../demos/forms';
import type { ComponentDoc } from './types';

export const forms: ComponentDoc[] = [
  {
    slug: 'field',
    name: 'Field and Label',
    category: 'Forms',
    summary: 'Wraps a control with its label, hint and error, and wires up the ARIA for you.',
    preview: demo.FieldPreview,
    usage: `import { Field, Input } from '@/ui';

<Field label="Workspace name" hint="At least 3 characters." error={error} required>
  <Input value={name} onChange={onChange} />
</Field>`,
    props: [
      { name: 'label', type: 'ReactNode', description: 'Always visible label.' },
      { name: 'hint', type: 'ReactNode', description: 'Helper text under the control.' },
      {
        name: 'error',
        type: 'ReactNode',
        description: 'Marks the control invalid and describes why.',
      },
      {
        name: 'required',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds “(required)” and the required attribute.',
      },
    ],
    dos: [
      'Say how to fix the problem in the error text.',
      'Validate on submit, then update as the user types.',
    ],
    donts: [
      'Do not use a placeholder as the label.',
      'Do not show errors before the user has had a chance to type.',
    ],
    keyboard: [['Tab', 'Moves between controls']],
    aria: [
      'The control gets aria-describedby pointing to the error and the hint.',
      'aria-invalid is set while there is an error.',
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Forms',
    summary: 'A single line of text.',
    preview: demo.InputPreview,
    variants: [{ title: 'Disabled and invalid', Demo: demo.InputStates }],
    usage: `<Field label="Company name">
  <Input autoComplete="organization" />
</Field>`,
    props: [
      {
        name: '...input attributes',
        type: 'InputHTMLAttributes',
        description: 'Everything a native input accepts.',
      },
    ],
    dos: ['Set type and autoComplete so phones show the right keyboard.'],
    donts: ['Do not use it without a visible label or aria-label.'],
    keyboard: [['Tab', 'Focuses the input']],
    aria: ['Picks up id and ARIA attributes from a surrounding Field.'],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Forms',
    summary: 'Several lines of free text.',
    preview: demo.TextareaPreview,
    usage: `<Field label="Invoice footer">
  <Textarea maxLength={200} />
</Field>`,
    props: [
      { name: 'rows', type: 'number', defaultValue: '4', description: 'Initial height.' },
      {
        name: '...textarea attributes',
        type: 'TextareaHTMLAttributes',
        description: 'Everything native.',
      },
    ],
    dos: ['State any length limit in the hint.'],
    donts: ['Do not use it for short values such as names.'],
    keyboard: [['Enter', 'Adds a new line']],
    aria: ['Same Field wiring as Input.'],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Forms',
    summary: 'Picks one value from a short list.',
    preview: demo.SelectPreview,
    usage: `<Field label="Currency">
  <Select value={currency} onValueChange={setCurrency}>
    <SelectTrigger><SelectValue placeholder="Choose" /></SelectTrigger>
    <SelectContent>
      <SelectItem value="usd">US dollar</SelectItem>
    </SelectContent>
  </Select>
</Field>`,
    props: [
      {
        name: 'value / onValueChange',
        type: 'string / (value) => void',
        description: 'Controlled selection.',
      },
      { name: 'defaultValue', type: 'string', description: 'Uncontrolled initial value.' },
      { name: 'disabled', type: 'boolean', description: 'Blocks interaction.' },
    ],
    dos: ['Use for four to about fifteen options.'],
    donts: ['Do not use it for two or three options; use a RadioGroup.'],
    keyboard: [
      ['Enter / Space / Arrow keys', 'Opens the list'],
      ['Arrow keys', 'Moves between options'],
      ['Type a letter', 'Jumps to a match'],
      ['Escape', 'Closes'],
    ],
    aria: ['Radix provides the combobox and listbox roles.'],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Forms',
    summary: 'Turns one option on or off; supports a mixed state.',
    preview: demo.CheckboxPreview,
    variants: [{ title: 'States', Demo: demo.CheckboxStates }],
    usage: `<Checkbox id="weekly" checked={weekly} onCheckedChange={setWeekly} />
<Label htmlFor="weekly">Email me a weekly summary</Label>`,
    props: [
      { name: 'checked', type: "boolean | 'indeterminate'", description: 'Controlled state.' },
      { name: 'onCheckedChange', type: '(checked) => void', description: 'Change handler.' },
    ],
    dos: ['Phrase the label so that ticked means yes.'],
    donts: ['Do not use it for an action that takes effect immediately; use a Switch.'],
    keyboard: [['Space', 'Toggles']],
    aria: ['role="checkbox" with aria-checked true, false or mixed.'],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Forms',
    summary: 'An immediate on or off setting.',
    preview: demo.SwitchPreview,
    usage: `<Switch id="reminders" checked={on} onCheckedChange={setOn} />
<Label htmlFor="reminders">Send payment reminders</Label>`,
    props: [
      { name: 'checked', type: 'boolean', description: 'Controlled state.' },
      { name: 'onCheckedChange', type: '(checked) => void', description: 'Change handler.' },
    ],
    dos: ['Label the setting, not the state.'],
    donts: ['Do not change the label when it toggles.'],
    keyboard: [['Space / Enter', 'Toggles']],
    aria: ['role="switch" with aria-checked.'],
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    category: 'Forms',
    summary: 'Picks exactly one of a few visible options.',
    preview: demo.RadioPreview,
    usage: `<Field label="Billing cycle">
  <RadioGroup value={cycle} onValueChange={setCycle}>
    <RadioGroupItem value="monthly" label="Monthly" />
    <RadioGroupItem value="yearly" label="Yearly" />
  </RadioGroup>
</Field>`,
    props: [
      {
        name: 'value / onValueChange',
        type: 'string / (value) => void',
        description: 'Controlled selection.',
      },
      { name: 'RadioGroupItem.label', type: 'ReactNode', description: 'Visible label.' },
      { name: 'RadioGroupItem.description', type: 'ReactNode', description: 'Extra explanation.' },
    ],
    dos: ['Pre-select the most common choice.'],
    donts: ['Do not use it for more than about five options.'],
    keyboard: [
      ['Tab', 'Enters the group'],
      ['Arrow keys', 'Moves and selects'],
    ],
    aria: ['The group is labelled by the Field label.'],
  },
];
