import axios from 'axios';
import { NotificationApiResponse } from '../types';

const API_URL = '/api/notifications';

const instance = axios.create({
  baseURL: API_URL,
  timeout: 7000,
  headers: {
    Accept: 'application/json',
  },
});

// Returns the full response payload from the proxy route. Will attach client-stored
// Authorization header if present (stored under `AFFORDMED_NOTIF_AUTH`).
export const fetchNotifications = async () => {
  try {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('AFFORDMED_NOTIF_AUTH');
      if (token) {
        instance.defaults.headers['Authorization'] = token;
      } else {
        delete instance.defaults.headers['Authorization'];
      }
    }
  } catch {
    // ignore localStorage errors
  }

  const response = await instance.get<unknown>('');
  return response.data as NotificationApiResponse & { fallback?: boolean; warning?: string };
};
