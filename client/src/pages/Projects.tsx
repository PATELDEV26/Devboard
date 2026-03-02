import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';
import { projectService } from '../services/projectService';
import { Users, MoreVertical, Plus, Loader2, AlertCircle } from 'lucide-react';

export const Projects: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Simple state for a quick inline create form
    const [isCreating, setIsCreating] = useState(false);
    const [newProjectName, setNewProjectName] = useState('');
    const [newProjectDesc, setNewProjectDesc] = useState('');

    const fetchProjects = async () => {
        setIsLoading(true);
        try {
            const data = await projectService.getProjects();
            setProjects(data);
            setError(null);
        } catch (err: any) {
            setError('Failed to load projects from backend.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newProjectName.trim() || !newProjectDesc.trim()) return;

        try {
            await projectService.createProject({
                name: newProjectName,
                description: newProjectDesc
            });
            setNewProjectName('');
            setNewProjectDesc('');
            setIsCreating(false);
            fetchProjects(); // Refresh list
        } catch (err) {
            setError('Failed to create project.');
        }
    };

    if (isLoading) {
        return (
            <div className="h-full flex items-center justify-center">
                <Loader2 className="animate-spin text-primary-500" size={32} />
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <div className="flex justify-between items-end mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Projects</h1>
                    <p className="text-gray-400">Manage your active workspaces and repositories.</p>
                </div>
                <button
                    onClick={() => setIsCreating(!isCreating)}
                    className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl transition-colors shadow-lg shadow-primary-500/20"
                >
                    <Plus size={18} />
                    <span>{isCreating ? 'Cancel' : 'New Project'}</span>
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center text-red-400 text-sm">
                    <AlertCircle size={18} className="mr-3 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            {isCreating && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass-panel p-6 rounded-2xl mb-8 border border-primary-500/30"
                >
                    <h3 className="text-lg font-semibold text-white mb-4">Create New Workspace</h3>
                    <form onSubmit={handleCreateProject} className="flex gap-4">
                        <input
                            type="text"
                            placeholder="Project Name"
                            value={newProjectName}
                            onChange={(e) => setNewProjectName(e.target.value)}
                            className="flex-1 bg-black/20 border border-white/10 rounded-xl py-2 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500"
                        />
                        <input
                            type="text"
                            placeholder="Short Description"
                            value={newProjectDesc}
                            onChange={(e) => setNewProjectDesc(e.target.value)}
                            className="flex-[2] bg-black/20 border border-white/10 rounded-xl py-2 px-4 text-white placeholder-gray-600 focus:outline-none focus:border-primary-500"
                        />
                        <button type="submit" className="bg-primary-500 hover:bg-primary-400 text-white px-6 py-2 rounded-xl font-medium transition-colors">
                            Save
                        </button>
                    </form>
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.length === 0 && !isCreating && (
                    <div className="col-span-full text-center py-12 text-gray-500 border border-dashed border-white/10 rounded-2xl">
                        No projects found. Create one to get started!
                    </div>
                )}

                {projects.map((project, idx) => (
                    <motion.div
                        key={project.id || project._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <div className="glass-panel p-6 rounded-2xl cursor-pointer group hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-primary-500/10">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-purple/20 flex items-center justify-center border border-white/10">
                                    <span className="text-xl font-bold text-primary-400">{project.name.charAt(0).toUpperCase()}</span>
                                </div>
                                <button className="text-gray-500 hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors">
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-primary-400 transition-colors">{project.name}</h3>
                            <p className="text-sm text-gray-400 mb-6 line-clamp-2 min-h-[40px]">{project.description}</p>

                            <div className="space-y-3">
                                <div className="flex justify-between text-xs text-gray-400">
                                    <span>Progress</span>
                                    <span className="font-medium text-white">{project.progress || 0}%</span>
                                </div>
                                <div className="w-full bg-white/5 rounded-full h-2 border border-white/5 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${project.progress || 0}%` }}
                                        transition={{ duration: 1, delay: 0.2 }}
                                        className="bg-gradient-to-r from-primary-500 to-accent-cyan h-2 rounded-full"
                                    />
                                </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-sm text-gray-400">
                                <div className="flex -space-x-2">
                                    {[...Array(Math.min(project.members || 1, 3))].map((_, i) => (
                                        <img key={i} src={`https://picsum.photos/30/30?random=${project._id}${i}`} className="w-8 h-8 rounded-full border-2 border-background" alt="Member" />
                                    ))}
                                </div>
                                <span className="flex items-center"><Users size={14} className="mr-1" /> {project.members || 1}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
};
