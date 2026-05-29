const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const { 
  createProject, 
  getProjects, 
  getProjectDetails,
  updateProject,
  deleteProject 
} = require('../controllers/projectController');

router.use(authMiddleware);

router.post('/', createProject);
router.get('/', getProjects);
router.get('/:id', getProjectDetails);
router.put('/:id', updateProject);
router.delete('/:id', deleteProject);

module.exports = router;