'use client';

import { useMemo } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import RefreshIcon from '@mui/icons-material/Refresh';
import Stack from '@mui/material/Stack';
import { Header } from '../components/Header';
import { FilterBar } from '../components/FilterBar';
import { NotificationList } from '../components/NotificationList';
import { PaginationControls } from '../components/PaginationControls';
import { Loader } from '../components/Loader';
import { useNotifications } from '../hooks/useNotifications';
import { NOTIFICATION_TYPES, SORT_OPTIONS } from '../utils/constants';
import Alert from '@mui/material/Alert';

const createQueryString = (params: Record<string, string | number | undefined>) => {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      query.set(key, String(value));
    }
  });
  return `?${query.toString()}`;
};

export default function HomePage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialParams = useMemo(() => ({
    page: Number(searchParams.get('page') || 1),
    limit: Number(searchParams.get('limit') || 10),
    notification_type: searchParams.get('notification_type') || 'All',
    search: searchParams.get('search') || '',
    sort: searchParams.get('sort') || 'latest',
  }), [searchParams]);

  const {
    notifications,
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
  } = useNotifications(initialParams);

  const updateQuery = (params: Record<string, string | number | undefined>) => {
    router.push(`/` + createQueryString(params));
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Header />

      {apiWarning ? (
        <Box mb={2}>
          <Alert severity="warning">{apiWarning}</Alert>
        </Box>
      ) : null}

      <Box mb={2} display="flex" justifyContent="space-between" flexWrap="wrap" gap={2}>
        <FilterBar
          limit={limit}
          typeFilter={notificationType}
          searchQuery={searchQuery}
          sortOrder={sortOrder}
          onLimitChange={(value) => {
            onChangeLimit(value);
            updateQuery({ ...initialParams, limit: value, page: 1 });
          }}
          onTypeChange={(value) => {
            onChangeType(value);
            updateQuery({ ...initialParams, notification_type: value, page: 1 });
          }}
          onSearch={(value) => {
            onSearch(value);
            updateQuery({ ...initialParams, search: value, page: 1 });
          }}
          onSortChange={(value) => {
            onChangeSort(value);
            updateQuery({ ...initialParams, sort: value });
          }}
          sortOptions={SORT_OPTIONS}
          typeOptions={['All', ...NOTIFICATION_TYPES]}
        />

        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={() => {
            onRefresh();
            updateQuery({ ...initialParams });
          }}
        >
          Refresh
        </Button>
      </Box>

      {loading ? (
        <Loader />
      ) : (
        <NotificationList
          notifications={notifications}
          error={error}
          emptyLabel="No notifications match your current search and filter settings."
        />
      )}

      <Box mt={3}>
        <PaginationControls
          page={page}
          totalPages={totalPages}
          onPageChange={(newPage) => {
            onChangePage(newPage);
            updateQuery({ ...initialParams, page: newPage });
          }}
        />
      </Box>

      <Box mt={6} pb={4}>
        <Typography variant="body2" color="text.secondary" align="center">
          Notifications fetched from the external AffordMed evaluation service.
        </Typography>
      </Box>
    </Container>
  );
}
