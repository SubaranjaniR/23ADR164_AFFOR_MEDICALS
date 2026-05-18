'use client';

import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { Notification } from '../types';
import { TYPE_COLORS } from '../utils/constants';
import { formatRelativeTime, formatTimestamp } from '../utils/date';

interface NotificationCardProps {
  notification: Notification;
}

export const NotificationCard = ({ notification }: NotificationCardProps) => {
  return (
    <Paper elevation={2} sx={{ p: 3, borderLeft: `6px solid ${TYPE_COLORS[notification.Type]}` }}>
      <Box display="flex" justifyContent="space-between" flexWrap="wrap" gap={1} mb={1}>
        <Chip
          label={notification.Type}
          sx={{
            backgroundColor: TYPE_COLORS[notification.Type],
            color: '#ffffff',
            fontWeight: 700,
          }}
        />
        <Typography variant="caption" color="text.secondary">
          {formatRelativeTime(notification.Timestamp)}
        </Typography>
      </Box>
      <Typography variant="body1" sx={{ mb: 1, whiteSpace: 'pre-line' }}>
        {notification.Message}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {formatTimestamp(notification.Timestamp)}
      </Typography>
    </Paper>
  );
};
