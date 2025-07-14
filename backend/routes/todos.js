const express = require('express');
const auth = require('../middleware/auth');
const Todo = require('../models/Todo');
const User = require('../models/User');

const router = express.Router();

// @route   GET /api/todos
// @desc    Get all todos for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const currentUser = await User.findByPk(req.user.id);
    let todos;

    if (currentUser.userType === 'admin') {
      // Admin can see all todos
      todos = await Todo.findAll({
        include: [
          { model: User, as: 'assignedTo', attributes: ['id', 'name', 'email'] },
          { model: User, as: 'createdBy', attributes: ['id', 'name', 'email'] }
        ]
      });
    } else {
      // Users can see their own todos
      todos = await Todo.findAll({
        where: { assignedTo: currentUser.id },
        include: [
          { model: User, as: 'createdBy', attributes: ['id', 'name', 'email'] }
        ]
      });
    }

    res.json({ success: true, todos });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/todos
// @desc    Create a new todo
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const {
      title,
      description,
      assignedTo,
      priority,
      category,
      dueDate,
      tags
    } = req.body;

    const todo = await Todo.create({
      title,
      description,
      assignedTo: assignedTo || req.user.id,
      createdBy: req.user.id,
      priority: priority || 'medium',
      category: category || 'work',
      dueDate,
      tags: tags || []
    });

    res.json({ success: true, todo });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/todos/:id
// @desc    Update todo
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    // Check if user can update this todo
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin' && 
        todo.assignedTo !== currentUser.id && 
        todo.createdBy !== currentUser.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const updateFields = req.body;
    if (updateFields.status === 'completed') {
      updateFields.completedAt = new Date();
    }

    await todo.update(updateFields);

    res.json({ success: true, todo });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   DELETE /api/todos/:id
// @desc    Delete todo
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const todo = await Todo.findByPk(req.params.id);
    if (!todo) {
      return res.status(404).json({ success: false, message: 'Todo not found' });
    }

    // Check if user can delete this todo
    const currentUser = await User.findByPk(req.user.id);
    if (currentUser.userType !== 'admin' && 
        todo.createdBy !== currentUser.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    await todo.destroy();

    res.json({ success: true, message: 'Todo deleted successfully' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router; 