import dotenv from 'dotenv';

dotenv.config();

const parseNumber = (value: string | undefined, fallback: number): number => {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export const config = {
  PORT: parseNumber(process.env.PORT, 4000),
  NODE_ENV: process.env.NODE_ENV || 'development',
  NOTIFICATIONS_API_URL:
    process.env.NOTIFICATIONS_API_URL ||
    'http://4.224.186.213/evaluation-service/notifications',
  API_TIMEOUT_MS: parseNumber(process.env.API_TIMEOUT_MS, 5000),
};
