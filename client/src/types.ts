export interface User {
    _id: string;
    name: string;
    email: string;
    token: string;
}

export interface AuthState {
    user: User | null;
    isLoading: boolean;
    error: string | null;
}

export enum TaskStatus {
    TODO = 'To Do',
    IN_PROGRESS = 'In Progress',
    DONE = 'Done'
}

export enum Priority {
    LOW = 'Low',
    MEDIUM = 'Medium',
    HIGH = 'High'
}

export interface Task {
    _id: string;
    title: string;
    description: string;
    status: TaskStatus;
    priority: Priority;
    projectId?: string;
    assignee?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Project {
    _id: string;
    name: string;
    description: string;
    progress: number;
    members: number;
    createdAt?: string;
    updatedAt?: string;
    id?: string;
}
