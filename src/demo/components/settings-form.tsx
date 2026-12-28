'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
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
  useToast,
} from '@/ui';
import { PageHeader } from './page-header';
import { defaultSettings, validateSettings, type Settings } from './settings-validation';

const toggles = [
  ['reminders', 'Payment reminders', 'Email customers three days before an invoice is due.'],
  ['retries', 'Automatic retries', 'Try a failed card again after two days.'],
] as const;

export function SettingsForm() {
  const { toast } = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(defaultSettings);
  // Errors appear after the first save attempt, then update while typing.
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const errors = submitted ? validateSettings(values) : {};

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) =>
    setValues((current) => ({ ...current, [key]: value }));

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(validateSettings(values)).length > 0) {
      // Wait for React to mark the fields, then move to the first problem.
      requestAnimationFrame(() =>
        form.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast({ tone: 'success', title: 'Settings saved', description: 'Kept until you reload.' });
    }, 700);
  };

  return (
    <>
      <PageHeader
        title="Settings"
        description="How invoices look and when customers hear from you."
      />

      <form ref={form} noValidate onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle as="h2">Workspace</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Field label="Workspace name" error={errors.workspace} required>
              <Input
                autoComplete="organization"
                value={values.workspace}
                onChange={(event) => set('workspace', event.target.value)}
              />
            </Field>
            <Field
              label="Billing email"
              hint="Receipts are sent from this address."
              error={errors.email}
              required
            >
              <Input
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => set('email', event.target.value)}
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">Invoices</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Number prefix" hint="Example: INV-1042" error={errors.prefix} required>
                <Input
                  value={values.prefix}
                  onChange={(event) => set('prefix', event.target.value)}
                />
              </Field>
              <Field label="Currency">
                <Select value={values.currency} onValueChange={(value) => set('currency', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="usd">US dollar</SelectItem>
                    <SelectItem value="eur">Euro</SelectItem>
                    <SelectItem value="gbp">Pound sterling</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
            <Field label="Payment terms">
              <RadioGroup value={values.terms} onValueChange={(value) => set('terms', value)}>
                <RadioGroupItem value="0" label="Due on receipt" />
                <RadioGroupItem value="14" label="14 days" description="Most common choice." />
                <RadioGroupItem value="30" label="30 days" />
              </RadioGroup>
            </Field>
            <Field
              label="Invoice footer"
              hint={`${values.footer.length} of 200 characters`}
              error={errors.footer}
            >
              <Textarea
                value={values.footer}
                onChange={(event) => set('footer', event.target.value)}
              />
            </Field>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle as="h2">Automation</CardTitle>
            <CardDescription>Applies to new invoices.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {toggles.map(([key, label, description]) => (
              <div key={key} className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <Label htmlFor={key}>{label}</Label>
                  <span id={`${key}-description`} className="text-xs text-text-muted">
                    {description}
                  </span>
                </div>
                <Switch
                  id={key}
                  aria-describedby={`${key}-description`}
                  checked={values[key]}
                  onCheckedChange={(checked) => set(key, checked)}
                />
              </div>
            ))}
          </CardContent>
          <CardFooter className="justify-end">
            <Button
              variant="secondary"
              onClick={() => {
                setValues(defaultSettings);
                setSubmitted(false);
              }}
            >
              Reset
            </Button>
            <Button type="submit" loading={saving}>
              Save settings
            </Button>
          </CardFooter>
        </Card>
      </form>
    </>
  );
}
