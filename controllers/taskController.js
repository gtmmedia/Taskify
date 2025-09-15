const { validationResult } = require('express-validator');
const Task = require('../models/Task');

// Get all tasks for a user with optional category filter (returns minimal fields)
const getTasks = async (req, res) => {
  try {
    const { category, isDone } = req.query;
    const userId = req.user._id;

    // Build query
    const query = { userId };
    
    if (category) {
      query.category = category;
    }
    
    if (isDone !== undefined) {
      query.isDone = isDone === 'true';
    }

    const tasks = await Task.find(query)
      .sort({ createdAt: -1 })
      .select('title category isDone');

    const mapped = tasks.map(t => ({
      id: String(t._id),
      title: t.title,
      category: t.category,
      isDone: t.isDone
    }));

    res.json(mapped);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      message: 'Server error while fetching tasks'
    });
  }
};

// Create a new task
const createTask = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { title, description, category } = req.body;
    const userId = req.user._id;

    const task = new Task({
      userId,
      title,
      description: description || '',
      category: category || 'personal'
    });

    await task.save();

    res.status(201).json({
      id: String(task._id),
      title: task.title,
      category: task.category,
      isDone: task.isDone
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      message: 'Server error while creating task'
    });
  }
};

// Update a task (accepts any of: title, description, category, isDone)
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const { title, description, category, isDone } = req.body;

    const updates = {};
    if (typeof title === 'string') updates.title = title;
    if (typeof description === 'string') updates.description = description;
    if (typeof category === 'string') updates.category = category;
    if (typeof isDone === 'boolean') updates.isDone = isDone;
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const task = await Task.findOneAndUpdate(
      { _id: id, userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json({
      id: String(task._id),
      title: task.title,
      category: task.category,
      isDone: task.isDone
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      message: 'Server error while updating task'
    });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const task = await Task.findOneAndDelete({ _id: id, userId });

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      message: 'Server error while deleting task'
    });
  }
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};
