import { API_BASE_URL } from '../config/env';
import type { Task } from '../types/task';

// Error response structure from backend
interface ErrorResponse {
  timestamp?: string;
  status?: number;
  code?: string;
  message?: string;
  path?: string;
  details?: Record<string, unknown>;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  private async fetchData<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        // Try to extract error message from response body
        let errorMessage = `HTTP error! status: ${response.status}`;
        
        try {
          // Check if response has content before trying to parse JSON
          const contentType = response.headers.get('content-type');
          if (contentType && contentType.includes('application/json')) {
            const errorData: ErrorResponse = await response.json();
            
            // Use the message from the error response if available
            if (errorData.message) {
              errorMessage = errorData.message;
            } else if (errorData.code) {
              errorMessage = errorData.code;
            }
          }
        } catch (parseError) {
          // If JSON parsing fails, use the status text or default message
          errorMessage = response.statusText || errorMessage;
        }

        const error = new Error(errorMessage);
        (error as unknown as { status?: number }).status = response.status;
        throw error;
      }

      // Handle responses without body (e.g., 204 No Content)
      if (response.status === 204) {
        return undefined as T;
      }

      // Check Content-Length header to see if there's a body
      const contentLength = response.headers.get('content-length');
      if (contentLength === '0') {
        return undefined as T;
      }

      // Try to parse JSON, but handle empty responses gracefully
      try {
        const text = await response.text();
        
        // If text is empty, return undefined for void responses
        if (!text || text.trim().length === 0) {
          return undefined as T;
        }
        
        const data = JSON.parse(text);
        return data;
      } catch (parseError) {
        // If JSON parsing fails, return undefined for void responses
        // This handles cases where response has no body or invalid JSON
        return undefined as T;
      }
    } catch (error) {
      console.error(`API Error in ${endpoint}:`, error);
      throw error;
    }
  }

  // Get all tasks
  async getTasks(): Promise<Task[]> {
    return this.fetchData<Task[]>('/tasks');
  }

  // Get task by ID
  async getTaskById(id: number): Promise<Task> {
    return this.fetchData<Task>(`/tasks/${id}`);
  }

  // Create new task
  async createTask(task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>): Promise<Task> {
    return this.fetchData<Task>('/tasks', {
      method: 'POST',
      body: JSON.stringify(task),
    });
  }

  // Complete task
  async completeTask(id: number): Promise<Task> {
    return this.fetchData<Task>(`/tasks/${id}/complete`, {
      method: 'PUT',
    });
  }

  // Delete task
  async deleteTask(id: number): Promise<void> {
    return this.fetchData<void>(`/tasks/${id}`, {
      method: 'DELETE',
    });
  }
}

export const apiService = new ApiService();
