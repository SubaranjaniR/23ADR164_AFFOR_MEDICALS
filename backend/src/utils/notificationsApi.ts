import axios from 'axios';
import { config } from '../config';
import { Notification, NotificationApiResponse } from './types';

export const fetchNotifications = async (): Promise<Notification[]> => {
  try {
    const response = await axios.get<NotificationApiResponse>(config.NOTIFICATIONS_API_URL, {
      timeout: config.API_TIMEOUT_MS,
      headers: {
        Accept: 'application/json',
      },
    });

    if (!response.data || !Array.isArray(response.data.notifications)) {
      throw new Error('Invalid notification payload format from external service.');
    }

    return response.data.notifications;
  } catch (error) {
    console.error('Failed to fetch notifications:', error instanceof Error ? error.message : error);
    return [];
  }
};
