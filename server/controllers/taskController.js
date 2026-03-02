const Task = require('../models/Task');
const Project = require('../models/Project');

// @desc    Get all tasks
// @route   GET /api/tasks
// @access  Private
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, projectId } = req.body;

        if (!title || !description) {
            return res.status(400).json({ message: 'Please add title and description' });
        }

        // Temporary fallback project ID if none provided (for initial testing)
        let assignedProjectId = projectId;
        if (!assignedProjectId) {
            const defaultProject = await Project.findOne();
            if (defaultProject) {
                assignedProjectId = defaultProject._id;
            } else {
                const newProject = await Project.create({
                    name: 'Default Workspace',
                    description: 'Auto-generated workspace for uncategorized tasks'
                });
                assignedProjectId = newProject._id;
            }
        }

        const task = await Task.create({
            title,
            description,
            status: status || 'To Do',
            priority: priority || 'Medium',
            projectId: assignedProjectId,
            assignee: req.user._id,
        });

        res.status(201).json(task);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update task status/details
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedTask);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }

        await task.deleteOne();

        res.status(200).json({ id: req.params.id, message: 'Task deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};
