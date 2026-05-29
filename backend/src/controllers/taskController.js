const Task = require("../models/Task");
const Project = require("../models/Project.js");

const createTask = async (req, res) => {
  const { projectId, title, dueDate } = req.body;
  const userId = req.user.id;

  try {
    // Verify project belongs to user
    const project = await Project.findById(projectId);
    if (!project || project.user_id !== userId) {
      return res.status(404).json({ message: "Project not found" });
    }

    const task = await Task.create(projectId, title, dueDate);
    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getTasks = async (req, res) => {
  const { projectId } = req.params;
  const userId = req.user.id;

  try {
    const tasks = await Task.findByProject(projectId, userId);
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateTaskStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const userId = req.user.id;

  try {
    const task = await Task.updateStatus(id, status, userId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, dueDate } = req.body;
  const userId = req.user.id;

  try {
    const task = await Task.update(id, title, dueDate, userId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const deleteTask = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const deleted = await Task.delete(id, userId);
    if (!deleted) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getOverdueTasks = async (req, res) => {
  const userId = req.user.id;

  try {
    const tasks = await Task.getOverdueTasks(userId);
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const getTasksDueToday = async (req, res) => {
  const userId = req.user.id;

  try {
    const tasks = await Task.getTasksDueToday(userId);
    res.json(tasks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTaskStatus,
  updateTask,
  deleteTask,
  getOverdueTasks,
  getTasksDueToday,
};
