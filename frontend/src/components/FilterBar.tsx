'use client';

import { useEffect, useState } from 'react';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Box from '@mui/material/Box';
import { SortOrder } from '../types';

interface FilterBarProps {
  limit: number;
  typeFilter: string;
  searchQuery: string;
  sortOrder: SortOrder;
  onLimitChange: (value: number) => void;
  onTypeChange: (value: string) => void;
  onSearch: (value: string) => void;
  onSortChange: (value: SortOrder) => void;
  typeOptions: string[];
  sortOptions: { label: string; value: SortOrder }[];
}

export const FilterBar = ({
  limit,
  typeFilter,
  searchQuery,
  sortOrder,
  onLimitChange,
  onTypeChange,
  onSearch,
  onSortChange,
  typeOptions,
  sortOptions,
}: FilterBarProps) => {
  const [searchText, setSearchText] = useState(searchQuery);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      onSearch(searchText.trim());
    }, 450);

    return () => window.clearTimeout(handle);
  }, [searchText, onSearch]);

  useEffect(() => {
    setSearchText(searchQuery);
  }, [searchQuery]);

  return (
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} width="100%">
      <TextField
        label="Search notifications"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        fullWidth
      />

      <FormControl sx={{ minWidth: 140 }}>
        <InputLabel>Type</InputLabel>
        <Select
          value={typeFilter}
          label="Type"
          onChange={(event: SelectChangeEvent) => onTypeChange(event.target.value)}
        >
          {typeOptions.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 140 }}>
        <InputLabel>Limit</InputLabel>
        <Select
          value={String(limit)}
          label="Limit"
          onChange={(event: SelectChangeEvent) => onLimitChange(Number(event.target.value))}
        >
          {[5, 10, 15, 20].map((value) => (
            <MenuItem key={value} value={value}>
              {value}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl sx={{ minWidth: 190 }}>
        <InputLabel>Sort</InputLabel>
        <Select
          value={sortOrder}
          label="Sort"
          onChange={(event: SelectChangeEvent) => onSortChange(event.target.value as SortOrder)}
        >
          {sortOptions.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
};
