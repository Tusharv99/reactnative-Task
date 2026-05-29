const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { 
  createTask, 
  getTasks, 
  updateTaskStatus,
  updateTask,
  deleteTask,
  getOverdueTasks,
  getTasksDueToday
} = require('../controllers/taskController');

router.use(authMiddleware);

router.post('/', createTask);
router.get('/project/:projectId', getTasks);
router.get('/overdue', getOverdueTasks);
router.get('/due-today', getTasksDueToday);
router.put('/:id/status', updateTaskStatus);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;