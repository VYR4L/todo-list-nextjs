'use client';

/**
 * ORGANISM: TaskFilters
 * Filter controls for task list
 */

import {
  Card,
  CardContent,
  Stack,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  InputAdornment,
  Chip,
  Box,
  Typography,
  Button,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { ITaskFilter, TTaskStatus, TCategory, TPriority } from '@/types';

export interface TaskFiltersProps {
  filter: ITaskFilter;
  onFilterChange: (filter: ITaskFilter) => void;
  onClearFilters: () => void;
  taskCount: number;
}

export function TaskFilters({
  filter,
  onFilterChange,
  onClearFilters,
  taskCount,
}: TaskFiltersProps) {
  const handleStatusChange = (_: React.MouseEvent<HTMLElement>, value: TTaskStatus | null) => {
    onFilterChange({ ...filter, status: value || undefined });
  };

  const handleCategoryChange = (category: TCategory) => {
    onFilterChange({
      ...filter,
      category: filter.category === category ? undefined : category,
    });
  };

  const handlePriorityChange = (priority: TPriority) => {
    onFilterChange({
      ...filter,
      priority: filter.priority === priority ? undefined : priority,
    });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filter, searchQuery: e.target.value || undefined });
  };

  const hasActiveFilters = !!(
    filter.status ||
    filter.category ||
    filter.priority ||
    filter.searchQuery
  );

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Stack spacing={2}>
          {/* Search */}
          <TextField
            fullWidth
            placeholder="Search tasks..."
            value={filter.searchQuery || ''}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            inputProps={{ 'aria-label': 'Search tasks' }}
          />

          {/* Status Filter */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
              Status
            </Typography>
            <ToggleButtonGroup
              value={filter.status || false}
              exclusive
              onChange={handleStatusChange}
              size="small"
              aria-label="Filter by status"
              fullWidth
            >
              <ToggleButton value="pending" aria-label="Show pending tasks">
                Pending
              </ToggleButton>
              <ToggleButton value="completed" aria-label="Show completed tasks">
                Completed
              </ToggleButton>
              <ToggleButton value={false} aria-label="Show all tasks">
                All
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>

          {/* Category Filter */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
              Category
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
              {(['work', 'personal', 'shopping', 'health', 'other'] as TCategory[]).map((cat) => (
                <Chip
                  key={cat}
                  label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                  onClick={() => handleCategoryChange(cat)}
                  color={filter.category === cat ? 'primary' : 'default'}
                  variant={filter.category === cat ? 'filled' : 'outlined'}
                  size="small"
                  aria-label={`Filter by ${cat} category`}
                  aria-pressed={filter.category === cat}
                />
              ))}
            </Stack>
          </Box>

          {/* Priority Filter */}
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
              Priority
            </Typography>
            <Stack direction="row" spacing={1}>
              {(['high', 'medium', 'low'] as TPriority[]).map((pri) => (
                <Chip
                  key={pri}
                  label={pri.charAt(0).toUpperCase() + pri.slice(1)}
                  onClick={() => handlePriorityChange(pri)}
                  color={filter.priority === pri ? 'primary' : 'default'}
                  variant={filter.priority === pri ? 'filled' : 'outlined'}
                  size="small"
                  aria-label={`Filter by ${pri} priority`}
                  aria-pressed={filter.priority === pri}
                />
              ))}
            </Stack>
          </Box>

          {/* Clear Filters & Task Count */}
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" color="text.secondary">
              Showing {taskCount} task{taskCount !== 1 ? 's' : ''}
            </Typography>
            {hasActiveFilters && (
              <Button
                size="small"
                startIcon={<ClearIcon />}
                onClick={onClearFilters}
                aria-label="Clear all filters"
              >
                Clear Filters
              </Button>
            )}
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}
