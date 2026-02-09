'use client';

/**
 * Todo ViewModel Hook
 * MVVM Architecture - ViewModel Layer
 * Handles all business logic for task management
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  ITask,
  ICreateTaskDTO,
  IUpdateTaskDTO,
  ITaskFilter,
  ITaskStats,
  TTaskStatus,
  TCategory,
  TPriority,
} from '@/types';
import { storageService } from '@/services';

export interface UseTodoViewModelReturn {
  // State
  tasks: ITask[];
  filteredTasks: ITask[];
  filter: ITaskFilter;
  stats: ITaskStats;
  isLoading: boolean;

  // Task operations
  createTask: (dto: ICreateTaskDTO) => void;
  updateTask: (id: string, dto: IUpdateTaskDTO) => void;
  deleteTask: (id: string) => void;
  deleteTasks: (ids: string[]) => void;
  toggleTaskCompletion: (id: string) => void;
  clearCompleted: () => void;
  clearAll: () => void;

  // Filter operations
  setFilter: (filter: ITaskFilter) => void;
  setStatusFilter: (status?: TTaskStatus) => void;
  setCategoryFilter: (category?: TCategory) => void;
  setPriorityFilter: (priority?: TPriority) => void;
  setSearchQuery: (query: string) => void;
  clearFilters: () => void;

  // Import/Export
  exportTasks: () => string;
  importTasks: (jsonData: string) => boolean;

  // Utility
  getTaskById: (id: string) => ITask | null;
  refreshTasks: () => void;
}

/**
 * Todo ViewModel Hook
 * Central state management for todo application
 */
