"use client";

import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import KeyIcon from '@mui/icons-material/VpnKey';

const STORAGE_KEY = 'AFFORDMED_NOTIF_AUTH';

export const AuthTokenInput = () => {
  const [value, setValue] = useState('');

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) || '';
      setValue(stored);
    } catch {
      // ignore
    }
  }, []);

  const save = () => {
    try {
      localStorage.setItem(STORAGE_KEY, value.trim());
      // reload to ensure proxy uses new header when hitting /api/notifications
      // but we will not force reload; user can click Refresh
    } catch {
      // ignore
    }
  };

  const clear = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setValue('');
    } catch {
      // ignore
    }
  };

  return (
    <Box display="flex" alignItems="center" gap={1}>
      <TextField
        size="small"
        placeholder="Authorization header"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <KeyIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
        sx={{ minWidth: 300 }}
      />
      <Button variant="outlined" size="small" onClick={save}>
        Save
      </Button>
      <Button variant="text" size="small" onClick={clear}>
        Clear
      </Button>
    </Box>
  );
};

export default AuthTokenInput;
