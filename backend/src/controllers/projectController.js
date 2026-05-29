const Project = require("../models/Project.js");

const createProject = async (req, res) => {
  const { title, description } = req.body;
  const userId = req.user.id;

  try {
    const project = await Project.create(userId, title, description);
    res.json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getProjects = async (req, res) => {
  const userId = req.user.id;

  try {
    const projects = await Project.findByUser(userId);
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getProjectDetails = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const project = await Project.getProjectWithTasks(id, userId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    const stats = await Project.getStats(id, userId);
    res.json({ ...project, stats });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateProject = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const userId = req.user.id;

  try {
    const project = await Project.findById(id);
    if (!project || project.user_id !== userId) {
      return res.status(404).json({ message: "Project not found" });
    }

    const updatedProject = await Project.update(id, title, description);
    res.json(updatedProject);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteProject = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const deleted = await Project.delete(id, userId);
    if (!deleted) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectDetails,
  updateProject,
  deleteProject,
};
