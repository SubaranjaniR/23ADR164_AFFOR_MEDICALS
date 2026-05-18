export interface Notification {
  ID: string;
  Type: 'Result' | 'Event' | 'Placement' | string;
  Message: string;
  Timestamp: string;
}

export interface NotificationApiResponse {
  notifications: Notification[];
}
