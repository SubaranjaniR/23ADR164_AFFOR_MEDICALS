'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { fetchNotifications } from '../services/api';
import { Notification, SortOrder, NotificationType } from '../types';

const TYPE_WEIGHT: Record<NotificationType, number> = {
  Result: 3,
  Event: 2,
  Placement: 1,
};

const calculatePriority = (notification: Notification) => {
  const typeScore = TYPE_WEIGHT[notification.Type] || 0;
  const ageMs = Date.now() - new Date(notification.Timestamp).getTime();
  const recencyScore = Math.max(0, 1 - ageMs / 604800000);
  return typeScore + recencyScore;
};

const sortNotifications = (notifications: Notification[], sortOrder: SortOrder) => {
  return [...notifications].sort((a, b) => {
    if (sortOrder === 'latest') {
      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    }
    const scoreA = calculatePriority(a);
    const scoreB = calculatePriority(b);
    if (scoreA === scoreB) {
      return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
    }
    return scoreB - scoreA;
  });
};

interface NotificationStateOptions {
  page: number;
  limit: number;
  notification_type: string;
  search: string;
  sort: SortOrder;
}

export const useNotifications = (initialParams: NotificationStateOptions) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<number>(initialParams.page);
  const [limit, setLimit] = useState<number>(initialParams.limit);
  const [notificationType, setNotificationType] = useState<string>(initialParams.notification_type);
  const [searchQuery, setSearchQuery] = useState<string>(initialParams.search);
  const [sortOrder, setSortOrder] = useState<SortOrder>(initialParams.sort);
  const [refreshIndex, setRefreshIndex] = useState<number>(0);
  const cache = useRef<Record<string, Notification[]>>({});
  const [apiWarning, setApiWarning] = useState<string | null>(null);

  useEffect(() => {
    setPage(initialParams.page);
    setLimit(initialParams.limit);
    setNotificationType(initialParams.notification_type);
    setSearchQuery(initialParams.search);
    setSortOrder(initialParams.sort);
  }, [initialParams]);

  const cacheKey = useMemo(
    () => `${notificationType}-${searchQuery}-${sortOrder}`,
    [notificationType, searchQuery, sortOrder]
  );

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      if (!cache.current[cacheKey]) {
        const data = await fetchNotifications();

        // `data` may be either an array (legacy) or an object with `notifications` and optional fallback metadata.
        const arr = Array.isArray(data) ? data : (data.notifications ?? []);
        cache.current[cacheKey] = arr;

        // Surface any warning returned by the proxy
        const warning = (data && typeof data === 'object' && (data as any).warning) || null;
        setApiWarning(warning);
      }
      const allNotifications = cache.current[cacheKey];
      const filtered = allNotifications.filter((notification) => {
        const matchesType =
          notificationType === 'All' || notification.Type === notificationType;
        const matchesSearch = [
          notification.ID,
          notification.Type,
          notification.Message,
        ]
          .join(' ')
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
        return matchesType && matchesSearch;
      });

      const sorted = sortNotifications(filtered, sortOrder);
      setNotifications(sorted);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : 'Unable to fetch notifications.'
      );
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, [cacheKey, notificationType, searchQuery, sortOrder]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications, refreshIndex]);

  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(notifications.length / limit));
  }, [limit, notifications.length]);

  const pagedNotifications = useMemo(() => {
    const start = (page - 1) * limit;
    return notifications.slice(start, start + limit);
  }, [notifications, page, limit]);

  const onRefresh = () => {
    cache.current = {};
    setRefreshIndex((value) => value + 1);
  };

  const onChangePage = (newPage: number) => {
    setPage(newPage);
  };

  const onChangeLimit = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1);
  };

  const onChangeType = (newType: string) => {
    setNotificationType(newType);
    setPage(1);
  };

  const onSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  const onChangeSort = (sort: SortOrder) => {
    setSortOrder(sort);
  };

  return {
    notifications: pagedNotifications,
    loading,
    error,
    apiWarning,
    page,
    totalPages,
    limit,
    notificationType,
    searchQuery,
    sortOrder,
    onChangePage,
    onChangeLimit,
    onChangeType,
    onSearch,
    onChangeSort,
    onRefresh,
  };
};
