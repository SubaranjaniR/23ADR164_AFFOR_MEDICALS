'use client';

import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Notification } from '../types';
import { NotificationCard } from './NotificationCard';

interface NotificationListProps {
  notifications: Notification[];
  error: string | null;
  emptyLabel: string;
}

export const NotificationList = ({ notifications, error, emptyLabel }: NotificationListProps) => {
  if (error) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" gutterBottom>
          Unable to load notifications
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {error}
        </Typography>
        <Button variant="contained" startIcon={<RefreshIcon />} onClick={() => window.location.reload()}>
          Retry
        </Button>
      </Box>
    );
  }

  if (notifications.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h6" gutterBottom>
          No notifications found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {emptyLabel}
        </Typography>
      </Box>
    );
  }

  return (
    <Grid container spacing={2}>
      {notifications.map((notification) => (
        <Grid key={notification.ID} item xs={12} sm={6} md={4}>
          <NotificationCard notification={notification} />
        </Grid>
      ))}
    </Grid>
  );
};
