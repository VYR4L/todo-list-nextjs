'use client';

/**
 * Home Page
 * Main application view with MVVM architecture
 */

import { useState } from 'react';
import {
  Box,
  Tabs,
  Tab,
  Paper,
  Button,
  Stack,
  Alert,
  Snackbar,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ListIcon from '@mui/icons-material/List';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import { MainLayout } from '@/components/templates';
import {
  Dashboard,
  TaskList,
  TaskFilters,
} from '@/components/organisms';
import { AddTaskForm } from '@/components/molecules';
import { useTodoViewModel } from '@/hooks';

type TabValue = 'tasks' | 'dashboard';

export default function Home() {
  const viewModel = useTodoViewModel();
  const [activeTab, setActiveTab] = useState<TabValue>('tasks');
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: 'success' | 'error' | 'info';
  }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleTabChange = (_: React.SyntheticEvent, newValue: TabValue) => {
    setActiveTab(newValue);
  };

  const handleCreateTask = (dto: any) => {
    viewModel.createTask(dto);
    setSnackbar({
      open: true,
      message: 'Task created successfully!',
      severity: 'success',
    });
  };

  const handleDeleteTask = (id: string) => {
    viewModel.deleteTask(id);
    setSnackbar({
      open: true,
      message: 'Task deleted',
      severity: 'info',
    });
  };

  const handleToggleTask = (id: string) => {
    viewModel.toggleTaskCompletion(id);
  };

  const handleClearCompleted = () => {
    viewModel.clearCompleted();
    setSnackbar({
      open: true,
      message: 'Completed tasks cleared',
      severity: 'success',
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <MainLayout>
      <Box>
        {/* Tab Navigation */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            aria-label="Application tabs"
          >
            <Tab
              value="tasks"
              label="Tasks"
              icon={<ListIcon />}
              iconPosition="start"
              aria-label="Tasks view"
            />
            <Tab
              value="dashboard"
              label="Dashboard"
              icon={<DashboardIcon />}
              iconPosition="start"
              aria-label="Dashboard view"
            />
          </Tabs>
        </Paper>

        {/* Tasks Tab */}
        {activeTab === 'tasks' && (
          <Box>
            <AddTaskForm onAdd={handleCreateTask} />

            <TaskFilters
              filter={viewModel.filter}
              onFilterChange={viewModel.setFilter}
              onClearFilters={viewModel.clearFilters}
              taskCount={viewModel.filteredTasks.length}
            />

            {viewModel.stats.completed > 0 && (
              <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<DeleteSweepIcon />}
                  onClick={handleClearCompleted}
                  aria-label="Clear all completed tasks"
                >
                  Clear Completed
                </Button>
              </Stack>
            )}

            <TaskList
              tasks={viewModel.filteredTasks}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          </Box>
        )}

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <Box>
            <Dashboard stats={viewModel.stats} />
          </Box>
        )}
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </MainLayout>
  );
}
