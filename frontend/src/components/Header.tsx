import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import AuthTokenInput from './AuthTokenInput';

export const Header = () => {
  return (
    <Box mb={3}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            AffordMed Priority Inbox
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Review your most important notifications first. Apply filters, search, and sort to find alerts quickly.
          </Typography>
        </Box>

        <AuthTokenInput />
      </Stack>
    </Box>
  );
};
