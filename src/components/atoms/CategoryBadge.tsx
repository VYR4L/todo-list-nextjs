'use client';

/**
 * ATOM: CategoryBadge
 * Visual indicator for task category
 */

import { Chip, ChipProps } from '@mui/material';
import { TCategory } from '@/types';
import WorkIcon from '@mui/icons-material/Work';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FavoriteIcon from '@mui/icons-material/Favorite';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export interface CategoryBadgeProps extends Omit<ChipProps, 'label'> {
  category: TCategory;
  showLabel?: boolean;
}

const categoryConfig = {
  work: {
    label: 'Work',
    icon: <WorkIcon />,
  },
  personal: {
    label: 'Personal',
    icon: <PersonIcon />,
  },
  shopping: {
    label: 'Shopping',
    icon: <ShoppingCartIcon />,
  },
  health: {
    label: 'Health',
    icon: <FavoriteIcon />,
  },
  other: {
    label: 'Other',
    icon: <MoreHorizIcon />,
  },
};

export function CategoryBadge({ category, showLabel = true, ...props }: CategoryBadgeProps) {
  const config = categoryConfig[category];

  return (
    <Chip
      label={showLabel ? config.label : undefined}
      icon={config.icon}
      size="small"
      variant="outlined"
      aria-label={`Category: ${config.label}`}
      {...props}
    />
  );
}
