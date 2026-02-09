'use client';

/**
 * ATOM: PriorityBadge
 * Visual indicator for task priority
 * WCAG 2.2 Level AA compliant
 */

import { Chip, ChipProps } from '@mui/material';
import { TPriority } from '@/types';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

export interface PriorityBadgeProps extends Omit<ChipProps, 'label' | 'color'> {
  priority: TPriority;
  showLabel?: boolean;
}

const priorityConfig = {
  high: {
    label: 'High',
    color: 'error' as const,
    icon: <ErrorOutlineIcon />,
  },
  medium: {
    label: 'Medium',
    color: 'warning' as const,
    icon: <KeyboardArrowUpIcon />,
  },
  low: {
    label: 'Low',
    color: 'info' as const,
    icon: <RemoveIcon />,
  },
};

export function PriorityBadge({ priority, showLabel = true, ...props }: PriorityBadgeProps) {
  const config = priorityConfig[priority];

  return (
    <Chip
      label={showLabel ? config.label : undefined}
      color={config.color}
      size="small"
      icon={config.icon}
      aria-label={`Priority: ${config.label}`}
      {...props}
    />
  );
}
