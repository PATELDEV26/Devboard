import { api } from './api';
import { Project } from '../types';

export const projectService = {
    getProjects: async (): Promise<Project[]> => {
        const response = await api.get('/projects');
        return response.data;
    },

    createProject: async (projectData: Partial<Project>): Promise<Project> => {
        const response = await api.post('/projects', projectData);
        return response.data;
    }
};
