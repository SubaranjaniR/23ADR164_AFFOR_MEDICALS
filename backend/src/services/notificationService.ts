import { Notification } from '../utils/types';
import { fetchNotifications } from '../utils/notificationsApi';
import { rankNotifications } from '../utils/priority';

const getRawNotifications = async (): Promise<Notification[]> => {
  const rawNotifications = await fetchNotifications();

  if (!rawNotifications || !Array.isArray(rawNotifications)) {
    throw new Error('Notifications API returned an invalid payload.');
  }

  return rawNotifications.filter((item): item is Notification => {
    return (
      typeof item.ID === 'string' &&
      typeof item.Type === 'string' &&
      typeof item.Message === 'string' &&
      typeof item.Timestamp === 'string'
    );
  });
};

const getTopNotifications = async (): Promise<Notification[]> => {
  const notifications = await getRawNotifications();
  return rankNotifications(notifications, 10);
};

export const notificationService = {
  getTopNotifications,
};
