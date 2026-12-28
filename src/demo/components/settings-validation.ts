export interface Settings {
  workspace: string;
  email: string;
  prefix: string;
  currency: string;
  terms: string;
  footer: string;
  reminders: boolean;
  retries: boolean;
}

export type SettingsErrors = Partial<Record<keyof Settings, string>>;

export const defaultSettings: Settings = {
  workspace: 'Quillfern Labs',
  email: 'billing@quillfern.example',
  prefix: 'INV',
  currency: 'usd',
  terms: '14',
  footer: 'Thank you for your business.',
  reminders: true,
  retries: false,
};

export function validateSettings(values: Settings): SettingsErrors {
  const errors: SettingsErrors = {};
  if (values.workspace.trim().length < 2) errors.workspace = 'Enter at least 2 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter an email address like name@company.example.';
  }
  if (!/^[A-Z]{2,6}$/.test(values.prefix)) errors.prefix = 'Use 2 to 6 capital letters.';
  if (values.footer.length > 200) errors.footer = 'Keep the footer to 200 characters or fewer.';
  return errors;
}
