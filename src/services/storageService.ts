/**
 * Storage Service
 * Handles LocalStorage operations for tasks persistence
 * Following MVVM pattern - this is the Model layer
 */

import { ITask, ICreateTaskDTO, IUpdateTaskDTO } from '@/types';

const STORAGE_KEY = 'todo-app-tasks';

/**
 * Storage Service Class
 * Provides CRUD operations for tasks in localStorage
 */
class StorageService {
  /**
   * Get all tasks from localStorage
   */
  getTasks(): ITask[] {
    if (typeof window === 'undefined') {
      return [];
    }

    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return [];
      }

      const tasks = JSON.parse(data) as ITask[];

      // Convert date strings back to Date objects
      return tasks.map(task => ({
        ...task,
        createdAt: new Date(task.createdAt),
        completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      }));
    } catch (error) {
      console.error('Error reading tasks from localStorage:', error);
      return [];
    }
  }

  /**
   * Save tasks to localStorage
   */
  private saveTasks(tasks: ITask[]): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks to localStorage:', error);
    }
  }

  /**
   * Get a single task by ID
   */
  getTaskById(id: string): ITask | null {
    const tasks = this.getTasks();
    return tasks.find(task => task.id === id) || null;
  }

  /**
   * Create a new task
   */
  createTask(dto: ICreateTaskDTO): ITask {
    const tasks = this.getTasks();

    const newTask: ITask = {
      id: this.generateId(),
      title: dto.title,
      description: dto.description,
      completed: false,
      priority: dto.priority,
      category: dto.category,
      createdAt: new Date(),
      dueDate: dto.dueDate,
    };

    tasks.push(newTask);
    this.saveTasks(tasks);

    return newTask;
  }

  /**
   * Update an existing task
   */
  updateTask(id: string, dto: IUpdateTaskDTO): ITask | null {
    const tasks = this.getTasks();
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
      return null;
    }

    const updatedTask: ITask = {
      ...tasks[index],
      ...dto,
    };

    // If marked as completed, set completedAt
    if (dto.completed === true && !tasks[index].completed) {
      updatedTask.completedAt = new Date();
    }

    // If unmarked as completed, remove completedAt
    if (dto.completed === false && tasks[index].completed) {
      updatedTask.completedAt = undefined;
    }

    tasks[index] = updatedTask;
    this.saveTasks(tasks);

    return updatedTask;
  }

  /**
   * Delete a task
   */
  deleteTask(id: string): boolean {
    const tasks = this.getTasks();
    const filteredTasks = tasks.filter(task => task.id !== id);

    if (filteredTasks.length === tasks.length) {
      return false; // Task not found
    }

    this.saveTasks(filteredTasks);
    return true;
  }

  /**
   * Delete multiple tasks
   */
  deleteTasks(ids: string[]): number {
    const tasks = this.getTasks();
    const idsSet = new Set(ids);
    const filteredTasks = tasks.filter(task => !idsSet.has(task.id));

    const deletedCount = tasks.length - filteredTasks.length;
    this.saveTasks(filteredTasks);

    return deletedCount;
  }

  /**
   * Clear all tasks
   */
  clearAllTasks(): void {
    if (typeof window === 'undefined') {
      return;
    }

    localStorage.removeItem(STORAGE_KEY);
  }

  /**
   * Toggle task completion status
   */
  toggleTaskCompletion(id: string): ITask | null {
    const tasks = this.getTasks();
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
      return null;
    }

    const task = tasks[index];
    const newCompleted = !task.completed;

    tasks[index] = {
      ...task,
      completed: newCompleted,
      completedAt: newCompleted ? new Date() : undefined,
    };

    this.saveTasks(tasks);
    return tasks[index];
  }

  /**
   * Generate a unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Export tasks as JSON
   */
  exportTasks(): string {
    const tasks = this.getTasks();
    return JSON.stringify(tasks, null, 2);
  }

  /**
   * Import tasks from JSON
   */
  importTasks(jsonData: string): boolean {
    try {
      const tasks = JSON.parse(jsonData) as ITask[];

      // Validate basic structure
      if (!Array.isArray(tasks)) {
        return false;
      }

      // Convert date strings and validate each task
      const validatedTasks = tasks.map(task => ({
        ...task,
        createdAt: new Date(task.createdAt),
        completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
        dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
      }));

      this.saveTasks(validatedTasks);
      return true;
    } catch (error) {
      console.error('Error importing tasks:', error);
      return false;
    }
  }
}

// Export singleton instance
export const storageService = new StorageService();
