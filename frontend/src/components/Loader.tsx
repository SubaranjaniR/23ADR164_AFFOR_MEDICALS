'use client';

import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export const Loader = () => {
  return (
    <Stack spacing={2}>
      {[...Array(4)].map((_, index) => (
        <Box key={index} sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 2 }}>
          <Skeleton variant="rectangular" height={26} sx={{ mb: 1, borderRadius: 1 }} />
          <Skeleton variant="text" sx={{ fontSize: '1rem' }} />
          <Skeleton variant="text" width="60%" />
        </Box>
      ))}
    </Stack>
  );
};
