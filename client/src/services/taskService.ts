import { api } from './api';
import { Task, TaskStatus } from '../types';

export const taskService = {
    getTasks: async (): Promise<Task[]> => {
        // Assuming backend will have a route to get all tasks for the logged-in user
        const response = await api.get('/tasks');
        return response.data;
    },

    createTask: async (taskData: Partial<Task>): Promise<Task> => {
        const response = await api.post('/tasks', taskData);
        return response.data;
    },

    updateTaskStatus: async (taskId: string, status: TaskStatus): Promise<Task> => {
        const response = await api.put(`/tasks/${taskId}`, { status });
        return response.data;
    },

    deleteTask: async (taskId: string): Promise<void> => {
        await api.delete(`/tasks/${taskId}`);
    }
};
