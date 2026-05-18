import { formatDistanceToNow, parseISO } from 'date-fns';

export const formatRelativeTime = (timestamp: string) => {
  try {
    return `${formatDistanceToNow(parseISO(timestamp), { addSuffix: true })}`;
  } catch {
    return 'Unknown time';
  }
};

export const formatTimestamp = (timestamp: string) => {
  try {
    return new Date(timestamp).toLocaleString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return timestamp;
  }
};
