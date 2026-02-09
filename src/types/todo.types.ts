/**
 * Todo Type Definitions
 * Following Interface Naming Convention: Prefix 'I'
 */

export type TPriority = 'low' | 'medium' | 'high';
export type TCategory = 'work' | 'personal' | 'shopping' | 'health' | 'other';
export type TTaskStatus = 'pending' | 'completed';

export interface ITask {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TPriority;
  category: TCategory;
  createdAt: Date;
  completedAt?: Date;
  dueDate?: Date;
}

export interface ITaskFilter {
  status?: TTaskStatus;
  priority?: TPriority;
  category?: TCategory;
  searchQuery?: string;
}

export interface ITaskStats {
  total: number;
  completed: number;
  pending: number;
  completionRate: number;
  byCategory: Record<TCategory, {
    total: number;
    completed: number;
    completionRate: number;
  }>;
  byPriority: Record<TPriority, {
    total: number;
    completed: number;
  }>;
}

export interface ICreateTaskDTO {
  title: string;
  description?: string;
  priority: TPriority;
  category: TCategory;
  dueDate?: Date;
}

export interface IUpdateTaskDTO extends Partial<ICreateTaskDTO> {
  completed?: boolean;
}
