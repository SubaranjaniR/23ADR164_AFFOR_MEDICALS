export type NotificationType = 'Result' | 'Event' | 'Placement';

export interface Notification {
  ID: string;
  Type: NotificationType;
  Message: string;
  Timestamp: string;
}

export interface NotificationApiResponse {
  notifications: Notification[];
}

export type SortOrder = 'latest' | 'priority';
