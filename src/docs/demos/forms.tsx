'use client';

import { useState } from 'react';
import {
  Checkbox,
  Field,
  Input,
  Label,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Switch,
  Textarea,
} from '@/ui';

const column = 'flex w-full max-w-xs flex-col gap-4';

export const InputPreview = () => (
  <div className={column}>
    <Field label="Company name" hint="Shown on every invoice.">
      <Input placeholder="Example Works" />
    </Field>
  </div>
);

export const InputStates = () => (
  <div className={column}>
    <Input aria-label="Disabled input" disabled value="Read only for your role" />
    <Field label="Invoice prefix" error="Use 2 to 6 capital letters.">
      <Input defaultValue="in-1" />
    </Field>
  </div>
);

export const TextareaPreview = () => (
  <div className={column}>
    <Field label="Invoice footer" hint="Up to 200 characters.">
      <Textarea maxLength={200} placeholder="Thank you for your business." />
    </Field>
  </div>
);

export function FieldPreview() {
  const [value, setValue] = useState('a');
  return (
    <div className={column}>
      <Field
        label="Workspace name"
        hint="At least 3 characters."
        required
        error={value.trim().length < 3 ? 'The name is too short.' : undefined}
      >
        <Input value={value} onChange={(event) => setValue(event.target.value)} />
      </Field>
    </div>
  );
}

const currencies = [
  ['usd', 'US dollar'],
  ['eur', 'Euro'],
  ['gbp', 'Pound sterling'],
] as const;

export const SelectPreview = () => (
  <div className={column}>
    <Field label="Currency">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Choose a currency" />
        </SelectTrigger>
        <SelectContent>
          {currencies.map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  </div>
);

export function CheckboxPreview() {
  const [checked, setChecked] = useState<boolean | 'indeterminate'>('indeterminate');
  return (
    <div className="flex items-center gap-3">
      <Checkbox id="demo-check" checked={checked} onCheckedChange={setChecked} />
      <Label htmlFor="demo-check">Email me a weekly summary</Label>
    </div>
  );
}

export const CheckboxStates = () => (
  <>
    <Checkbox aria-label="Unchecked" />
    <Checkbox aria-label="Checked" defaultChecked />
    <Checkbox aria-label="Mixed" checked="indeterminate" />
    <Checkbox aria-label="Disabled" disabled />
  </>
);

export const SwitchPreview = () => (
  <div className="flex items-center gap-3">
    <Switch id="demo-switch" defaultChecked />
    <Label htmlFor="demo-switch">Send payment reminders</Label>
  </div>
);

export const RadioPreview = () => (
  <div className={column}>
    <Field label="Billing cycle">
      <RadioGroup defaultValue="monthly">
        <RadioGroupItem value="monthly" label="Monthly" description="Charged on the 1st." />
        <RadioGroupItem value="yearly" label="Yearly" description="Two months free." />
      </RadioGroup>
    </Field>
  </div>
);
