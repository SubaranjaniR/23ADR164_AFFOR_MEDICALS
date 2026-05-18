import { Notification } from './types';

const TYPE_WEIGHTS: Record<string, number> = {
  Result: 3,
  Event: 2,
  Placement: 1,
};

const MAX_RECENCY_WINDOW_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

const getTypeWeight = (type: string): number => {
  return TYPE_WEIGHTS[type] ?? 0;
};

const getRecencyScore = (timestamp: string): number => {
  const createdAt = Date.parse(timestamp);
  if (Number.isNaN(createdAt)) {
    return 0;
  }

  const ageMs = Date.now() - createdAt;
  if (ageMs <= 0) {
    return 1;
  }

  const score = Math.max(0, 1 - ageMs / MAX_RECENCY_WINDOW_MS);
  return Number(score.toFixed(4));
};

const calculatePriorityScore = (notification: Notification): number => {
  const typeWeight = getTypeWeight(notification.Type);
  const recencyScore = getRecencyScore(notification.Timestamp);

  return typeWeight + recencyScore;
};

export const rankNotifications = (
  notifications: Notification[],
  limit = 10
): Notification[] => {
  return [...notifications]
    .map((notification) => ({
      notification,
      score: calculatePriorityScore(notification),
    }))
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      const aTime = Date.parse(a.notification.Timestamp);
      const bTime = Date.parse(b.notification.Timestamp);
      return bTime - aTime;
    })
    .slice(0, limit)
    .map((item) => item.notification);
};
