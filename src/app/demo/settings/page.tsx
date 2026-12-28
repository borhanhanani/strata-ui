import type { Metadata } from 'next';
import { SettingsForm } from '@/demo/components/settings-form';

export const metadata: Metadata = { title: 'Settings · Ledgerly demo' };

export default function DemoSettingsPage() {
  return <SettingsForm />;
}
