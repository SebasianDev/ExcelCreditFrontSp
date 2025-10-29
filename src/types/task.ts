// Task status enum matching Java backend
export enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  IN_PROGRESS = 'IN_PROGRESS',
  CANCELLED = 'CANCELLED'
}

// Task interface matching Java backend structure
export interface Task {
  id?: number;
  title: string;
  description?: string;
  dueDate?: string; // ISO date string (LocalDate from backend)
  status: TaskStatus;
  createdAt?: string; // ISO datetime string (Instant from backend)
  updatedAt?: string; // ISO datetime string (Instant from backend)
}

export interface TaskFormData {
  title: string;
  description: string;
  dueDate?: string; // ISO date string
}
