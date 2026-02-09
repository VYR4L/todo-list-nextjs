'use client';

/**
 * MOLECULE: AddTaskForm
 * Form for creating new tasks
 */

import { useState } from 'react';
import {
  Card,
  CardContent,
  Button,
  Stack,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  TextField,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { ICreateTaskDTO, TPriority, TCategory } from '@/types';
import { TaskInput } from '@/components/atoms';

export interface AddTaskFormProps {
  onAdd: (dto: ICreateTaskDTO) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TPriority>('medium');
  const [category, setCategory] = useState<TCategory>('personal');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      return;
    }

    const dto: ICreateTaskDTO = {
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
      category,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    };

    onAdd(dto);

    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setCategory('personal');
    setDueDate('');
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TaskInput
              label="Task Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
              ariaLabel="Task title input"
            />

            <TaskInput
              label="Description (Optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more details..."
              multiline
              rows={2}
              ariaLabel="Task description input"
            />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <FormControl fullWidth size="small">
                <InputLabel id="priority-label">Priority</InputLabel>
                <Select
                  labelId="priority-label"
                  value={priority}
                  label="Priority"
                  onChange={(e) => setPriority(e.target.value as TPriority)}
                  inputProps={{ 'aria-label': 'Select task priority' }}
                >
                  <MenuItem value="low">Low</MenuItem>
                  <MenuItem value="medium">Medium</MenuItem>
                  <MenuItem value="high">High</MenuItem>
                </Select>
              </FormControl>

              <FormControl fullWidth size="small">
                <InputLabel id="category-label">Category</InputLabel>
                <Select
                  labelId="category-label"
                  value={category}
                  label="Category"
                  onChange={(e) => setCategory(e.target.value as TCategory)}
                  inputProps={{ 'aria-label': 'Select task category' }}
                >
                  <MenuItem value="work">Work</MenuItem>
                  <MenuItem value="personal">Personal</MenuItem>
                  <MenuItem value="shopping">Shopping</MenuItem>
                  <MenuItem value="health">Health</MenuItem>
                  <MenuItem value="other">Other</MenuItem>
                </Select>
              </FormControl>

              <TextField
                type="date"
                label="Due Date (Optional)"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                size="small"
                inputProps={{ 'aria-label': 'Select due date' }}
              />
            </Stack>

            <Button
              type="submit"
              variant="contained"
              size="large"
              startIcon={<AddIcon />}
              disabled={!title.trim()}
              aria-label="Add new task"
            >
              Add Task
            </Button>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
}
