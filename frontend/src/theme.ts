import { ThemeOptions } from '@mui/material/styles';
import { red, blue, green } from '@mui/material/colors';

export const themeOptions: ThemeOptions = {
  palette: {
    primary: {
      main: '#0d47a1',
    },
    secondary: {
      main: '#1976d2',
    },
    error: {
      main: red[600],
    },
    success: {
      main: green[600],
    },
    info: {
      main: blue[600],
    },
    background: {
      default: '#f5f7fb',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: ['Inter', 'system-ui', 'sans-serif'].join(','),
    h4: {
      fontWeight: 700,
    },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
  },
};
