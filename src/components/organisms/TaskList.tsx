'use client';

/**
 * ORGANISM: TaskList
 * List container for tasks with animations
 */

import { Box, Typography, Stack } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import { ITask } from '@/types';
import { TaskItem } from '@/components/molecules';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

export interface TaskListProps {
  tasks: ITask[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit?: (id: string) => void;
  emptyMessage?: string;
}

export function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  emptyMessage = 'No tasks yet. Add one to get started!',
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          px: 2,
        }}
        role="status"
        aria-live="polite"
      >
        <CheckCircleOutlineIcon
          sx={{
            fontSize: 64,
            color: 'text.disabled',
            mb: 2,
          }}
        />
        <Typography variant="h6" color="text.secondary">
          {emptyMessage}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      role="list"
      aria-label="Task list"
      aria-live="polite"
      aria-atomic="false"
    >
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </Box>
  );
}