export function useTodoViewModel(): UseTodoViewModelReturn {
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [filter, setFilterState] = useState<ITaskFilter>({});
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks on mount
  useEffect(() => {
    refreshTasks();
  }, []);

  /**
   * Refresh tasks from storage
   */
  const refreshTasks = useCallback(() => {
    setIsLoading(true);
    const loadedTasks = storageService.getTasks();
    setTasks(loadedTasks);
    setIsLoading(false);
  }, []);

  /**
   * Create a new task
   */
  const createTask = useCallback((dto: ICreateTaskDTO) => {
    const newTask = storageService.createTask(dto);
    setTasks(prev => [...prev, newTask]);
  }, []);

  /**
   * Update an existing task
   */
  const updateTask = useCallback((id: string, dto: IUpdateTaskDTO) => {
    const updatedTask = storageService.updateTask(id, dto);
    if (updatedTask) {
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    }
  }, []);

  /**
   * Delete a task
   */
  const deleteTask = useCallback((id: string) => {
    const success = storageService.deleteTask(id);
    if (success) {
      setTasks(prev => prev.filter(task => task.id !== id));
    }
  }, []);

  /**
   * Delete multiple tasks
   */
  const deleteTasks = useCallback((ids: string[]) => {
    const deletedCount = storageService.deleteTasks(ids);
    if (deletedCount > 0) {
      setTasks(prev => prev.filter(task => !ids.includes(task.id)));
    }
  }, []);

  /**
   * Toggle task completion
   */
  const toggleTaskCompletion = useCallback((id: string) => {
    const updatedTask = storageService.toggleTaskCompletion(id);
    if (updatedTask) {
      setTasks(prev => prev.map(task => task.id === id ? updatedTask : task));
    }
  }, []);

  /**
   * Clear all completed tasks
   */
  const clearCompleted = useCallback(() => {
    const completedIds = tasks.filter(task => task.completed).map(task => task.id);
    deleteTasks(completedIds);
  }, [tasks, deleteTasks]);

  /**
   * Clear all tasks
   */
  const clearAll = useCallback(() => {
    storageService.clearAllTasks();
    setTasks([]);
  }, []);

  /**
   * Set filter
   */
  const setFilter = useCallback((newFilter: ITaskFilter) => {
    setFilterState(newFilter);
  }, []);

  /**
   * Set status filter
   */
  const setStatusFilter = useCallback((status?: TTaskStatus) => {
    setFilterState(prev => ({ ...prev, status }));
  }, []);

  /**
   * Set category filter
   */
  const setCategoryFilter = useCallback((category?: TCategory) => {
    setFilterState(prev => ({ ...prev, category }));
  }, []);

  /**
   * Set priority filter
   */
  const setPriorityFilter = useCallback((priority?: TPriority) => {
    setFilterState(prev => ({ ...prev, priority }));
  }, []);

  /**
   * Set search query
   */
  const setSearchQuery = useCallback((query: string) => {
    setFilterState(prev => ({ ...prev, searchQuery: query || undefined }));
  }, []);

  /**
   * Clear all filters
   */
  const clearFilters = useCallback(() => {
    setFilterState({});
  }, []);

  /**
   * Export tasks
   */
  const exportTasks = useCallback(() => {
    return storageService.exportTasks();
  }, []);

  /**
   * Import tasks
   */
  const importTasks = useCallback((jsonData: string) => {
    const success = storageService.importTasks(jsonData);
    if (success) {
      refreshTasks();
    }
    return success;
  }, [refreshTasks]);

  /**
   * Get task by ID
   */
  const getTaskById = useCallback((id: string) => {
    return tasks.find(task => task.id === id) || null;
  }, [tasks]);

  /**
   * Filtered tasks (computed)
   */
  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by status
    if (filter.status) {
      if (filter.status === 'completed') {
        result = result.filter(task => task.completed);
      } else if (filter.status === 'pending') {
        result = result.filter(task => !task.completed);
      }
    }

    // Filter by category
    if (filter.category) {
      result = result.filter(task => task.category === filter.category);
    }

    // Filter by priority
    if (filter.priority) {
      result = result.filter(task => task.priority === filter.priority);
    }

    // Filter by search query
    if (filter.searchQuery) {
      const query = filter.searchQuery.toLowerCase();
      result = result.filter(task =>
        task.title.toLowerCase().includes(query) ||
        (task.description?.toLowerCase().includes(query))
      );
    }

    // Sort by creation date (newest first)
    result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    return result;
  }, [tasks, filter]);

  /**
   * Statistics (computed)
   */
  const stats = useMemo((): ITaskStats => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? (completed / total) * 100 : 0;

    // Stats by category
    const byCategory: ITaskStats['byCategory'] = {
      work: { total: 0, completed: 0, completionRate: 0 },
      personal: { total: 0, completed: 0, completionRate: 0 },
      shopping: { total: 0, completed: 0, completionRate: 0 },
      health: { total: 0, completed: 0, completionRate: 0 },
      other: { total: 0, completed: 0, completionRate: 0 },
    };

    tasks.forEach(task => {
      byCategory[task.category].total++;
      if (task.completed) {
        byCategory[task.category].completed++;
      }
    });

    // Calculate completion rates per category
    Object.keys(byCategory).forEach(key => {
      const category = key as TCategory;
      const categoryStats = byCategory[category];
      categoryStats.completionRate = categoryStats.total > 0
        ? (categoryStats.completed / categoryStats.total) * 100
        : 0;
    });

    // Stats by priority
    const byPriority: ITaskStats['byPriority'] = {
      low: { total: 0, completed: 0 },
      medium: { total: 0, completed: 0 },
      high: { total: 0, completed: 0 },
    };

    tasks.forEach(task => {
      byPriority[task.priority].total++;
      if (task.completed) {
        byPriority[task.priority].completed++;
      }
    });

    return {
      total,
      completed,
      pending,
      completionRate,
      byCategory,
      byPriority,
    };
  }, [tasks]);

  return {
    tasks,
    filteredTasks,
    filter,
    stats,
    isLoading,
    createTask,
    updateTask,
    deleteTask,
    deleteTasks,
    toggleTaskCompletion,
    clearCompleted,
    clearAll,
    setFilter,
    setStatusFilter,
    setCategoryFilter,
    setPriorityFilter,
    setSearchQuery,
    clearFilters,
    exportTasks,
    importTasks,
    getTaskById,
    refreshTasks,
  };
}
