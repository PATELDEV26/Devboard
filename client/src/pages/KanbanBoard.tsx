import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task, TaskStatus, Priority } from '../types';
import { taskService } from '../services/taskService';
import { AddTaskModal } from '../components/AddTaskModal';
import { Calendar, Plus, Loader2, AlertCircle, Trash2 } from 'lucide-react';

export const KanbanBoard: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const columns: TaskStatus[] = [TaskStatus.TODO, TaskStatus.IN_PROGRESS, TaskStatus.DONE];

    const fetchTasks = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await taskService.getTasks();
            setTasks(data);
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to load tasks from backend.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchTasks();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handleDragStart = (e: React.DragEvent, id: string) => {
        setDraggedTaskId(id);
        e.dataTransfer.effectAllowed = 'move';
        setTimeout(() => {
            const el = document.getElementById(`task-${id}`);
            if (el) el.style.opacity = '0.4';
        }, 0);
    };

    const handleDragEnd = (id: string) => {
        setDraggedTaskId(null);
        const el = document.getElementById(`task-${id}`);
        if (el) el.style.opacity = '1';
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const handleDrop = async (e: React.DragEvent, status: TaskStatus) => {
        e.preventDefault();
        if (!draggedTaskId) return;

        const taskToUpdate = tasks.find(t => t._id === draggedTaskId);
        if (!taskToUpdate || taskToUpdate.status === status) return;

        setTasks(prev => prev.map(t =>
            t._id === draggedTaskId ? { ...t, status } : t
        ));

        try {
            await taskService.updateTaskStatus(draggedTaskId, status);
        } catch (err) {
            setTasks(prev => prev.map(t =>
                t._id === draggedTaskId ? { ...t, status: taskToUpdate.status } : t
            ));
            console.error('Failed to update task status');
        }
    };

    const handleDelete = async (e: React.MouseEvent, taskId: string) => {
        e.stopPropagation();
        if (!window.confirm('Are you sure you want to delete this task?')) return;

        try {
            await taskService.deleteTask(taskId);
            setTasks(prev => prev.filter(t => t._id !== taskId));
        } catch (err) {
            console.error('Failed to delete task');
        }
    };

    const getPriorityStyles = (priority: Priority) => {
        switch (priority) {
            case Priority.HIGH: return 'text-red-400 bg-red-400/10 border-red-400/20';
            case Priority.MEDIUM: return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
            case Priority.LOW: return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
            default: return 'text-gray-400 bg-gray-400/10 border-gray-400/20';
        }
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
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
            className="h-full flex flex-col"
        >
            <div className="flex justify-between items-end mb-8 flex-shrink-0">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Kanban Board</h1>
                    <p className="text-gray-400">Manage your tasks across the pipeline.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-primary-500/20 flex items-center space-x-2"
                >
                    <Plus size={16} />
                    <span>Add Task</span>
                </button>
            </div>

            {error && (
                <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center text-red-400 text-sm">
                    <AlertCircle size={18} className="mr-3 flex-shrink-0" />
                    <span>{error}</span>
                </div>
            )}

            <div className="flex-1 flex space-x-6 overflow-x-auto pb-4">
                {columns.map(status => (
                    <div
                        key={status}
                        className="flex-1 min-w-[320px] max-w-[400px] flex flex-col bg-white/[0.02] border border-white/5 rounded-3xl p-4 transition-colors"
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, status)}
                    >
                        <div className="flex justify-between items-center mb-4 px-2">
                            <h3 className="font-semibold text-white flex items-center">
                                {status}
                                <span className="ml-3 text-xs py-0.5 px-2.5 rounded-full bg-white/10 text-gray-300 font-medium">
                                    {tasks.filter(t => t.status === status).length}
                                </span>
                            </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                            <AnimatePresence>
                                {tasks.filter(t => t.status === status).map(task => (
                                    <motion.div
                                        key={task._id}
                                        id={`task-${task._id}`}
                                        layout
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e as any, task._id)}
                                        onDragEnd={() => handleDragEnd(task._id)}
                                    >
                                        <div className="glass-panel cursor-grab active:cursor-grabbing p-5 rounded-2xl hover:border-primary-500/30 transition-colors group relative">
                                            <div className="flex justify-between items-start mb-3">
                                                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${getPriorityStyles(task.priority)}`}>
                                                    {task.priority}
                                                </span>
                                                <button
                                                    onClick={(e) => handleDelete(e, task._id)}
                                                    className="opacity-0 group-hover:opacity-100 text-gray-500 hover:text-red-400 transition-all"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                            <h4 className="text-sm font-medium text-white mb-1.5 group-hover:text-primary-400 transition-colors">{task.title}</h4>
                                            <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">{task.description}</p>

                                            <div className="flex justify-between items-center mt-auto pt-4 border-t border-white/5">
                                                <div className="flex items-center space-x-1.5 text-xs text-gray-500">
                                                    <Calendar size={12} />
                                                    <span>{formatDate(task.createdAt)}</span>
                                                </div>
                                                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent-purple to-primary-500 flex items-center justify-center text-[10px] text-white font-bold border border-white/20 shadow-sm shadow-primary-500/50">
                                                    {task.title.charAt(0)}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>

                            {draggedTaskId && tasks.find(t => t._id === draggedTaskId)?.status !== status && (
                                <div className="h-28 border-2 border-dashed border-primary-500/30 rounded-2xl bg-primary-500/5 transition-all mt-2"></div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onTaskAdded={fetchTasks}
            />
        </motion.div>
    );
};
