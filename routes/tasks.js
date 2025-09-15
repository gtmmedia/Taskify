const express = require('express');
const { body, param } = require('express-validator');
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Validation rules (trimmed to spec)
const createTaskValidation = [
  body('title').trim().isLength({ min: 1, max: 200 }),
  body('category')
    .isIn(['work', 'personal', 'shopping', 'health', 'education', 'other'])
];

const updateTaskValidation = [
  param('id').isMongoId(),
  body('title').optional().isString().isLength({ min: 1, max: 200 }),
  body('description').optional().isString().isLength({ max: 1000 }),
  body('category').optional().isIn(['work', 'personal', 'shopping', 'health', 'education', 'other']),
  body('isDone').optional().isBoolean()
];

const taskIdValidation = [param('id').isMongoId()];

// Routes (trimmed)
router.get('/', taskController.getTasks);
router.post('/', createTaskValidation, taskController.createTask);
router.patch('/:id', updateTaskValidation, taskController.updateTask);
router.delete('/:id', taskIdValidation, taskController.deleteTask);

module.exports = router;
