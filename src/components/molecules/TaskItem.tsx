'use client';

/**
 * MOLECULE: TaskItem
 * Individual task card component
 * Combines atoms with task-specific logic
 */

import {
  Card,
  CardContent,
  Checkbox,
  IconButton,
  Typography,
  Stack,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { motion } from 'framer-motion';
import { ITask } from '@/types';
import { PriorityBadge, CategoryBadge } from '@/components/atoms';
import { format } from 'date-fns';

export interface TaskItemProps {
  task: ITask;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (id: string) => void;
}

const MotionCard = motion(Card);

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const handleToggle = () => {
    onToggle(task.id);
  };

  const handleDelete = () => {
    onDelete(task.id);
  };

  const handleEdit = () => {
    onEdit?.(task.id);
  };

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.2 }}
      sx={{
        mb: 2,
        opacity: task.completed ? 0.7 : 1,
      }}
      role="article"
      aria-label={`Task: ${task.title}, ${task.completed ? 'completed' : 'pending'}`}
    >
      <CardContent>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          {/* Checkbox */}
          <Checkbox
            checked={task.completed}
            onChange={handleToggle}
            inputProps={{
              'aria-label': `Mark task ${task.title} as ${task.completed ? 'incomplete' : 'complete'}`,
            }}
          />

          {/* Task content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              variant="h6"
              sx={{
                textDecoration: task.completed ? 'line-through' : 'none',
                wordBreak: 'break-word',
              }}
            >
              {task.title}
            </Typography>

            {task.description && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  mt: 0.5,
                  wordBreak: 'break-word',
                }}
              >
                {task.description}
              </Typography>
            )}

            {/* Badges */}
            <Stack direction="row" spacing={1} sx={{ mt: 1.5 }} flexWrap="wrap" gap={1}>
              <PriorityBadge priority={task.priority} />
              <CategoryBadge category={task.category} />

              {task.dueDate && (
                <Typography variant="caption" color="text.secondary">
                  Due: {format(task.dueDate, 'MMM dd, yyyy')}
                </Typography>
              )}
            </Stack>

            {/* Metadata */}
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ mt: 1, display: 'block' }}
            >
              Created: {format(task.createdAt, 'MMM dd, yyyy HH:mm')}
              {task.completedAt && ` • Completed: ${format(task.completedAt, 'MMM dd, yyyy HH:mm')}`}
            </Typography>
          </Box>

          {/* Actions */}
          <Stack direction="row" spacing={0.5}>
            {onEdit && (
              <IconButton
                size="small"
                onClick={handleEdit}
                aria-label={`Edit task ${task.title}`}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            )}
            <IconButton
              size="small"
              onClick={handleDelete}
              color="error"
              aria-label={`Delete task ${task.title}`}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </MotionCard>
  );
}
