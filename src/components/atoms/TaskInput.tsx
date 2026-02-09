'use client';

/**
 * ATOM: TaskInput
 * Basic input component for creating tasks
 * Following Atomic Design - no side effects, pure UI
 */

import { TextField, TextFieldProps } from '@mui/material';

export interface TaskInputProps extends Omit<TextFieldProps, 'variant'> {
  ariaLabel?: string;
}

export function TaskInput({ ariaLabel, ...props }: TaskInputProps) {
  return (
    <TextField
      variant="outlined"
      fullWidth
      inputProps={{
        'aria-label': ariaLabel || 'Task input',
      }}
      {...props}
    />
  );
}
