import { NotificationType, SortOrder } from '../types';

export const NOTIFICATION_TYPES: NotificationType[] = ['Result', 'Event', 'Placement'];

export const SORT_OPTIONS: { label: string; value: SortOrder }[] = [
  { label: 'Latest first', value: 'latest' },
  { label: 'Highest priority first', value: 'priority' },
];

export const TYPE_COLORS: Record<NotificationType, string> = {
  Result: '#d32f2f',
  Event: '#1976d2',
  Placement: '#2e7d32',
};
