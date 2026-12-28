import { Badge, type BadgeProps } from '@/ui';
import type { Status } from '../data/customers';

const tones: Record<Status, BadgeProps['tone']> = {
  Active: 'success',
  Trial: 'info',
  'Past due': 'warning',
  Canceled: 'neutral',
};

export function StatusBadge({ status }: { status: Status }) {
  return <Badge tone={tones[status]}>{status}</Badge>;
}
